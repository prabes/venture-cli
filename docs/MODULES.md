# Module Reference

This document provides detailed reference for each core module in venture-CLI.

## Core Modules Overview

```
src/core/
├── context/          # Context detection and management
├── brainstorm/       # Iterative thinking engine
├── writing/          # Artifact generation
├── templates/        # Template engine
├── repo/             # Project scaffolding
├── agents/           # Agent file generation
├── samples/          # Sample reference files
└── feedback/         # Feedback collection & error handling
```

## Context Module

**Path**: `src/core/context/`

### ContextManager

Manages context lifecycle including loading, saving, and merging.

```typescript
class ContextManager {
  loadContext(): Promise<Context | null>
  saveContext(context: Context): Promise<void>
  mergeContext(existing: Context, newInput: string): Context
  detectCase(context: Context): ContextCase
}
```

### CaseHandlers

Handles three context states:

| Case | Behavior |
|------|----------|
| `NO_CONTEXT` | Ask questions + scaffold |
| `PARTIAL_CONTEXT` | Fill gaps |
| `FULL_CONTEXT` | Refine existing |

## Brainstorm Module

**Path**: `src/core/brainstorm/`

### BrainstormEngine

Iterative questioning engine for product thinking.

```typescript
class BrainstormEngine {
  startSession(input: string): Promise<BrainstormOutput>
  askNextQuestion(context: Context): Promise<string>
  evaluateCompleteness(context: Context): number
  generateSuggestions(gaps: string[]): string[]
}
```

**Output Structure**:
```typescript
interface BrainstormOutput {
  understanding: string;
  gaps: string[];
  suggestions: string[];
  nextQuestions: string[];
  completenessScore: number;  // 0-100
}
```

## Writing Module

**Path**: `src/core/writing/`

### WritingEngine

Converts finalized context into structured artifacts.

```typescript
class WritingEngine {
  generateArtifact(type: ArtifactType, context: Context): Promise<Artifact>
  generateAll(context: Context): Promise<Artifact[]>
  validateArtifact(artifact: Artifact): ValidationResult
}
```

**Supported Artifact Types**:
- `PRD` - Product Requirements Document
- `TECH_STACK` - Technology Stack Selection
- `DATA_MODEL` - Data Model Specification
- `API_SPEC` - API Specification
- `AGENTS` - Agent Configuration
- `TIMELINE` - Project Timeline
- `DESIGN_GUIDELINES` - Design Guidelines

## Templates Module

**Path**: `src/core/templates/`

### TemplateEngine

Manages template loading and rendering.

```typescript
class TemplateEngine {
  loadTemplate(type: ArtifactType): Promise<string>
  render(template: string, data: Context): string
  registerTemplate(type: ArtifactType, template: string): void
}
```

## Repo Module

**Path**: `src/core/repo/`

### RepoScaffolder

Creates project structure based on product type.

```typescript
class RepoScaffolder {
  detectProductType(context: Context): ProductType
  generateStructure(type: ProductType): RepoStructure
  createStructure(structure: RepoStructure): Promise<void>
}
```

**Supported Product Types**:
- `WEB_APP`
- `MOBILE_APP`
- `SAAS`
- `CLI_TOOL`
- `AI_SYSTEM`

## Agents Module

**Path**: `src/core/agents/`

### AgentGenerator

Generates AGENTS.md files for different scopes.

```typescript
class AgentGenerator {
  generateRoot(): Promise<Artifact>
  generateScoped(scope: AgentScope): Promise<Artifact>
  validateScope(scope: AgentScope): ValidationResult
}
```

**Scope Types**:
- `root` - Full project configuration
- `backend` - Backend-specific rules
- `frontend` - Frontend-specific rules

## Samples Module

**Path**: `src/core/samples/`

### SampleGenerator

Creates sample reference files for documentation.

```typescript
class SampleGenerator {
  generateSample(type: ArtifactType): Promise<Artifact>
  listAvailableSamples(): ArtifactType[]
}
```

## Feedback Module

**Path**: `src/core/feedback/`

### FeedbackEngine

Collects and processes user feedback.

```typescript
class FeedbackEngine {
  collectFeedback(): Promise<Feedback>
  submitFeedback(feedback: Feedback): Promise<void>
}
```

### ErrorHandler

Manages error recovery and user feedback.

```typescript
class ErrorHandler {
  handleError(error: Error): void
  recoverFromError(error: Error): Promise<void>
  logError(error: Error): void
}
```

## Types Reference

All types are exported from `src/types/index.ts`:

```typescript
// Enums
Mode, ArtifactType, ProductType, ContextCase

// Interfaces
Context, Session, Artifact, BrainstormOutput
RepoStructure, ApiResponse, ValidationResult
UserPreferences, AgentScope
```

## Extension Points

### Adding New Artifact Types

1. Add to `ArtifactType` enum in `src/types/index.ts`
2. Create template in `src/core/templates/`
3. Implement generation logic in `WritingEngine`
4. Add validation in `WritingEngine.validateArtifact()`

### Adding New Product Types

1. Add to `ProductType` enum in `src/types/index.ts`
2. Implement structure detection in `RepoScaffolder.detectProductType()`
3. Define folder structure in `RepoScaffolder.generateStructure()`

### Adding New Commands

1. Create command file in `src/commands/`
2. Register in `src/index.ts` using Commander
3. Add to `COMMANDS.md` documentation
