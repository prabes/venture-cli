export enum Mode {
  BRAINSTORM = 'BRAINSTORM',
  WRITING = 'WRITING',
}

export enum ArtifactType {
  PRD = 'PRD',
  TECH_STACK = 'TECH_STACK',
  DATA_MODEL = 'DATA_MODEL',
  API_SPEC = 'API_SPEC',
  AGENTS = 'AGENTS',
  TIMELINE = 'TIMELINE',
  DESIGN_GUIDELINES = 'DESIGN_GUIDELINES',
}

export enum ProductType {
  WEB_APP = 'WEB_APP',
  MOBILE_APP = 'MOBILE_APP',
  SAAS = 'SAAS',
  CLI_TOOL = 'CLI_TOOL',
  AI_SYSTEM = 'AI_SYSTEM',
}

export enum ContextCase {
  NO_CONTEXT = 'NO_CONTEXT',
  PARTIAL_CONTEXT = 'PARTIAL_CONTEXT',
  FULL_CONTEXT = 'FULL_CONTEXT',
}

export interface Context {
  userInput: string;
  existingDocs: string[];
  previousOutputs: Artifact[];
  projectName?: string;
  projectType?: ProductType;
}

export interface Session {
  mode: Mode;
  contextCompleteness: number;
  generatedArtifacts: Artifact[];
  currentArtifact?: ArtifactType;
  iterationCount: number;
  startedAt: Date;
}

export interface Artifact {
  type: ArtifactType;
  content: string;
  metadata: {
    createdAt: Date;
    version: string;
    filePath?: string;
  };
}

export interface BrainstormOutput {
  understanding: string;
  gaps: string[];
  suggestions: string[];
  nextQuestions: string[];
  completenessScore: number;
}

export interface RepoStructure {
  detectedType: ProductType;
  folderStructure: string[];
  suggestedFiles: string[];
  baseCommands?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface UserPreferences {
  defaultMode: Mode;
  autoSave: boolean;
  verbose: boolean;
  colorOutput: boolean;
}

export interface AgentScope {
  name: string;
  type: 'root' | 'backend' | 'frontend' | 'agent';
  responsibilities: string[];
  constraints: string[];
  codingRules: string[];
  doList: string[];
  dontList: string[];
}
