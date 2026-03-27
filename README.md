# venture

<p align="center">
  <a href="https://www.npmjs.com/package/venture">
    <img src="https://img.shields.io/npm/v/venture.svg" alt="npm version">
  </a>
  <a href="https://www.npmjs.com/package/venture">
    <img src="https://img.shields.io/npm/dm/venture.svg" alt="npm downloads">
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
  </a>
</p>

<p align="center">
  <strong>Product Thinking + Documentation Engine</strong><br>
  Transform ideas into structured artifacts for AI coding agents
</p>

---

## Overview

venture-CLI is a developer tool that acts as a **Product Thinking + Documentation Engine**. It helps you:

- 🧠 **Think through product ideas** through structured brainstorming
- ✍️ **Convert ideas into structured artifacts** (PRD, Tech Stack, Data Model, API Spec, AGENTS.md)
- 📁 **Scaffold project repositories** with proper folder structure
- 🤖 **Generate AGENTS.md files** for OpenCode/Coding agents

---

## Quick Start

### Magic Mode (One Command)

```bash
# Install globally
npm install -g venture

# Generate entire project from idea
venture create "I want to build a task management SaaS for teams"
```

That's it! In one command, you get:
- `/docs/01-PRD.md` - Product Requirements
- `/docs/02-DESIGN_GUIDELINES.md` - Design Guidelines
- `/docs/03-TECH_STACK.md` - Tech Stack Recommendation
- `/docs/04-DATA_MODEL.md` - Data Model
- `/docs/05-API_SPEC.md` - API Specification
- `/docs/AGENTS.md` - Agent Configuration
- `/docs/TIMELINE.md` - Project Timeline
- Project folder structure

### Interactive Mode

```bash
# Clone & build
git clone https://github.com/prabes/venture-cli.git
cd venture-cli
npm install
npm run build

# Interactive brainstorming
venture

# Generate artifacts
venture write
```

---

## Installation

### From npm (Recommended)

```bash
npm install -g venture
```

### From Source

```bash
# Clone the repository
git clone https://github.com/prabes/venture-cli.git
cd venture-cli

# Install dependencies
npm install

# Build
npm run build
```

### Global CLI

```bash
# Build first
npm run build

# Link globally
npm link

# Now use anywhere
venture --help
```

### NPM Package (Coming Soon)

```bash
npm install -g venture-cli
venture --help
```

---

## CLI Commands

| Command | Description |
|---------|-------------|
| `venture` | Interactive mode (default) |
| `venture init -n <name> -t <type>` | Initialize project |
| `venture brainstorm` | Run brainstorm non-interactively |
| `venture write` | Generate all artifacts |
| `venture scaffold -p <path>` | Create project structure |
| `venture generate-agent --all` | Generate AGENTS.md files |
| `venture samples` | Generate sample references |
| `venture feedback` | View feedback summary |

### Project Types

Use with `init` and `scaffold`:

| Type | Flag | Description |
|------|------|-------------|
| Web App | `WEB_APP` | Next.js/React with API |
| Mobile App | `MOBILE_APP` | React Native/Expo |
| SaaS | `SAAS` | Full-stack with infrastructure |
| CLI Tool | `CLI_TOOL` | Node.js CLI application |
| AI System | `AI_SYSTEM` | AI/ML application |

### Examples

```bash
# Interactive mode (recommended for first time)
node dist/index.js

# Quick initialize
node dist/index.js init -n "TaskManager" -t "WEB_APP"

# Generate project structure
node dist/index.js scaffold -p "./my-project"

# Generate everything at once
node dist/index.js init -n "MyApp" -t "WEB_APP" && \
node dist/index.js write && \
node dist/index.io scaffold && \
node dist/index.js generate-agent --all

# View help
node dist/index.js --help
node dist/index.js init --help
```

---

## Generated Output

### Directory Structure

After running `venture write` and `venture scaffold`:

