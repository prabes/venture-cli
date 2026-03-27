import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export interface AnalysisResult {
  understanding: string;
  gaps: string[];
  suggestions: string[];
  nextQuestions: string[];
  problemStatement?: string;
  productVision?: string;
  primaryGoals?: string[];
  targetUsers?: string;
  keyFeatures?: string[];
  techStack?: {
    frontend?: string;
    backend?: string;
    database?: string;
  };
}

export interface OpenCodeConfig {
  apiKey?: string;
  baseUrl?: string;
  timeout?: number;
}

export class OpenCodeClient {
  private config: OpenCodeConfig;
  private isAvailable: boolean = false;

  constructor(config: OpenCodeConfig = {}) {
    this.config = {
      timeout: 60000,
      ...config,
    };
    this.checkAvailability();
  }

  private async checkAvailability(): Promise<void> {
    try {
      await execAsync('which opencode', { timeout: 5000 });
      this.isAvailable = true;
    } catch {
      this.isAvailable = false;
    }
  }

  public isReady(): boolean {
    return this.isAvailable;
  }

  public async analyzeInput(userInput: string, projectName?: string): Promise<AnalysisResult> {
    if (!this.isReady()) {
      return this.getFallbackAnalysis(userInput, projectName);
    }

    try {
      const prompt = this.buildAnalysisPrompt(userInput, projectName);
      
      const { stdout } = await execAsync(
        `echo "${prompt.replace(/"/g, '\\"')}" | opencode`,
        { timeout: this.config.timeout }
      );

      try {
        const parsed = JSON.parse(stdout);
        return {
          understanding: parsed.understanding || '',
          gaps: parsed.gaps || [],
          suggestions: parsed.suggestions || [],
          nextQuestions: parsed.nextQuestions || [],
          problemStatement: parsed.problemStatement,
          productVision: parsed.productVision,
          primaryGoals: parsed.primaryGoals,
          targetUsers: parsed.targetUsers,
          keyFeatures: parsed.keyFeatures,
          techStack: parsed.techStack,
        };
      } catch {
        return this.parseTextAnalysis(stdout, userInput);
      }
    } catch (error) {
      console.warn('OpenCode analysis failed, using fallback:', error instanceof Error ? error.message : 'Unknown error');
      return this.getFallbackAnalysis(userInput, projectName);
    }
  }

  private buildAnalysisPrompt(userInput: string, projectName?: string): string {
    return `Analyze this project idea:

${userInput}

${projectName ? `Project Name: ${projectName}` : ''}

Respond in JSON format with: understanding, gaps, suggestions, nextQuestions, problemStatement, productVision, primaryGoals, targetUsers, keyFeatures, techStack`;
  }

  private parseTextAnalysis(content: string, userInput: string): AnalysisResult {
    return {
      understanding: userInput,
      gaps: ['Using fallback analysis - response parsing failed'],
      suggestions: ['Provide more details about your project'],
      nextQuestions: ['What problem are you solving?', 'Who are your users?'],
      problemStatement: undefined,
      productVision: undefined,
      primaryGoals: [],
      targetUsers: undefined,
      keyFeatures: [],
    };
  }

  private getFallbackAnalysis(userInput: string, projectName?: string): AnalysisResult {
    const inputLower = userInput.toLowerCase();
    
    const goals: string[] = [];
    if (inputLower.includes('saas') || inputLower.includes('subscription')) {
      goals.push('Generate recurring revenue');
    }
    if (inputLower.includes('user')) {
      goals.push('Manage user accounts');
    }
    if (inputLower.includes('data') || inputLower.includes('analytics')) {
      goals.push('Store and analyze data');
    }
    goals.push('Core functionality');

    const features: string[] = [];
    if (inputLower.includes('dashboard')) features.push('Dashboard');
    if (inputLower.includes('user') || inputLower.includes('auth')) features.push('User authentication');
    if (inputLower.includes('admin')) features.push('Admin panel');
    if (inputLower.includes('api')) features.push('API integration');
    if (features.length === 0) features.push('Core features');

    let frontend = 'React (recommended)';
    let backend = 'Node.js (recommended)';
    let database = 'PostgreSQL (recommended)';

    if (inputLower.includes('next.js') || inputLower.includes('nextjs')) {
      frontend = 'Next.js';
    } else if (inputLower.includes('vue')) {
      frontend = 'Vue.js';
    } else if (inputLower.includes('angular')) {
      frontend = 'Angular';
    }

    if (inputLower.includes('python') || inputLower.includes('django')) {
      backend = 'Python/Django';
    } else if (inputLower.includes('rust')) {
      backend = 'Rust';
    } else if (inputLower.includes('go')) {
      backend = 'Go';
    }

    if (inputLower.includes('mongo')) {
      database = 'MongoDB';
    } else if (inputLower.includes('mysql')) {
      database = 'MySQL';
    } else if (inputLower.includes('sqlite')) {
      database = 'SQLite';
    }

    return {
      understanding: `The user wants to build: ${userInput}`,
      gaps: projectName ? [] : ['Project name not defined'],
      suggestions: [
        'Define your target audience',
        'List must-have features for MVP',
        'Choose a tech stack',
      ],
      nextQuestions: [
        'Who are your target users?',
        'What is the core problem you\'re solving?',
        'What features are must-have for launch?',
      ],
      problemStatement: `Build a solution to address the user's needs: ${userInput.substring(0, 100)}`,
      productVision: projectName ? `Build ${projectName} to help users accomplish their goals` : 'Build a successful product',
      primaryGoals: goals,
      targetUsers: 'End users who need this solution',
      keyFeatures: features,
      techStack: {
        frontend,
        backend,
        database,
      },
    };
  }

  public async generateQuestions(context: { userInput: string; gaps?: string[] }): Promise<string[]> {
    const analysis = await this.analyzeInput(context.userInput);
    return analysis.nextQuestions;
  }

  public async suggestTechStack(userInput: string): Promise<{ frontend?: string; backend?: string; database?: string }> {
    const analysis = await this.analyzeInput(userInput);
    return analysis.techStack || {};
  }
}

export default OpenCodeClient;
