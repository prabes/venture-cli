import * as fs from 'fs';
import * as path from 'path';
import { Context, ProductType, AgentScope } from '../../types';

export type AgentScopeType = 'root' | 'backend' | 'frontend';

export interface AgentGenerationResult {
  success: boolean;
  scope: AgentScopeType;
  filePath: string;
  error?: string;
}

export class AgentGenerator {
  private context: Context;
  private projectPath: string;

  constructor(context: Context, projectPath: string = process.cwd()) {
    this.context = context;
    this.projectPath = projectPath;
  }

  public generateRootAgent(): AgentScope {
    return {
      name: 'System',
      type: 'root',
      responsibilities: [
        'Coordinate between frontend and backend agents',
        'Ensure consistency across all generated code',
        'Manage context and state across agent sessions',
        'Validate that all code follows project conventions',
        'Ensure proper error handling and logging',
      ],
      constraints: [
        'All code must follow the project conventions defined in this file',
        'No modifications to core types without approval',
        'Keep artifacts in sync with context',
        'All new files must include proper TypeScript types',
        'No hardcoded secrets or credentials',
      ],
      codingRules: [
        'Use TypeScript for all new code',
        'Follow existing naming conventions (camelCase for variables, PascalCase for classes)',
        'Include JSDoc comments for public APIs',
        'Keep functions small and focused (max 50 lines)',
        'Always handle errors appropriately',
        'Use meaningful variable and function names',
      ],
      doList: [
        'Document all public APIs with JSDoc',
        'Use type-safe patterns throughout',
        'Keep functions small and focused',
        'Write tests for new features',
        'Follow DRY (Don\'t Repeat Yourself) principle',
        'Use proper error handling',
        'Log important events and errors',
      ],
      dontList: [
        'Don\'t use any types - always use proper TypeScript types',
        'Don\'t skip error handling',
        'Don\'t commit secrets or credentials',
        'Don\'t create duplicate code',
        'Don\'t ignore TypeScript warnings',
        'Don\'t use var - use const/let instead',
        'Don\'t create functions longer than 50 lines',
      ],
    };
  }

  public generateBackendAgent(): AgentScope {
    return {
      name: 'Backend',
      type: 'backend',
      responsibilities: [
        'Implement API endpoints and routes',
        'Design and manage database schemas',
        'Implement business logic and services',
        'Handle authentication and authorization',
        'Ensure API security best practices',
        'Write backend unit tests',
      ],
      constraints: [
        'Follow RESTful API conventions',
        'Use proper HTTP status codes',
        'Validate all input data',
        'Implement proper error responses',
        'Use environment variables for configuration',
      ],
      codingRules: [
        'Use Express.js or similar framework patterns',
        'Organize routes, controllers, and services separately',
        'Use proper middleware for cross-cutting concerns',
        'Implement proper request validation',
        'Use async/await for all asynchronous operations',
      ],
      doList: [
        'Use proper HTTP methods (GET, POST, PUT, DELETE)',
        'Return consistent response formats',
        'Implement rate limiting for public endpoints',
        'Use proper authentication middleware',
        'Log all API requests and errors',
        'Use environment variables for secrets',
      ],
      dontList: [
        'Don\'t expose database credentials in code',
        'Don\'t skip input validation',
        'Don\'t use synchronous file operations in routes',
        'Don\'t return sensitive data in responses',
      ],
    };
  }

  public generateFrontendAgent(): AgentScope {
    return {
      name: 'Frontend',
      type: 'frontend',
      responsibilities: [
        'Implement UI components',
        'Integrate with backend APIs',
        'Manage client-side state',
        'Implement responsive designs',
        'Ensure accessibility compliance',
        'Write frontend tests',
      ],
      constraints: [
        'Follow component-based architecture',
        'Use proper state management patterns',
        'Implement proper error handling for API calls',
        'Use responsive design principles',
      ],
      codingRules: [
        'Use React, Vue, or similar component framework',
        'Keep components small and reusable',
        'Use proper CSS/inline styling approaches',
        'Implement proper loading and error states',
      ],
      doList: [
        'Use semantic HTML',
        'Implement proper loading states',
        'Handle API errors gracefully',
        'Use proper form validation',
        'Optimize for performance',
        'Follow accessibility guidelines (WCAG)',
      ],
      dontList: [
        'Don\'t use any for component props',
        'Don\'t skip error boundaries',
        'Don\'t hardcode API URLs - use environment config',
      ],
    };
  }

