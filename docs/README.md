# venture-CLI Developer Documentation

Welcome to the venture-CLI developer documentation. This section provides comprehensive guides for understanding, extending, and contributing to venture-CLI.

---

## What is venture-CLI?

venture-CLI is a **Product Thinking + Documentation Engine** that helps developers:

1. **Think through ideas** using structured brainstorming
2. **Generate artifacts** (PRD, Tech Stack, Data Model, API Spec, AGENTS.md)
3. **Scaffold projects** with proper folder structures
4. **Organize AI agents** with AGENTS.md files

---

## Documentation Structure

### Getting Started

| Document | Description |
|----------|-------------|
| [Installation](installation.md) | Setup and installation guide |
| [Quick Start](quickstart.md) | 5-minute quick start guide |

### Architecture

| Document | Description |
|----------|-------------|
| [System Architecture](ARCHITECTURE.md) | High-level system design and module relationships |
| [Module Reference](MODULES.md) | Detailed documentation for each core module |

### CLI Reference

| Document | Description |
|----------|-------------|
| [CLI Commands](COMMANDS.md) | Complete command reference with examples |

### Generated Output

| Document | Description |
|----------|-------------|
| [Artifacts](ARTIFACTS.md) | Output file formats and schemas |

### Tutorials

| Document | Description |
|----------|-------------|
| [How to Extend](TUTORIAL.md) | General extension guide |
| [Adding Commands](tutorial-commands.md) | How to add new CLI commands |
| [Adding Templates](tutorial-templates.md) | How to add new templates |

---

## Quick Links

- [Main README](../README.md) - Project overview
- [AGENTS.md](../AGENTS.md) - Coding conventions
- [EPIC-PLAN.md](../EPIC-PLAN.md) - Development planning
- [TIMELINE.md](../TIMELINE.md) - Task tracking

---

## Prerequisites

Before diving into the documentation, you should have:

- Node.js 18+ installed
- TypeScript knowledge
- Familiarity with CLI tools
- Understanding of Markdown

---

## Getting Help

### Common Issues

See the [Troubleshooting section in README](../README.md#troubleshooting) for common issues and solutions.

### Contributing

See [AGENTS.md](../AGENTS.md) for coding standards and contribution guidelines.

---

## Architecture Overview

```
venture-CLI
├── src/
│   ├── index.ts              # CLI Entry Point
│   ├── commands/            # Command definitions
│   ├── types/                # TypeScript interfaces
│   └── core/
│       ├── context/          # Context management
│       ├── brainstorm/       # Brainstorm engine
│       ├── writing/          # Artifact generation
│       ├── templates/        # Template engine
│       ├── repo/             # Project scaffolding
│       ├── agents/           # AGENTS.md generation
│       ├── samples/          # Sample generators
│       └── feedback/         # Feedback & error handling
```

---

## Next Steps

1. **New to venture-CLI?** Start with [Quick Start](quickstart.md)
2. **Want to understand the code?** Read [Architecture](ARCHITECTURE.md)
3. **Need to add a feature?** See [Tutorials](TUTORIAL.md)
4. **CLI command reference?** Check [Commands](COMMANDS.md)

---

*This documentation is generated from the venture-CLI source code.*
