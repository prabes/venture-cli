#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import ora from 'ora';
import { BaseCommand, CommandOptions } from './commands/base';
import { ContextManager } from './core/context/ContextManager';
import { CaseHandlers } from './core/context/CaseHandlers';
import { BrainstormEngine } from './core/brainstorm/BrainstormEngine';
import { WritingEngine } from './core/writing/WritingEngine';
import { Mode, ContextCase, ArtifactType, ProductType } from './types';
import { RepoScaffolder } from './core/repo/RepoScaffolder';
import { AgentGenerator } from './core/agents/AgentGenerator';
import { SampleGenerator } from './core/samples/SampleGenerator';
import { FeedbackEngine } from './core/feedback/FeedbackEngine';
import { ErrorHandler } from './core/feedback/ErrorHandler';
import { OpenCodeClient } from './lib/opencode-client';
import { ContextMapper } from './core/mapper/ContextMapper';

const program = new Command();

program
  .name('venture')
  .description('Product Thinking + Documentation Engine - Transform ideas into structured artifacts')
  .version('1.1.0')
  .hook('preAction', (thisCommand) => {
    const opts = thisCommand.opts();
    if (opts.verbose) {
      process.env.VERBOSE = 'true';
    }
    if (opts.color === false) {
      process.env.NO_COLOR = 'true';
    }
  });

program.on('command:*', () => {
  console.error('Invalid command: %s\nSee --help for a list of available commands.', program.args.join(' '));
  process.exit(1);
});

interface SessionSummary {
  mode: string;
  iterations: number;
  artifactsGenerated: number;
  contextCase: string;
  startTime: Date;
  endTime: Date;
}

