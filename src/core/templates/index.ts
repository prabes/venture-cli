import { Context, ArtifactType, AgentScope, PRDContext, TechStackContext, DataModelContext } from '../../types';

export interface TemplateContext extends Context {
  generatedAt: string;
  prd?: PRDContext;
  techStack?: TechStackContext;
  dataModel?: DataModelContext;
}

export const PRD_TEMPLATE = `
# {{projectName}} — Product Requirements Document

**Version:** {{version}}  
**Generated:** {{generatedAt}}  
**Project Type:** {{projectType}}

---

## 1. Problem Statement

{{problemStatement}}

## 2. Product Vision

{{productVision}}

## 3. Goals

### Primary Goals
{{primaryGoals}}

### Secondary Goals
{{secondaryGoals}}

## 4. Target Users

### Primary Users
{{primaryUsers}}

### Secondary Users
{{secondaryUsers}}

## 5. Core Concept

{{coreConcept}}

## 6. Key Features

{{keyFeatures}}

## 7. User Flow

{{userFlow}}

## 8. Functional Requirements

### MVP Features
{{mvpFeatures}}

### Post-MVP Features
{{postMvpFeatures}}

## 9. Non-Goals

{{nonGoals}}

## 10. Success Metrics

{{successMetrics}}

## 11. Constraints & Assumptions

{{constraints}}

## 12. Design Principles

{{designPrinciples}}
`;

export const TECH_STACK_TEMPLATE = `
# {{projectName}} — Technology Stack

**Version:** {{version}}  
**Generated:** {{generatedAt}}

---

## Overview

{{overview}}

## Frontend

### Framework
{{frontendFramework}}

### Key Libraries
{{frontendLibraries}}

### State Management
{{frontendState}}

## Backend

### Runtime
{{backendRuntime}}

### Framework
{{backendFramework}}

### API Style
{{apiStyle}}

## Database

### Primary Database
{{primaryDatabase}}

### Caching
{{caching}}

## Infrastructure

### Hosting
{{hosting}}

### CI/CD
{{cicd}}

## Services

{{services}}
`;

export const DATA_MODEL_TEMPLATE = `
# {{projectName}} — Data Model

**Version:** {{version}}  
**Generated:** {{generatedAt}}

---

## Entities

{{entities}}

## Relationships

{{relationships}}

## Indexes

{{indexes}}

## Enums

{{enums}}

## API Contracts

{{apiContracts}}
`;

export const API_SPEC_TEMPLATE = `
# {{projectName}} — API Specification

**Version:** {{version}}  
**Generated:** {{generatedAt}}

---

## Base URL

{{baseUrl}}

## Authentication

{{authentication}}

## Endpoints

{{endpoints}}

## Request/Response Formats

{{formats}}

## Error Handling

{{errors}}

## Rate Limiting

{{rateLimiting}}
`;

export const AGENTS_TEMPLATE = (scope: AgentScope) => `
# AGENTS.md — ${scope.name} (${scope.type})

## Overview

${scope.description || `This document defines the coding rules and constraints for the ${scope.name} scope.`}

## Core Philosophy

${scope.philosophy || '- Think like a product strategist.\n- Output like a compiler.'}

## System Architecture

### Core Modules
${scope.architecture || 'Define the core modules and their responsibilities.'}

## Execution Flow

${scope.executionFlow || 'Define how the system executes workflows.'}

## Responsibilities

${scope.responsibilities.map(r => `- ${r}`).join('\n')}

## Constraints

${scope.constraints.map(c => `- ${c}`).join('\n')}

## Coding Rules

${scope.codingRules.map(r => `- ${r}`).join('\n')}

## File System Rules

- All generated artifacts go to: \`/docs\`
- Context stored in: \`/.venture\`
- Never write outside project root
- Never overwrite without confirmation

## State Management

- Maintain session state in \`/.venture/session.json\`
- Track: current mode, context completeness, generated artifacts, user decisions

## Safety & Constraints

NEVER:
- Generate incomplete PRDs
- Skip context validation
- Mix brainstorming with writing
- Assume missing business logic

ALWAYS:
- Ask when unclear
- Validate before writing
- Structure outputs cleanly

## Do's

${scope.doList.map(d => `- ${d}`).join('\n')}

## Don'ts

${scope.dontList.map(d => `- ${d}`).join('\n')}

## Success Criteria

The system is successful if:
- User can go from idea → full repo + docs
- Minimal back-and-forth required
- Outputs are directly usable by coding agents

## Golden Rule

Think like a product strategist.
Output like a compiler.
`;

export const TIMELINE_TEMPLATE = `
# {{projectName}} — Project Timeline

# Source of truth. Edit this file to update status.

# Status values: not-started | in-progress | done | blocked

# Dependency format: BLOCKS: [epic-id] or NEEDS: [epic-id]

# Last Updated: {{generatedAt}}

---

## PHASE 0 — FOUNDATION

## "Lock the floor before building walls"

## These must all be DONE before any Phase 1 epic starts.

---

{{phase0Content}}

## PHASE 1 — FEATURES

## "Fully vertical slices — design + impl + test per epic"

---

{{phase1Content}}
`;