```
project/
├── .venture/
│   ├── context.json      # Your project context
│   └── session.json      # Current session state
├── docs/
│   ├── 01-PRD.md              # Product Requirements
│   ├── 02-DESIGN_GUIDELINES.md # UI/UX Guidelines
│   ├── 03-TECH_STACK.md        # Technology Stack
│   ├── 04-DATA_MODEL.md       # Database Schema
│   ├── 05-API_SPEC.md         # API Documentation
│   ├── AGENTS.md              # Root coding rules
│   ├── TIMELINE.md            # Project timeline
│   └── samples/
│       ├── PRD.sample.md
│       ├── DATA_MODEL.sample.md
│       ├── TECH_STACK.sample.md
│       └── AGENTS.sample.md
├── backend/               # Backend (for WEB_APP/SAAS)
│   ├── AGENTS.md         # Backend-specific rules
│   └── src/
├── frontend/              # Frontend (for WEB_APP/SAAS/MOBILE)
│   ├── AGENTS.md        # Frontend-specific rules
│   └── src/
├── system-context/        # Compiled context
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

---

## Interactive Mode

When you run `venture` without arguments:

```
🚀 Welcome to Venture-CLI

Transforming your ideas into structured artifacts...

Context detected: NO_CONTEXT

What would you like to do?
  🧠 Brainstorm - Explore and refine your idea
  ✍️  Write - Generate artifacts from context
  📋 Status - View current context
  ❌ Exit - End session
```

### Flow

1. **Welcome** → Detects existing context or starts fresh
2. **Brainstorm** → Iterative questioning, gap detection
3. **Refine** → Fill in missing context
4. **Write** → Generate all artifacts
5. **Feedback** → Rate your session

---

## Architecture

venture-CLI follows a modular architecture:

```
src/
├── index.ts              # CLI entry point
├── commands/
│   └── base.ts          # Base command class
├── types/
│   └── index.ts         # All TypeScript interfaces
└── core/
    ├── context/          # Context management
    ├── brainstorm/      # Thinking engine
    ├── writing/          # Artifact generation
    ├── templates/        # Template engine
    ├── repo/            # Project scaffolding
    ├── agents/          # AGENTS.md generation
    ├── samples/         # Sample generators
    └── feedback/        # Feedback & error handling
```

---

## Developer Documentation

For detailed developer docs, see:

**[→ Developer Docs](docs/README.md)**

Includes:
- [Architecture Deep Dive](docs/ARCHITECTURE.md)
- [CLI Commands Reference](docs/COMMANDS.md)
- [Module Reference](docs/MODULES.md)
- [How to Extend](docs/TUTORIAL.md)
- [Artifact Formats](docs/ARTIFACTS.md)

---

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VERBOSE` | `false` | Enable verbose logging |
| `NO_COLOR` | `false` | Disable colored output |

### CLI Options

| Flag | Description |
|------|-------------|
| `-V, --version` | Show version |
| `-h, --help` | Show help |
| `-v, --verbose` | Enable verbose output |
| `--no-color` | Disable colors |

---

## Extending venture-CLI

### Adding a New Command

1. Add command function in `src/index.ts`
2. Register with Commander
3. Use existing core modules

### Adding a New Template

1. Add template in `src/core/templates/index.ts`
2. Add to WritingEngine artifact list

### Adding a New Generator

1. Create module in `src/core/<module>/`
2. Export from `src/core/index.ts`
3. Wire into commands

See [Tutorial](docs/TUTORIAL.md) for detailed guides.

---

## Troubleshooting

### Common Issues

**"command not found: venture"**
```bash
npm link
# or use npx
npx venture --help
```

**"No context found"**
```bash
# Initialize first
node dist/index.js init -n "MyApp" -t "WEB_APP"
```

**"Context is invalid"**
```bash
# Run brainstorm to fix
node dist/index.js brainstorm
# or use interactive mode
node dist/index.js
```

---

## Contributing

Contributions welcome! Please read the [AGENTS.md](AGENTS.md) for coding standards.

### Development Workflow

```bash
# Dev mode (auto-reload)
npm run dev

# Build
npm run build

# Test
npm test
```

---

## License

ISC License - See [LICENSE](LICENSE) file

---

## Links

- [GitHub Repository](#)
- [NPM Package](#) (Coming Soon)
- [Developer Documentation](docs/README.md)
- [Report Issues](#)

---

<p align="center">
  <strong>Built with ❤️ for developers who ship</strong>
</p>
