import inquirer from 'inquirer';
import { Context, ContextCase, Mode, ValidationResult } from '../../types';
import { ContextManager } from './ContextManager';

export interface CaseHandlerResult {
  context: Context;
  nextAction: 'brainstorm' | 'write' | 'gather_more' | 'refine';
  message: string;
}

export class CaseHandlers {
  private contextManager: ContextManager;

  constructor(contextManager: ContextManager) {
    this.contextManager = contextManager;
  }

  public async handleNoContext(): Promise<CaseHandlerResult> {
    console.log('\n📝 Starting fresh - let\'s gather some information about your project.\n');

    const { hasExistingDocs } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'hasExistingDocs',
        message: 'Do you already have any documentation or specs for this project?',
        default: false,
      },
    ]);

    if (hasExistingDocs) {
      const { docsPath } = await inquirer.prompt([
        {
          type: 'input',
          name: 'docsPath',
          message: 'Enter the path to your existing documentation:',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Please enter a valid path';
            }
            return true;
          },
        },
      ]);

      const initialContext = this.contextManager.createInitialContext();
      initialContext.existingDocs = [docsPath];

      return {
        context: initialContext,
        nextAction: 'gather_more',
        message: 'Found existing docs. Let\'s explore them and fill in the gaps.',
      };
    }

    const { projectIdea } = await inquirer.prompt([
      {
        type: 'editor',
        name: 'projectIdea',
        message: 'Describe your project idea (or press enter to open editor):',
        default: '',
      },
    ]);

    const initialContext = this.contextManager.createInitialContext(projectIdea);

    return {
      context: initialContext,
      nextAction: 'brainstorm',
      message: 'Great! Let\'s explore this idea through brainstorming.',
    };
  }

  public async handlePartialContext(existingContext: Context): Promise<CaseHandlerResult> {
    console.log('\n📝 Found partial context. Let\'s fill in the gaps.\n');

    const validation = this.contextManager.validateContext(existingContext);
    const missingFields: string[] = [];

    if (!existingContext.projectName) {
      missingFields.push('project name');
    }
    if (!existingContext.projectType) {
      missingFields.push('project type');
    }

    if (missingFields.length > 0) {
      const answers: any = {};

      if (!existingContext.projectName) {
        const { projectName } = await inquirer.prompt([
          {
            type: 'input',
            name: 'projectName',
            message: 'What is the project name?',
            validate: (input: string) => {
              if (!input || input.trim().length === 0) {
                return 'Project name is required';
              }
              return true;
            },
          },
        ]);
        answers.projectName = projectName;
      }

      if (!existingContext.projectType) {
        const { projectType } = await inquirer.prompt([
          {
            type: 'list',
            name: 'projectType',
            message: 'What type of project is this?',
            choices: [
              { name: 'Web Application', value: 'WEB_APP' },
              { name: 'Mobile Application', value: 'MOBILE_APP' },
              { name: 'SaaS / Cloud Service', value: 'SAAS' },
              { name: 'CLI Tool', value: 'CLI_TOOL' },
              { name: 'AI System', value: 'AI_SYSTEM' },
            ],
          },
        ]);
        answers.projectType = projectType;
      }

      const updatedContext = this.contextManager.mergeContext(existingContext, answers);

      return {
        context: updatedContext,
        nextAction: 'brainstorm',
        message: 'Got it! Let\'s continue building context.',
      };
    }

    return {
      context: existingContext,
      nextAction: 'brainstorm',
      message: 'Context looks good! Let\'s move to brainstorming.',
    };
  }

  public async handleFullContext(existingContext: Context): Promise<CaseHandlerResult> {
    console.log('\n✅ Found full context. Ready for refinement or writing.\n');

    const completeness = this.contextManager.calculateContextCompleteness(existingContext);

    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: `Context completeness: ${completeness}%. What would you like to do?`,
        choices: [
          { name: '🧠 Brainstorm - Refine and expand the context', value: 'brainstorm' },
          { name: '✍️  Write - Generate artifacts from this context', value: 'write' },
          { name: '📝 Add More - Add additional context', value: 'gather_more' },
        ],
      },
    ]);

    return {
      context: existingContext,
      nextAction: action,
      message: `Proceeding with ${action}...`,
    };
  }

  public async handle(contextCase: ContextCase, existingContext?: Context): Promise<CaseHandlerResult> {
    switch (contextCase) {
      case ContextCase.NO_CONTEXT:
        return this.handleNoContext();

      case ContextCase.PARTIAL_CONTEXT:
        if (!existingContext) {
          return this.handleNoContext();
        }
        return this.handlePartialContext(existingContext);

      case ContextCase.FULL_CONTEXT:
        if (!existingContext) {
          return this.handleNoContext();
        }
        return this.handleFullContext(existingContext);

      default:
        return this.handleNoContext();
    }
  }
}

export default CaseHandlers;