async function runInteractive(): Promise<void> {
  const startTime = new Date();
  const summary: SessionSummary = {
    mode: 'interactive',
    iterations: 0,
    artifactsGenerated: 0,
    contextCase: 'unknown',
    startTime,
    endTime: new Date(),
  };

  console.log('\n🚀 Welcome to Venture-CLI\n');
  console.log('Transforming your ideas into structured artifacts...\n');

  const spinner = ora({ text: 'Checking project context...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const contextCase = contextManager.detectContextCase();
  summary.contextCase = contextCase;
  
  spinner.succeed(`Context detected: ${contextCase}`);

  const caseHandlers = new CaseHandlers(contextManager);
  const existingContext = contextManager.getContext();

  let currentContext = existingContext || contextManager.createInitialContext();

  const handleResult = await caseHandlers.handle(contextCase, currentContext);
  
  if (handleResult.context !== currentContext) {
    await contextManager.saveContext(handleResult.context);
    currentContext = handleResult.context;
  }

  console.log(`\n${handleResult.message}\n`);

  let shouldProceed = true;

  while (shouldProceed) {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          { name: '🧠 Brainstorm - Explore and refine your idea', value: 'brainstorm' },
          { name: '✍️  Write - Generate artifacts from context', value: 'write' },
          { name: '📋 Status - View current context', value: 'status' },
          { name: '❌ Exit - End session', value: 'exit' },
        ],
      },
    ]);

    switch (action) {
      case 'brainstorm': {
        const brainstormSpinner = ora({ text: 'Starting Brainstorm Mode...', spinner: 'dots' }).start();
        
        const session = contextManager.createInitialSession(Mode.BRAINSTORM);
        await contextManager.saveSession(session);
        
        brainstormSpinner.succeed('Brainstorm Mode started');

        const engine = new BrainstormEngine(contextManager, currentContext);
        
        console.log('\n--- Brainstorm Session ---\n');
        const output = await engine.run();
        
        summary.iterations = engine.getIterations();

        const completeness = output.completenessScore;
        console.log(`\n📊 Final Completeness Score: ${completeness}%`);
        
        if (output.gaps.length > 0) {
          console.log('\n📝 Remaining gaps:');
          output.gaps.forEach(gap => console.log(`  • ${gap}`));
        }

        const { proceedToWrite } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'proceedToWrite',
            message: 'Proceed to generate artifacts?',
            default: completeness >= 50,
          },
        ]);

        if (proceedToWrite) {
          action.value = 'write';
        } else {
          action.value = 'status';
        }
        
        if (action === 'write') {
          continue;
        }
        break;
      }

      case 'write': {
        const validation = contextManager.validateContext(currentContext);
        
        if (!validation.isValid) {
          console.log('\n⚠️  Context validation issues:');
          validation.errors.forEach(err => console.log(`  ❌ ${err}`));
          
          const { fixFirst } = await inquirer.prompt([
            {
              type: 'confirm',
              name: 'fixFirst',
              message: 'Fix issues in Brainstorm mode first?',
              default: true,
            },
          ]);

          if (fixFirst) {
            const engine = new BrainstormEngine(contextManager, currentContext);
            await engine.run();
            continue;
          }
        }

        if (validation.warnings.length > 0) {
          console.log('\n⚠️  Warnings:');
          validation.warnings.forEach(w => console.log(`  ⚡ ${w}`));
        }

        const { confirmWrite } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'confirmWrite',
            message: 'Generate all artifacts in /docs/?',
            default: true,
          },
        ]);

        if (!confirmWrite) {
          console.log('Cancelled.\n');
          break;
        }

        const writeSpinner = ora({ text: 'Generating artifacts...', spinner: 'dots' }).start();
        
        try {
          const writingEngine = new WritingEngine(currentContext);
          const results = await writingEngine.run();
          
          summary.artifactsGenerated = results.filter(r => r.success).length;
          
          writeSpinner.succeed(`Generated ${summary.artifactsGenerated} artifacts`);
        } catch (error) {
          writeSpinner.fail(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
        break;
      }

      case 'status': {
        const completeness = contextManager.calculateContextCompleteness(currentContext);
        
        console.log('\n📋 Current Context Status:\n');
        console.log(`  Project: ${currentContext.projectName || '(not set)'}`);
        console.log(`  Type: ${currentContext.projectType || '(not set)'}`);
        console.log(`  Completeness: ${completeness}%`);
        console.log(`  Brainstorm iterations: ${summary.iterations}`);
        console.log(`  Artifacts generated: ${summary.artifactsGenerated}`);
        console.log('');
        break;
      }

      case 'exit':
      default:
        shouldProceed = false;
        break;
    }
  }

  summary.endTime = new Date();
  const duration = Math.round((summary.endTime.getTime() - summary.startTime.getTime()) / 1000);

  console.log('\n📊 Session Summary:\n');
  console.log(`  Duration: ${duration}s`);
  console.log(`  Brainstorm iterations: ${summary.iterations}`);
  console.log(`  Artifacts generated: ${summary.artifactsGenerated}`);
  console.log(`  Context completeness: ${contextManager.calculateContextCompleteness(currentContext)}%`);

  if (summary.artifactsGenerated > 0) {
    const feedbackEngine = new FeedbackEngine();
    await feedbackEngine.collectFeedback(summary.artifactsGenerated);
  }

  console.log('\n👋 Thanks for using Venture-CLI!\n');
}

async function cmdInit(options: { name?: string; type?: string }): Promise<void> {
  const spinner = ora({ text: 'Initializing...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  let projectName = options.name;
  let projectType = options.type as ProductType | undefined;
  
  if (!projectName || !projectType) {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        default: options.name,
        when: !projectName,
      },
      {
        type: 'list',
        name: 'projectType',
        message: 'Project type:',
        choices: [
          { name: 'Web Application', value: 'WEB_APP' },
          { name: 'Mobile Application', value: 'MOBILE_APP' },
          { name: 'SaaS / Cloud Service', value: 'SAAS' },
          { name: 'CLI Tool', value: 'CLI_TOOL' },
          { name: 'AI System', value: 'AI_SYSTEM' },
        ],
        default: options.type,
        when: !projectType,
      },
    ]);
    
    projectName = answers.projectName || projectName;
    projectType = answers.projectType || projectType;
  }
  
  const context = contextManager.createInitialContext();
  context.projectName = projectName;
  context.projectType = projectType as ProductType;
  
  await contextManager.saveContext(context);
  
  spinner.succeed(`Initialized: ${projectName} (${projectType})`);
  console.log(`\nRun 'venture' to start brainstorming or 'venture write' to generate artifacts.\n`);
}

