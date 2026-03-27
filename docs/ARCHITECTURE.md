# Architecture

This document provides a comprehensive overview of venture-CLI's system architecture.

---

## System Overview

venture-CLI follows a **modular, pipeline-based architecture**:

```
User Input
    ↓
Context Engine (detects state)
    ↓
Brainstorm Engine (refines thinking)
    ↓
Writing Engine (generates artifacts)
    ↓
Output (files, prompts, feedback)
```

---

## Core Principles

1. **Separation of Modes** - Brainstorm and Writing are strictly separated
2. **State-Driven** - Context detection drives flow
3. **Agent-Compatible** - All outputs are structured for AI consumption
4. **File-Based** - No database, just JSON files

---

## Directory Structure

```
src/
├── index.ts              # CLI entry point
├── commands/
│   └── base.ts         # Base command class
├── types/
│   └── index.ts        # All TypeScript interfaces
└── core/
    ├── context/        # Context management
    ├── brainstorm/     # Brainstorm engine
    ├── writing/       # Artifact generation
    ├── templates/      # Template engine
    ├── repo/          # Project scaffolding
    ├── agents/         # AGENTS.md generation
    ├── samples/        # Sample generators
    └── feedback/      # Feedback & errors
```

---

## Module Relationships

```
┌─────────────────────────────────────────────────────────────┐
│                      CLI Entry (index.ts)                 │
└─────────────────────────────────────────────────────────────┘
                              │
         ┌────────────────────┼────────────────────┐
         │                    │                    │
         ▼                    ▼                    ▼
┌─────────────────┐  ┌──────────────┐  ┌─────────────────┐
│  ContextManager │  │ Brainstorm   │  │    Writing     │
│  - load/save    │  │   Engine     │  │    Engine      │
│  - detect case  │  │ - questions  │  │ - templates    │
│  - validation   │  │ - iterations │  │ - file writer  │
└────────┬────────┘  └──────┬───────┘  └────────┬────────┘
         │                  │                    │
         └──────────────────┼────────────────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │  Output Generators  │
                 │  - RepoScaffolder   │
                 │  - AgentGenerator   │
                 │  - SampleGenerator  │
                 └─────────────────────┘
```

---

## Data Flow

### Interactive Mode

```typescript
// 1. User runs venture (no args)
runInteractive()

// 2. Initialize context
contextManager.initialize()
contextCase = contextManager.detectContextCase()

// 3. Handle case (no/partial/full)
caseHandlers.handle(contextCase, context)

// 4. Show menu
inquirer.prompt([...])

// 5a. Brainstorm
brainstormEngine.run()
  → ask questions
  → update context
  → calculate completeness

// 5b. Write
writingEngine.run()
  → map context to templates
  → write files to /docs/

// 6. Feedback
feedbackEngine.collectFeedback()
```

### Command Mode

```typescript
// venture init -n "MyApp" -t "WEB_APP"
cmdInit()
  → create context
  → save to .venture/context.json

// venture write
cmdWrite()
  → load context
  → validate
  → writingEngine.run()
  → generate artifacts
```

---

## State Management

### Context States

| State | File | Description |
|-------|------|-------------|
| NO_CONTEXT | - | No context exists |
| PARTIAL_CONTEXT | context.json exists | Some fields filled |
| FULL_CONTEXT | context.json + userInput | Ready for writing |

### Files

| File | Location | Purpose |
|------|----------|---------|
| context.json | `.venture/` | Project context |
| session.json | `.venture/` | Current session state |
| feedback.json | `.venture/` | User feedback |
| error.log | `.venture/` | Error logs |

---

## Key Interfaces

### Context

```typescript
interface Context {
  userInput: string;
  existingDocs: string[];
  previousOutputs: Artifact[];
  projectName?: string;
  projectType?: ProductType;
}
```

### Session

```typescript
interface Session {
  mode: Mode;
  contextCompleteness: number;
  generatedArtifacts: Artifact[];
  iterationCount: number;
  startedAt: Date;
}
```

### BrainstormOutput

```typescript
interface BrainstormOutput {
  understanding: string;
  gaps: string[];
  suggestions: string[];
  nextQuestions: string[];
  completenessScore: number;
}
```

---

## Template System

Templates use a simple placeholder system:

```typescript
// Template
"Project: {{projectName}}"

// Rendered
"Project: MyApp"
```

### Available Placeholders

| Placeholder | Source |
|-------------|--------|
| `{{projectName}}` | Context.projectName |
| `{{projectType}}` | Context.projectType |
| `{{generatedAt}}` | Current timestamp |
| `{{version}}` | Artifact version |

---

## Extension Points

### Adding a Command

1. Define function in `src/index.ts`
2. Register with Commander
3. Use existing core modules

### Adding a Template

1. Add template string in `src/core/templates/index.ts`
2. Add render method to TemplateEngine
3. Add to WritingEngine artifact list

### Adding a Generator

1. Create module in `src/core/<name>/`
2. Export from `src/core/index.ts`
3. Wire into CLI or commands

---

## Error Handling

### ErrorHandler Class

```typescript
class ErrorHandler {
  handleMalformedContext()  // Corrupted JSON recovery
  handleEmptyInput()       // Input validation
  handleMissingProjectPath() // Missing .venture/
  logError()               // Write to error.log
  gracefulShutdown()       // Clean exit
}
```

---

## Configuration

### CLI Options

```typescript
// Global options
-v, --verbose      // Verbose logging
--no-color        // Disable colors

// Per-command options
-n, --name        // Project name
-t, --type        // Project type
-p, --path        // Project path
-f, --force       // Overwrite files
```

---

## Dependencies

### Production

| Package | Purpose |
|---------|---------|
| commander | CLI framework |
| inquirer | Interactive prompts |
| ora | Spinners/progress |

### Development

| Package | Purpose |
|---------|---------|
| typescript | TypeScript compiler |
| @types/node | Node.js types |
| @types/inquirer | Inquirer types |

---

## Security

- No secrets stored in code
- Environment variables for sensitive config
- No network requests without user consent
- Files created in user-specified paths only

---

## Performance

- Lazy loading of modules
- Minimal file I/O (only when needed)
- Template rendering is synchronous
- Build step for production (no runtime compilation)

---

## Testing Strategy

- Unit tests for core modules
- Integration tests for CLI commands
- Manual testing for interactive flows

---

## Related Documents

- [Module Reference](MODULES.md) - Detailed module docs
- [CLI Commands](COMMANDS.md) - Command reference
- [TUTORIAL.md](TUTORIAL.md) - How to extend
