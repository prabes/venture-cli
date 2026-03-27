import inquirer from 'inquirer';
import { Context, BrainstormOutput, Mode, PRDContext, TechStackContext } from '../../types';
import { ContextManager } from '../context/ContextManager';
import { ContextMapper } from '../mapper/ContextMapper';

const MAX_ITERATIONS = 5;

export interface Question {
  id: string;
  question: string;
  category: 'clarification' | 'expansion' | 'validation' | 'gap';
}

export class BrainstormEngine {
  private contextManager: ContextManager;
  private context: Context;
  private iterations: number = 0;
  private outputs: BrainstormOutput[] = [];

  constructor(contextManager: ContextManager, context: Context) {
    this.contextManager = contextManager;
    this.context = context;
  }

  public async run(): Promise<BrainstormOutput> {
    console.log('\n🧠 Starting Brainstorm Mode\n');
    console.log('I\'ll help you explore and refine your idea through structured questioning.\n');

    const initialOutput = await this.generateInitialOutput();
    this.outputs.push(initialOutput);

    while (this.iterations < MAX_ITERATIONS) {
      const completeness = this.calculateCompleteness(initialOutput);

      console.log(`📊 Completeness Score: ${completeness}%`);

      if (completeness >= 80) {
        console.log('\n✅ Context is looking solid! Ready to proceed to writing.');
        break;
      }

      const shouldContinue = await this.askToContinue();
      if (!shouldContinue) {
        break;
      }

      const nextOutput = await this.iterate();
      this.outputs.push(nextOutput);
      initialOutput.gaps = nextOutput.gaps;
      initialOutput.suggestions = nextOutput.suggestions;
      initialOutput.nextQuestions = nextOutput.nextQuestions;
    }

    if (this.iterations >= MAX_ITERATIONS) {
      console.log('\n⚠️  Reached maximum iterations. Let\'s move forward with what we have.');
    }

    return initialOutput;
  }

  private async generateInitialOutput(): Promise<BrainstormOutput> {
    console.log('🔍 Analyzing your project idea...\n');

    const understanding = this.generateUnderstanding();
    const gaps = this.identifyGaps();
    const suggestions = this.generateSuggestions();
    const nextQuestions = this.generateNextQuestions(gaps);

    return {
      understanding,
      gaps,
      suggestions,
      nextQuestions,
      completenessScore: this.calculateCompleteness({
        understanding,
        gaps,
        suggestions,
        nextQuestions,
        completenessScore: 0,
      }),
    };
  }

  private generateUnderstanding(): string {
    const idea = this.context.userInput || 'No initial idea provided';
    return `The user wants to build: ${idea}`;
  }

  private identifyGaps(): string[] {
    const gaps: string[] = [];
    const inputLower = (this.context.userInput || '').toLowerCase();

    if (!this.context.projectName) {
      gaps.push('Project name not defined');
    }
    if (!this.context.projectType) {
      gaps.push('Project type not specified');
    }
    if (!this.context.userInput || this.context.userInput.length < 20) {
      gaps.push('Project description is too brief');
    }

    const prd = this.context.prd || {};
    const techStack = this.context.techStack || {};

    if (!prd.problemStatement && !inputLower.includes('problem') && !inputLower.includes('solving')) {
      gaps.push('Problem statement not identified');
    }
    if (!prd.primaryGoals || prd.primaryGoals.length === 0) {
      gaps.push('Primary goals not defined');
    }
    if (!prd.primaryUsers && !inputLower.includes('user')) {
      gaps.push('Target users not specified');
    }
    if (!prd.keyFeatures || prd.keyFeatures.length === 0) {
      gaps.push('Key features not identified');
    }

    if (!techStack.frontendFramework) {
      gaps.push('Frontend framework not chosen');
    }
    if (!techStack.backendRuntime) {
      gaps.push('Backend runtime not chosen');
    }
    if (!techStack.primaryDatabase) {
      gaps.push('Database not specified');
    }

    return gaps;
  }

  private generateSuggestions(): string[] {
    const suggestions: string[] = [];
    const inputLower = (this.context.userInput || '').toLowerCase();

    if (!this.context.projectType) {
      suggestions.push('Define the project type to enable appropriate tech stack suggestions');
    }

    const prd = this.context.prd || {};
    const techStack = this.context.techStack || {};

    if (!prd.problemStatement) {
      suggestions.push('Define the problem you are solving to clarify product direction');
    }
    if (prd.primaryGoals && prd.primaryGoals.length < 2) {
      suggestions.push('Consider adding more primary goals to define scope');
    }
    if (!prd.keyFeatures || prd.keyFeatures.length < 3) {
      suggestions.push('List at least 3 key features for MVP');
    }
    if (!techStack.primaryDatabase && inputLower.includes('data')) {
      suggestions.push('Choose a database technology based on data needs');
    }
    if (!prd.successMetrics || prd.successMetrics.length === 0) {
      suggestions.push('Define success metrics to measure product progress');
    }

    return suggestions;
  }