async function cmdBrainstorm(options: { iterations?: number }): Promise<void> {
  const spinner = ora({ text: 'Loading context...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const context = contextManager.getContext();
  if (!context) {
    spinner.fail('No context found. Run "venture init" first.');
    return;
  }
  
  spinner.succeed('Context loaded');
  
  const session = contextManager.createInitialSession(Mode.BRAINSTORM);
  await contextManager.saveSession(session);
  
  const engine = new BrainstormEngine(contextManager, context);
  
  console.log('\n🧠 Brainstorm Mode\n');
  
  for (let i = 0; i < (options.iterations || 1); i++) {
    console.log(`\n--- Iteration ${i + 1} ---\n`);
    await engine.run();
  }
  
  const output = engine.getOutputs()[engine.getOutputs().length - 1];
  console.log(`\n📊 Completeness Score: ${output.completenessScore}%\n`);
}

async function cmdWrite(): Promise<void> {
  const spinner = ora({ text: 'Loading context...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const context = contextManager.getContext();
  if (!context) {
    spinner.fail('No context found. Run "venture init" first.');
    return;
  }
  
  const validation = contextManager.validateContext(context);
  if (!validation.isValid) {
    spinner.fail('Context is invalid. Run "venture brainstorm" to fix issues.');
    return;
  }
  
  spinner.succeed('Context validated');
  
  const writeSpinner = ora({ text: 'Generating artifacts...', spinner: 'dots' }).start();
  
  try {
    const writingEngine = new WritingEngine(context);
    const results = await writingEngine.run();
    
    const successCount = results.filter(r => r.success).length;
    writeSpinner.succeed(`Generated ${successCount} artifacts`);
    
    console.log('\n📁 Files created:');
    results.forEach(r => {
      if (r.success) {
        console.log(`  ✅ ${r.filePath}`);
      }
    });
  } catch (error) {
    writeSpinner.fail(`Error: ${error instanceof Error ? error.message : 'Unknown'}`);
  }
}

async function cmdRefine(options: { artifact?: string }): Promise<void> {
  const artifactType = options.artifact?.toUpperCase() as ArtifactType | undefined;
  
  const spinner = ora({ text: 'Refining artifact...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const context = contextManager.getContext();
  if (!context) {
    spinner.fail('No context found. Run "venture init" first.');
    return;
  }
  
  if (!artifactType) {
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'artifact',
        message: 'Which artifact to refine?',
        choices: [
          { name: 'PRD (01-PRD.md)', value: 'PRD' },
          { name: 'Tech Stack (03-TECH_STACK.md)', value: 'TECH_STACK' },
          { name: 'Data Model (04-DATA_MODEL.md)', value: 'DATA_MODEL' },
          { name: 'API Spec (05-API_SPEC.md)', value: 'API_SPEC' },
          { name: 'Agents (AGENTS.md)', value: 'AGENTS' },
        ],
      },
    ]);
    
    await cmdRefine({ artifact: answers.artifact });
    return;
  }
  
  spinner.succeed(`Refining ${artifactType}`);
  console.log(`\nRefinement for ${artifactType} not yet implemented.\n`);
}

async function cmdGenerateAgent(options: { scope?: string; all?: boolean }): Promise<void> {
  const spinner = ora({ text: 'Loading context...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const context = contextManager.getContext();
  if (!context) {
    spinner.fail('No context found. Run "venture init" first.');
    return;
  }
  
  spinner.succeed('Context loaded');
  
  const agentGenerator = new AgentGenerator(context);
  
  if (options.all) {
    console.log('\n🤖 Generating all agent files...\n');
    
    const results = await agentGenerator.generateAll();
    
    results.forEach(result => {
      if (result.success) {
        console.log(`  ✅ ${result.scope}: ${result.filePath}`);
      } else {
        console.log(`  ❌ ${result.scope}: ${result.error}`);
      }
    });
    
    console.log('\n🎉 Agent files generated!\n');
  } else {
    const scope = (options.scope || 'root') as 'root' | 'backend' | 'frontend';
    
    const generateSpinner = ora({ text: `Generating ${scope} agent...`, spinner: 'dots' }).start();
    
    const result = await agentGenerator.generate(scope);
    
    if (result.success) {
      generateSpinner.succeed(`Generated ${scope} AGENT.md`);
      console.log(`\n📁 ${result.filePath}\n`);
    } else {
      generateSpinner.fail(`Failed: ${result.error}`);
    }
  }
}

const initCmd = program.command('init')
  .description('Initialize a new project context')
  .option('-n, --name <name>', 'Project name')
  .option('-t, --type <type>', 'Project type (WEB_APP, MOBILE_APP, SAAS, CLI_TOOL, AI_SYSTEM)')
  .action(cmdInit);

async function cmdCreate(projectIdea: string, options: { name?: string; type?: string; scaffold?: boolean }): Promise<void> {
  let projectIdeaInput = projectIdea;
  
  if (!projectIdeaInput) {
    const { idea } = await inquirer.prompt([
      {
        type: 'input',
        name: 'idea',
        message: 'What do you want to build?',
        validate: (input: string) => input.length > 5 || 'Please describe your project idea',
      },
    ]);
    projectIdeaInput = idea;
  }

  const spinner = ora({ text: 'Analyzing your project idea...', spinner: 'dots' }).start();

  const openCodeClient = new OpenCodeClient();
  const analysis = await openCodeClient.analyzeInput(projectIdeaInput, options.name);

  spinner.succeed('Analysis complete');

  let projectName = options.name;
  let projectType = (options.type as ProductType) || ProductType.WEB_APP;

  if (!projectName || !projectType) {
    const { name, type } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Project name:',
        default: analysis.techStack?.frontend?.includes('Next') ? 'my-next-app' : 'my-project',
        when: !projectName,
      },
      {
        type: 'list',
        name: 'type',
        message: 'Project type:',
        choices: [
          { name: 'Web Application', value: 'WEB_APP' },
          { name: 'Mobile Application', value: 'MOBILE_APP' },
          { name: 'SaaS / Cloud Service', value: 'SAAS' },
          { name: 'CLI Tool', value: 'CLI_TOOL' },
          { name: 'AI System', value: 'AI_SYSTEM' },
        ],
        when: !projectType,
      },
    ]);
    projectName = name || projectName;
    projectType = type || projectType;
  }

  const context: any = {
    userInput: projectIdeaInput,
    existingDocs: [],
    previousOutputs: [],
    projectName,
    projectType,
    prd: {
      problemStatement: analysis.problemStatement,
      productVision: analysis.productVision,
      primaryGoals: analysis.primaryGoals,
      primaryUsers: analysis.targetUsers,
      keyFeatures: analysis.keyFeatures,
    },
    techStack: {
      frontendFramework: analysis.techStack?.frontend,
      backendRuntime: analysis.techStack?.backend,
      primaryDatabase: analysis.techStack?.database,
    },
  };

  const mapper = new ContextMapper(context);
  const mappedContext = mapper.mergeWithContext(context);

  const contextManager = new ContextManager();
  await contextManager.initialize();
  await contextManager.saveContext(mappedContext);

  console.log('\n📋 Context Summary:\n');
  console.log(`  Project: ${projectName}`);
  console.log(`  Type: ${projectType}`);
  console.log(`  Problem: ${analysis.problemStatement?.substring(0, 50) || 'Not defined'}...`);
  console.log(`  Goals: ${analysis.primaryGoals?.slice(0, 2).join(', ') || 'Not defined'}`);
  console.log('');

  const { generate } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'generate',
      message: 'Generate all artifacts?',
      default: true,
    },
  ]);

  if (generate) {
    const writeSpinner = ora({ text: 'Generating artifacts...', spinner: 'dots' }).start();

    try {
      const writingEngine = new WritingEngine(mappedContext);
      const results = await writingEngine.run();
      
      const successCount = results.filter((r: any) => r.success).length;
      writeSpinner.succeed(`Generated ${successCount} artifacts`);

      if (options.scaffold !== false) {
        console.log('\n📁 Creating project structure...\n');
        
        const scaffolder = new RepoScaffolder(mappedContext, process.cwd());
        const scaffoldResult = await scaffolder.scaffold({
          projectPath: process.cwd(),
          projectName: projectName!,
          projectType: projectType!,
          force: false,
          skipPrompt: true,
        });

        if (scaffoldResult.success) {
          console.log('✅ Project structure created');
        }
      }

      console.log('\n🎉 Project setup complete!\n');
      console.log('Next steps:');
      console.log('  - Review generated docs in /docs/');
      console.log('  - Run OpenCode to start building');
    } catch (error) {
      writeSpinner.fail(`Error: ${error instanceof Error ? error.message : 'Unknown'}`);
    }
  }
}