export const DESIGN_GUIDELINES_TEMPLATE = `
# {{projectName}} — Design Guidelines

**Version:** {{version}}  
**Generated:** {{generatedAt}}

---

## Visual Design

### Color Palette
{{colors}}

### Typography
{{typography}}

### Spacing
{{spacing}}

### Components
{{components}}

## Layout Principles

{{layout}}

## Interaction Patterns

{{interactions}}

## Accessibility

{{accessibility}}
`;

export class TemplateEngine {
  private context: TemplateContext;
  private prdFields: Record<string, string>;
  private techStackFields: Record<string, string>;

  constructor(context: Context) {
    this.context = {
      ...context,
      generatedAt: new Date().toISOString(),
      prd: context.prd || {},
      techStack: context.techStack || {},
      dataModel: context.dataModel || {},
    };

    this.prdFields = this.flattenPRDFields(context.prd || {});
    this.techStackFields = this.flattenTechStackFields(context.techStack || {});
  }

  private flattenPRDFields(prd: PRDContext): Record<string, string> {
    const fields: Record<string, string> = {};
    
    if (prd.problemStatement) fields.problemStatement = prd.problemStatement;
    if (prd.productVision) fields.productVision = prd.productVision;
    if (prd.primaryGoals) fields.primaryGoals = prd.primaryGoals.join('\n- ');
    if (prd.secondaryGoals) fields.secondaryGoals = prd.secondaryGoals.join('\n- ');
    if (prd.primaryUsers) fields.primaryUsers = prd.primaryUsers;
    if (prd.secondaryUsers) fields.secondaryUsers = prd.secondaryUsers;
    if (prd.coreConcept) fields.coreConcept = prd.coreConcept;
    if (prd.keyFeatures) fields.keyFeatures = prd.keyFeatures.map(f => `- ${f}`).join('\n');
    if (prd.userFlow) fields.userFlow = prd.userFlow;
    if (prd.mvpFeatures) fields.mvpFeatures = prd.mvpFeatures.map(f => `- ${f}`).join('\n');
    if (prd.postMvpFeatures) fields.postMvpFeatures = prd.postMvpFeatures.map(f => `- ${f}`).join('\n');
    if (prd.nonGoals) fields.nonGoals = prd.nonGoals.map(n => `- ${n}`).join('\n');
    if (prd.successMetrics) fields.successMetrics = prd.successMetrics.map(s => `- ${s}`).join('\n');
    if (prd.constraints) fields.constraints = prd.constraints;
    if (prd.designPrinciples) fields.designPrinciples = prd.designPrinciples.map(d => `- ${d}`).join('\n');
    
    return fields;
  }

  private flattenTechStackFields(techStack: TechStackContext): Record<string, string> {
    const fields: Record<string, string> = {};
    
    if (techStack.frontendFramework) fields.frontendFramework = techStack.frontendFramework;
    if (techStack.frontendLibraries) fields.frontendLibraries = techStack.frontendLibraries;
    if (techStack.frontendState) fields.frontendState = techStack.frontendState;
    if (techStack.backendRuntime) fields.backendRuntime = techStack.backendRuntime;
    if (techStack.backendFramework) fields.backendFramework = techStack.backendFramework;
    if (techStack.apiStyle) fields.apiStyle = techStack.apiStyle;
    if (techStack.primaryDatabase) fields.primaryDatabase = techStack.primaryDatabase;
    if (techStack.caching) fields.caching = techStack.caching;
    if (techStack.hosting) fields.hosting = techStack.hosting;
    if (techStack.cicd) fields.cicd = techStack.cicd;
    
    return fields;
  }

  private getValueForPlaceholder(key: string): string {
    if (key === 'projectName') return this.context.projectName || 'Untitled Project';
    if (key === 'projectType') return this.context.projectType || 'Unknown';
    if (key === 'generatedAt') return this.context.generatedAt;
    if (key === 'version') return '1.0.0';
    
    if (this.prdFields[key]) return this.prdFields[key];
    if (this.techStackFields[key]) return this.techStackFields[key];
    
    return `[${key}]`;
  }

  public render(template: string): string {
    let result = template;

    result = result.replace(/\{\{projectName\}\}/g, this.getValueForPlaceholder('projectName'));
    result = result.replace(/\{\{projectType\}\}/g, this.getValueForPlaceholder('projectType'));
    result = result.replace(/\{\{generatedAt\}\}/g, this.getValueForPlaceholder('generatedAt'));
    result = result.replace(/\{\{version\}\}/g, this.getValueForPlaceholder('version'));

    const placeholders = template.match(/\{\{[\w.]+\}\}/g) || [];
    placeholders.forEach((placeholder) => {
      const key = placeholder.replace(/\{|\}/g, '');
      const value = this.getValueForPlaceholder(key);
      result = result.replace(placeholder, value || `[${key}]`);
    });

    return result;
  }

  public renderPRD(): string {
    return this.render(PRD_TEMPLATE);
  }

  public renderTechStack(): string {
    return this.render(TECH_STACK_TEMPLATE);
  }

  public renderDataModel(): string {
    return this.render(DATA_MODEL_TEMPLATE);
  }

  public renderApiSpec(): string {
    return this.render(API_SPEC_TEMPLATE);
  }

  public renderTimeline(): string {
    return this.render(TIMELINE_TEMPLATE);
  }

  public renderDesignGuidelines(): string {
    return this.render(DESIGN_GUIDELINES_TEMPLATE);
  }

  public renderAgents(scope: AgentScope): string {
    return AGENTS_TEMPLATE(scope);
  }
}

export default TemplateEngine;
