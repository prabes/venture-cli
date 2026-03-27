import { Context, ArtifactType, AgentScope } from '../../types';

export interface TemplateContext extends Context {
  generatedAt: string;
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

This document defines the coding rules and constraints for the ${scope.name} scope.

## Responsibilities

${scope.responsibilities.map(r => `- ${r}`).join('\n')}

## Constraints

${scope.constraints.map(c => `- ${c}`).join('\n')}

## Coding Rules

${scope.codingRules.map(r => `- ${r}`).join('\n')}

## Do's

${scope.doList.map(d => `- ${d}`).join('\n')}

## Don'ts

${scope.dontList.map(d => `- ${d}`).join('\n')}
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

  constructor(context: Context) {
    this.context = {
      ...context,
      generatedAt: new Date().toISOString(),
    };
  }

  public render(template: string): string {
    let result = template;

    result = result.replace(/\{\{projectName\}\}/g, this.context.projectName || 'Untitled Project');
    result = result.replace(/\{\{projectType\}\}/g, this.context.projectType || 'Unknown');
    result = result.replace(/\{\{generatedAt\}\}/g, this.context.generatedAt);
    result = result.replace(/\{\{version\}\}/g, '1.0.0');

    const placeholders = template.match(/\{\{[\w.]+\}\}/g) || [];
    placeholders.forEach((placeholder) => {
      const key = placeholder.replace(/\{|\}/g, '');
      result = result.replace(placeholder, `[${key}]`);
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