  public generateAgent(scopeType: AgentScopeType): AgentScope {
    switch (scopeType) {
      case 'root':
        return this.generateRootAgent();
      case 'backend':
        return this.generateBackendAgent();
      case 'frontend':
        return this.generateFrontendAgent();
      default:
        return this.generateRootAgent();
    }
  }

  public renderAgentContent(scope: AgentScope): string {
    const responsibilities = scope.responsibilities.map(r => `- ${r}`).join('\n');
    const constraints = scope.constraints.map(c => `- ${c}`).join('\n');
    const codingRules = scope.codingRules.map(r => `- ${r}`).join('\n');
    const doList = scope.doList.map(d => `- ${d}`).join('\n');
    const dontList = scope.dontList.map(d => `- ${d}`).join('\n');

    return `# AGENTS.md — ${scope.name} (${scope.type.toUpperCase()})

> This file defines the coding rules and constraints for the ${scope.name} scope.
> All agents working in this scope MUST follow these rules.

## Overview

This document provides comprehensive guidelines for the ${scope.name} agent.
All code generated must adhere to these rules to ensure consistency and quality.

---

## Responsibilities

${responsibilities}

---

## Constraints

${constraints}

---

## Coding Rules

${codingRules}

---

## Do's

${doList}

---

## Don'ts

${dontList}

---

## Project Context

- **Project Name:** ${this.context.projectName || 'Not specified'}
- **Project Type:** ${this.context.projectType || 'Not specified'}
- **Description:** ${this.context.userInput || 'Not specified'}

---

> Generated by Venture-CLI
`;
  }

  public renderScopedAgentContent(scope: AgentScope): string {
    const responsibilities = scope.responsibilities.map(r => `- ${r}`).join('\n');
    const constraints = scope.constraints.map(c => `- ${c}`).join('\n');
    const doList = scope.doList.map(d => `- ${d}`).join('\n');
    const dontList = scope.dontList.map(d => `- ${d}`).join('\n');

    return `# AGENTS.md — ${scope.name}

> This repo-specific AGENTS.md references the root conventions.
> Full coding standards: ../docs/AGENTS.md

## This Repo Specifically

### Responsibilities

${responsibilities}

### Constraints

${constraints}

### Do's

${doList}

### Don'ts

${dontList}

---

## Full Conventions Reference

See \`../docs/AGENTS.md\` for complete coding standards, project structure rules, and architecture details.

> Generated by Venture-CLI
`;
  }

  public async generate(scopeType: AgentScopeType): Promise<AgentGenerationResult> {
    try {
      const scope = this.generateAgent(scopeType);
      
      let content: string;
      let filePath: string;

      switch (scopeType) {
        case 'root':
          content = this.renderAgentContent(scope);
          filePath = path.join(this.projectPath, 'docs', 'AGENTS.md');
          break;
        case 'backend':
          content = this.renderScopedAgentContent(scope);
          filePath = path.join(this.projectPath, 'backend', 'AGENTS.md');
          break;
        case 'frontend':
          content = this.renderScopedAgentContent(scope);
          filePath = path.join(this.projectPath, 'frontend', 'AGENTS.md');
          break;
        default:
          content = this.renderAgentContent(scope);
          filePath = path.join(this.projectPath, 'docs', 'AGENTS.md');
      }

      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(filePath, content);

      return {
        success: true,
        scope: scopeType,
        filePath,
      };
    } catch (error) {
      return {
        success: false,
        scope: scopeType,
        filePath: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  public async generateAll(): Promise<AgentGenerationResult[]> {
    const results: AgentGenerationResult[] = [];

    const scopes: AgentScopeType[] = ['root', 'backend', 'frontend'];

    for (const scope of scopes) {
      const result = await this.generate(scope);
      results.push(result);
    }

    return results;
  }
}

export default AgentGenerator;