const createCmd = program.command('create <project-idea>')
  .description('Magic mode - generate project from idea in one command')
  .option('-n, --name <name>', 'Project name')
  .option('-t, --type <type>', 'Project type (WEB_APP, MOBILE_APP, SAAS, CLI_TOOL, AI_SYSTEM)')
  .option('-s, --scaffold', 'Also create project folder structure', true)
  .option('--no-scaffold', 'Skip project folder structure creation')
  .action(cmdCreate);

const brainstormCmd = program.command('brainstorm')
  .description('Run brainstorm mode non-interactively')
  .option('-i, --iterations <n>', 'Number of iterations', '1')
  .action(cmdBrainstorm);

const writeCmd = program.command('write')
  .description('Generate artifacts from context')
  .action(cmdWrite);

const refineCmd = program.command('refine')
  .description('Update specific artifact')
  .option('-a, --artifact <type>', 'Artifact type (PRD, TECH_STACK, DATA_MODEL, API_SPEC, AGENTS)')
  .action(cmdRefine);

const generateAgentCmd = program.command('generate-agent')
  .description('Generate AGENTS.md for a scope')
  .option('-s, --scope <scope>', 'Agent scope (root, backend, frontend)', 'root')
  .option('-a, --all', 'Generate all agent files (root, backend, frontend)', false)
  .action(cmdGenerateAgent);

