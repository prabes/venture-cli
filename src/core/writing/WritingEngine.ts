import * as fs from 'fs';
import * as path from 'path';
import inquirer from 'inquirer';
import { Context, Artifact, ArtifactType, AgentScope } from '../../types';
import { TemplateEngine } from '../templates';

const DOCS_DIR = 'docs';

export interface GenerationResult {
  success: boolean;
  artifact: Artifact;
  filePath: string;
  error?: string;
}

export class WritingEngine {
  private context: Context;
  private templateEngine: TemplateEngine;
  private docsPath: string;
  private generatedArtifacts: Artifact[] = [];

  constructor(context: Context, projectPath: string = process.cwd()) {
    this.context = context;
    this.templateEngine = new TemplateEngine(context);
    this.docsPath = path.join(projectPath, DOCS_DIR);
  }

  public async run(): Promise<GenerationResult[]> {
    console.log('\n✍️  Starting Writing Mode\n');
    console.log('Generating artifacts from your context...\n');

    await this.ensureDocsDirectory();

    const results: GenerationResult[] = [];

    const artifacts = [
      { type: ArtifactType.PRD, name: '01-PRD.md', generator: () => this.templateEngine.renderPRD() },
      { type: ArtifactType.DESIGN_GUIDELINES, name: '02-DESIGN_GUIDELINES.md', generator: () => this.templateEngine.renderDesignGuidelines() },
      { type: ArtifactType.TECH_STACK, name: '03-TECH_STACK.md', generator: () => this.templateEngine.renderTechStack() },
      { type: ArtifactType.DATA_MODEL, name: '04-DATA_MODEL.md', generator: () => this.templateEngine.renderDataModel() },
      { type: ArtifactType.API_SPEC, name: '05-API_SPEC.md', generator: () => this.templateEngine.renderApiSpec() },
      { type: ArtifactType.AGENTS, name: 'AGENTS.md', generator: () => this.generateAgentsTemplate() },
      { type: ArtifactType.TIMELINE, name: 'TIMELINE.md', generator: () => this.templateEngine.renderTimeline() },
    ];

    for (const artifact of artifacts) {
      const result = await this.generateArtifact(artifact.type, artifact.name, artifact.generator);
      results.push(result);

      if (result.success) {
        console.log(`✅ Generated: ${artifact.name}`);
      } else {
        console.log(`❌ Failed: ${artifact.name} - ${result.error}`);
      }
    }

    console.log('\n🎉 Artifact generation complete!\n');
    console.log(`Generated ${results.filter(r => r.success).length}/${results.length} artifacts`);
    console.log(`Location: ${this.docsPath}\n`);

    return results;
  }

  private async generateArtifact(
    type: ArtifactType,
    fileName: string,
    contentGenerator: () => string
  ): Promise<GenerationResult> {
    const filePath = path.join(this.docsPath, fileName);

    const exists = fs.existsSync(filePath);
    if (exists) {
      const { shouldOverwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'shouldOverwrite',
          message: `${fileName} already exists. Overwrite?`,
          default: false,
        },
      ]);

      if (!shouldOverwrite) {
        return {
          success: false,
          artifact: this.createArtifact(type, ''),
          filePath,
          error: 'User declined overwrite',
        };
      }
    }

    try {
      const content = contentGenerator();

      const validation = this.validateContent(content);
      if (!validation.isValid) {
        console.log(`⚠️  ${fileName} has validation warnings:`);
        validation.warnings.forEach(w => console.log(`  - ${w}`));
      }

      fs.writeFileSync(filePath, content);

      const artifact = this.createArtifact(type, content, filePath);
      this.generatedArtifacts.push(artifact);

      return {
        success: true,
        artifact,
        filePath,
      };
    } catch (error) {
      return {
        success: false,
        artifact: this.createArtifact(type, ''),
        filePath,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private createArtifact(type: ArtifactType, content: string, filePath?: string): Artifact {
    return {
      type,
      content,
      metadata: {
        createdAt: new Date(),
        version: '1.0.0',
        filePath,
      },
    };
  }

  private generateAgentsTemplate(): string {
    const rootScope: AgentScope = {
      name: 'System',
      type: 'root',
      responsibilities: [
        'Coordinate between frontend and backend agents',
        'Ensure consistency across all generated code',
        'Manage context and state across agent sessions',
      ],
      constraints: [
        'All code must follow the project conventions',
        'No modifications to core types without approval',
        'Keep artifacts in sync with context',
      ],
      codingRules: [
        'Use TypeScript for all new code',
        'Follow existing naming conventions',
        'Include tests for new features',
      ],
      doList: [
        'Document all public APIs',
        'Use type-safe patterns',
        'Keep functions small and focused',
      ],
      dontList: [
        'Don\'t use any types',
        'Don\'t skip error handling',
        'Don\'t commit secrets',
      ],
    };

    return this.templateEngine.renderAgents(rootScope);
  }

  private validateContent(content: string): { isValid: boolean; warnings: string[] } {
    const warnings: string[] = [];

    const placeholderPattern = /\[[\w\s]+\]/g;
    const placeholders = content.match(placeholderPattern);
    if (placeholders && placeholders.length > 0) {
      warnings.push(`Found unfilled placeholders: ${placeholders.slice(0, 5).join(', ')}`);
    }

    if (content.length < 100) {
      warnings.push('Content seems too short');
    }

    return {
      isValid: warnings.length === 0,
      warnings,
    };
  }

  private async ensureDocsDirectory(): Promise<void> {
    if (!fs.existsSync(this.docsPath)) {
      fs.mkdirSync(this.docsPath, { recursive: true });
      console.log(`📁 Created docs directory: ${this.docsPath}`);
    }
  }

  public getGeneratedArtifacts(): Artifact[] {
    return this.generatedArtifacts;
  }

  public getDocsPath(): string {
    return this.docsPath;
  }
}

export default WritingEngine;
