import * as fs from 'fs';
import * as path from 'path';
import { ContextManager } from '../context/ContextManager';

export interface ErrorRecoveryResult {
  success: boolean;
  action: string;
  message: string;
}

export class ErrorHandler {
  private contextManager: ContextManager;

  constructor(contextManager?: ContextManager) {
    this.contextManager = contextManager || new ContextManager();
  }

  public async handleMalformedContext(): Promise<ErrorRecoveryResult> {
    const venturePath = path.join(process.cwd(), '.venture');
    const contextPath = path.join(venturePath, 'context.json');

    if (!fs.existsSync(contextPath)) {
      return {
        success: true,
        action: 'no_context',
        message: 'No context file found - starting fresh',
      };
    }

    try {
      const data = fs.readFileSync(contextPath, 'utf-8');
      JSON.parse(data);

      return {
        success: true,
        action: 'valid_context',
        message: 'Context file is valid',
      };
    } catch (error) {
      console.log('\n⚠️  Corrupted context file detected\n');

      const { action } = await this.promptRecoveryAction();

      switch (action) {
        case 'backup':
          const backupPath = `${contextPath}.backup.${Date.now()}`;
          fs.copyFileSync(contextPath, backupPath);
          fs.unlinkSync(contextPath);

          return {
            success: true,
            action: 'backup_created',
            message: `Backed up corrupted file to ${path.basename(backupPath)} and reset context`,
          };

        case 'reset':
          fs.unlinkSync(contextPath);
          return {
            success: true,
            action: 'context_reset',
            message: 'Context has been reset',
          };

        case 'ignore':
        default:
          return {
            success: true,
            action: 'ignored',
            message: 'Continuing with potential issues',
          };
      }
    }
  }

  private async promptRecoveryAction(): Promise<{ action: string }> {
    const inquirer = await import('inquirer');
    
    return inquirer.default.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'How would you like to recover?',
        choices: [
          { name: 'Backup and reset - Save corrupted file, start fresh', value: 'backup' },
          { name: 'Reset - Delete corrupted context entirely', value: 'reset' },
          { name: 'Ignore - Try to continue anyway', value: 'ignore' },
        ],
        default: 'backup',
      },
    ]);
  }

  public handleEmptyInput(input: string | undefined): { valid: boolean; sanitized: string; message: string } {
    if (!input || input.trim().length === 0) {
      return {
        valid: false,
        sanitized: '',
        message: 'Input cannot be empty',
      };
    }

    const sanitized = input.trim();

    if (sanitized.length < 3) {
      return {
        valid: false,
        sanitized,
        message: 'Input is too short (minimum 3 characters)',
      };
    }

    if (sanitized.length > 10000) {
      return {
        valid: false,
        sanitized: sanitized.substring(0, 10000),
        message: 'Input truncated to 10,000 characters',
      };
    }

    return {
      valid: true,
      sanitized,
      message: 'Input is valid',
    };
  }

  public async handleMissingProjectPath(): Promise<string | null> {
    const venturePath = path.join(process.cwd(), '.venture');
    
    if (!fs.existsSync(venturePath)) {
      const { createPath } = await import('inquirer').then(m => m.default.prompt([
        {
          type: 'confirm',
          name: 'createPath',
          message: `.venture directory not found in current location. Use current directory?`,
          default: true,
        },
      ]));

      if (createPath) {
        fs.mkdirSync(venturePath, { recursive: true });
        return process.cwd();
      }

      return null;
    }

    return process.cwd();
  }

  public logError(context: string, error: Error): void {
    const logPath = path.join(process.cwd(), '.venture', 'error.log');
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${context}: ${error.message}\n${error.stack}\n\n`;

    const dir = path.dirname(logPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.appendFileSync(logPath, logEntry);
  }

  public gracefulShutdown(message: string): void {
    console.error(`\n❌ ${message}\n`);
    console.log('Run "venture init" to start fresh or check .venture/ for issues.\n');
    process.exit(1);
  }
}

export default ErrorHandler;
