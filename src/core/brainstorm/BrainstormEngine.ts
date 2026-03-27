import inquirer from 'inquirer';
import { Context, BrainstormOutput, Mode } from '../../types';
import { ContextManager } from '../context/ContextManager';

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

    if (!this.context.projectName) {
      gaps.push('Project name not defined');
    }
    if (!this.context.projectType) {
      gaps.push('Project type not specified');
    }
    if (!this.context.userInput || this.context.userInput.length < 50) {
      gaps.push('Project description is too brief');
    }

    return gaps;
  }

  private generateSuggestions(): string[] {
    const suggestions: string[] = [];

    if (!this.context.projectType) {
      suggestions.push('Define the project type to enable appropriate tech stack suggestions');
    }
    if (!this.context.existingDocs || this.context.existingDocs.length === 0) {
      suggestions.push('Consider documenting existing requirements');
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

    questions.push('Who are your target users?');
    questions.push('What is the core problem you\'re solving?');
    questions.push('What similar products exist and how is yours different?');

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

      const contextUpdate: Partial<Context> = {};
      for (const [question, answer] of Object.entries(answers)) {
        if (question.toLowerCase().includes('name') && !this.context.projectName) {
          contextUpdate.projectName = answer;
        } else if (question.toLowerCase().includes('type') && !this.context.projectType) {
          contextUpdate.projectType = answer as any;
        } else if (question.toLowerCase().includes('target users')) {
          contextUpdate.userInput = (this.context.userInput || '') + `\nTarget Users: ${answer}`;
        }
      }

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
