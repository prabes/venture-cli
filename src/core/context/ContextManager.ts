import * as fs from 'fs';
import * as path from 'path';
import {
  Context,
  Session,
  Mode,
  ContextCase,
  ValidationResult,
  Artifact,
  ArtifactType,
} from '../../types';

const VENTURE_DIR = '.venture';
const CONTEXT_FILE = 'context.json';
const SESSION_FILE = 'session.json';

export class ContextManager {
  private venturePath: string;
  private context: Context | null = null;
  private session: Session | null = null;

  constructor(projectPath: string = process.cwd()) {
    this.venturePath = path.join(projectPath, VENTURE_DIR);
  }

  private getContextPath(): string {
    return path.join(this.venturePath, CONTEXT_FILE);
  }

  private getSessionPath(): string {
    return path.join(this.venturePath, SESSION_FILE);
  }

  public async initialize(): Promise<void> {
    if (!fs.existsSync(this.venturePath)) {
      fs.mkdirSync(this.venturePath, { recursive: true });
    }

    const contextExists = fs.existsSync(this.getContextPath());
    const sessionExists = fs.existsSync(this.getSessionPath());

    if (contextExists) {
      this.context = JSON.parse(fs.readFileSync(this.getContextPath(), 'utf-8'));
    }

    if (sessionExists) {
      this.session = JSON.parse(fs.readFileSync(this.getSessionPath(), 'utf-8'));
    }
  }

  public detectContextCase(): ContextCase {
    if (!this.context) {
      return ContextCase.NO_CONTEXT;
    }

    const hasUserInput = this.context.userInput && this.context.userInput.length > 0;
    const hasExistingDocs = this.context.existingDocs && this.context.existingDocs.length > 0;
    const hasPreviousOutputs = this.context.previousOutputs && this.context.previousOutputs.length > 0;

    if (hasUserInput && (hasExistingDocs || hasPreviousOutputs)) {
      return ContextCase.FULL_CONTEXT;
    }

    if (hasUserInput || hasExistingDocs || hasPreviousOutputs) {
      return ContextCase.PARTIAL_CONTEXT;
    }

    return ContextCase.NO_CONTEXT;
  }

  public async saveContext(context: Context): Promise<void> {
    this.context = context;
    await this.ensureDirectory();
    fs.writeFileSync(this.getContextPath(), JSON.stringify(context, null, 2));
  }

  public async saveSession(session: Session): Promise<void> {
    this.session = session;
    await this.ensureDirectory();
    fs.writeFileSync(this.getSessionPath(), JSON.stringify(session, null, 2));
  }

  public getContext(): Context | null {
    return this.context;
  }

  public getSession(): Session | null {
    return this.session;
  }

  public getContextCase(): ContextCase {
    return this.detectContextCase();
  }

  public createInitialContext(userInput: string = ''): Context {
    const context: Context = {
      userInput,
      existingDocs: [],
      previousOutputs: [],
    };
    return context;
  }

  public createInitialSession(mode: Mode = Mode.BRAINSTORM): Session {
    const session: Session = {
      mode,
      contextCompleteness: 0,
      generatedArtifacts: [],
      iterationCount: 0,
      startedAt: new Date(),
    };
    return session;
  }

  public calculateContextCompleteness(context: Context): number {
    let score = 0;
    const maxScore = 100;

    if (context.userInput && context.userInput.length > 0) score += 25;
    if (context.projectName) score += 15;
    if (context.projectType) score += 15;
    if (context.existingDocs && context.existingDocs.length > 0) score += 20;
    if (context.previousOutputs && context.previousOutputs.length > 0) score += 25;

    return Math.min(score, maxScore);
  }

  public mergeContext(existing: Context, updates: Partial<Context>): Context {
    return {
      ...existing,
      ...updates,
      existingDocs: [
        ...(existing.existingDocs || []),
        ...(updates.existingDocs || []),
      ],
      previousOutputs: [
        ...(existing.previousOutputs || []),
        ...(updates.previousOutputs || []),
      ],
    };
  }

  public validateContext(context: Context): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!context.userInput || context.userInput.trim().length === 0) {
      errors.push('User input is required');
    }

    if (context.userInput && context.userInput.length < 10) {
      warnings.push('User input seems too short for meaningful context');
    }

    if (!context.projectName && this.detectContextCase() !== ContextCase.NO_CONTEXT) {
      warnings.push('Project name not set - will be required for artifact generation');
    }

    if (!context.projectType && this.detectContextCase() !== ContextCase.NO_CONTEXT) {
      warnings.push('Project type not set - will be required for repo scaffolding');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }

  public addArtifact(artifact: Artifact): void {
    if (!this.session) {
      this.session = this.createInitialSession();
    }

    this.session.generatedArtifacts.push(artifact);
    this.saveSession(this.session);
  }

  public getArtifactsByType(type: ArtifactType): Artifact[] {
    if (!this.session) return [];

    return this.session.generatedArtifacts.filter(
      (a) => a.type === type
    );
  }

  private async ensureDirectory(): Promise<void> {
    if (!fs.existsSync(this.venturePath)) {
      fs.mkdirSync(this.venturePath, { recursive: true });
    }
  }

  public getVenturePath(): string {
    return this.venturePath;
  }
}

export default ContextManager;