  private generateNextQuestions(gaps: string[]): string[] {
    const questions: string[] = [];

    if (gaps.includes('Project name not defined')) {
      questions.push('What is the name of your project?');
    }
    if (gaps.includes('Project type not specified')) {
      questions.push('What type of application are you building? (Web, Mobile, SaaS, CLI, AI)');
    }
    if (gaps.includes('Problem statement not identified')) {
      questions.push('What specific problem does your product solve?');
    }
    if (gaps.includes('Primary goals not defined')) {
      questions.push('What are the top 3 goals you want to achieve?');
    }
    if (gaps.includes('Target users not specified')) {
      questions.push('Who are your target users? Describe them briefly.');
    }
    if (gaps.includes('Key features not identified')) {
      questions.push('What are the must-have features for your MVP?');
    }
    if (gaps.includes('Frontend framework not chosen')) {
      questions.push('Do you have a preference for the frontend framework? (React, Vue, Angular)');
    }
    if (gaps.includes('Backend runtime not chosen')) {
      questions.push('Do you have a preference for the backend? (Node, Python, Go, Rust)');
    }
    if (gaps.includes('Database not specified')) {
      questions.push('What type of data will you store? (relational, document, key-value)');
    }
    if (gaps.includes('Success metrics not defined')) {
      questions.push('How will you measure success? (users, revenue, engagement)');
    }

    if (questions.length === 0) {
      questions.push('Who are your target users?');
      questions.push('What is the core problem you\'re solving?');
      questions.push('What similar products exist and how is yours different?');
    }

    return questions;
  }

  private async iterate(): Promise<BrainstormOutput> {
    this.iterations++;
    console.log(`\n🔄 Iteration ${this.iterations}/${MAX_ITERATIONS}\n`);

    const questions = this.generateNextQuestions(this.identifyGaps());

    if (questions.length > 0) {
      const answers: Record<string, string> = {};

      for (const q of questions.slice(0, 3)) {
        const { answer } = await inquirer.prompt([
          {
            type: 'input',
            name: q,
            message: q,
          },
        ]);
        answers[q] = answer;
      }

      const prdUpdate: Partial<Context['prd']> = {};
      const techStackUpdate: Partial<Context['techStack']> = {};
      const contextUpdate: Partial<Context> = {};

      for (const [question, answer] of Object.entries(answers)) {
        const qLower = question.toLowerCase();
        
        if (qLower.includes('name') && !this.context.projectName) {
          contextUpdate.projectName = answer;
        } else if (qLower.includes('type') && !this.context.projectType) {
          contextUpdate.projectType = answer as any;
        } else if (qLower.includes('problem')) {
          prdUpdate.problemStatement = answer;
        } else if (qLower.includes('goal')) {
          prdUpdate.primaryGoals = answer.split(/[,;]/).map(g => g.trim()).filter(g => g);
        } else if (qLower.includes('target user') || qLower.includes('who are')) {
          prdUpdate.primaryUsers = answer;
        } else if (qLower.includes('feature')) {
          prdUpdate.keyFeatures = answer.split(/[,;]/).map(f => f.trim()).filter(f => f);
        } else if (qLower.includes('frontend') || qLower.includes('react') || qLower.includes('vue')) {
          techStackUpdate.frontendFramework = answer;
        } else if (qLower.includes('backend') || qLower.includes('node') || qLower.includes('python')) {
          techStackUpdate.backendRuntime = answer;
        } else if (qLower.includes('data') || qLower.includes('database') || qLower.includes('sql')) {
          techStackUpdate.primaryDatabase = answer;
        } else if (qLower.includes('success') || qLower.includes('measure')) {
          prdUpdate.successMetrics = answer.split(/[,;]/).map(m => m.trim()).filter(m => m);
        }
      }

      const mapper = new ContextMapper({ ...this.context, ...contextUpdate });
      const mapped = mapper.map();

      contextUpdate.prd = { ...mapped.prd, ...prdUpdate };
      contextUpdate.techStack = { ...mapped.techStack, ...techStackUpdate };

      this.context = this.contextManager.mergeContext(this.context, contextUpdate);
      await this.contextManager.saveContext(this.context);
    }

    return this.generateInitialOutput();
  }

  private calculateCompleteness(output: BrainstormOutput): number {
    let score = 0;

    if (output.understanding && output.understanding.length > 10) score += 25;
    if (output.gaps.length < 3) score += 25;
    if (output.suggestions.length > 0) score += 25;
    if (output.nextQuestions.length > 0) score += 25;

    return Math.min(score, 100);
  }

  private async askToContinue(): Promise<boolean> {
    const { shouldContinue } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'shouldContinue',
        message: 'Continue refining?',
        default: true,
      },
    ]);

    return shouldContinue;
  }

  public getIterations(): number {
    return this.iterations;
  }

  public getOutputs(): BrainstormOutput[] {
    return this.outputs;
  }
}

export default BrainstormEngine;
