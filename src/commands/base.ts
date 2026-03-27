import { Command } from 'commander';

export abstract class BaseCommand {
  protected command: Command;
  protected program: Command;

  constructor(program: Command) {
    this.program = program;
    this.command = new Command();
    this.configure();
  }

  protected abstract configure(): void;

  public getCommand(): Command {
    return this.command;
  }

  protected addCommonOptions(): void {
    this.command.option('-v, --verbose', 'Enable verbose output');
    this.command.option('--no-color', 'Disable colored output');
  }

  protected validateInput(value: string, fieldName: string): string {
    if (!value || value.trim().length === 0) {
      throw new Error(`${fieldName} cannot be empty`);
    }
    return value.trim();
  }
}

export interface CommandOptions {
  verbose?: boolean;
  color?: boolean;
}