async function cmdScaffold(options: { path?: string; force?: boolean }): Promise<void> {
  const spinner = ora({ text: 'Loading context...', spinner: 'dots' }).start();
  
  const contextManager = new ContextManager();
  await contextManager.initialize();
  
  const context = contextManager.getContext();
  if (!context) {
    spinner.fail('No context found. Run "venture init" first.');
    return;
  }
  
  spinner.succeed('Context loaded');
  
  const projectPath = options.path || process.cwd();
  
  const scaffolder = new RepoScaffolder(context, projectPath);
  
  console.log('\n📁 Repo Scaffolding\n');
  
  const result = await scaffolder.scaffold({
    projectPath,
    projectName: context.projectName || 'my-project',
    projectType: context.projectType || ProductType.WEB_APP,
    force: options.force,
    skipPrompt: options.force,
  });
  
  if (result.success) {
    console.log('\n✅ Created directories:');
    result.createdDirs.forEach(dir => console.log(`  📁 ${dir}/`));
    
    console.log('\n✅ Created files:');
    result.createdFiles.forEach(file => console.log(`  📄 ${file}`));
    
    console.log('\n🎉 Project scaffolding complete!\n');
  } else {
    console.log('\n❌ Errors:');
    result.errors.forEach(err => console.log(`  ${err}`));
  }
}

const scaffoldCmd = program.command('scaffold')
  .description('Create project folder structure and base files')
  .option('-p, --path <path>', 'Project path', process.cwd())
  .option('-f, --force', 'Overwrite existing files', false)
  .action(cmdScaffold);

async function cmdSamples(): Promise<void> {
  const spinner = ora({ text: 'Generating sample artifacts...', spinner: 'dots' }).start();
  
  const sampleGenerator = new SampleGenerator();
  const results = await sampleGenerator.generateAll();
  
  const successCount = results.filter(r => r.success).length;
  
  if (successCount > 0) {
    spinner.succeed(`Generated ${successCount} sample files`);
    
    console.log('\n📁 Created samples:');
    results.forEach(r => {
      if (r.success) {
        console.log(`  ✅ ${r.filePath}`);
      }
    });
  } else {
    spinner.fail('Failed to generate samples');
  }
}

const samplesCmd = program.command('samples')
  .description('Generate sample artifact reference files')
  .action(cmdSamples);

async function cmdFeedback(): Promise<void> {
  const feedbackEngine = new FeedbackEngine();
  feedbackEngine.displaySummary();
}

const feedbackCmd = program.command('feedback')
  .description('View feedback summary and suggestions')
  .action(cmdFeedback);

async function initializeWithErrorHandling(): Promise<void> {
  const errorHandler = new ErrorHandler();
  
  await errorHandler.handleMalformedContext();
  
  await runInteractive();
}

if (process.argv.length === 2) {
  initializeWithErrorHandling().catch(console.error);
} else {
  program.parse(process.argv);
}

export { program, BaseCommand };
export type { CommandOptions };
