# Quickstart Guide

Get started with venture-CLI in 5 minutes.

## Interactive Mode (Recommended)

Start the CLI without any command to enter interactive mode:

```bash
venture
```

The CLI will:
1. Ask about your product idea
2. Enter Brainstorm Mode to refine your concept
3. Generate artifacts once you're ready

## Command Mode

### Initialize a new project

```bash
venture init
```

This creates the `.venture/` directory with context storage.

### Brainstorm Mode

```bash
venture brainstorm "I want to build an LMS"
```

The brainstorm engine will ask questions to refine your idea.

### Writing Mode

Generate artifacts from existing context:

```bash
venture write
```

Or generate specific artifacts:

```bash
venture write --type prd
venture write --type tech-stack
venture write --type data-model
```

### Scaffold Project

Create a project structure:

```bash
venture scaffold --type web-app
```

Supported types: `web-app`, `mobile-app`, `saas`, `cli-tool`, `ai-system`

### Generate Agent Config

Create AGENTS.md files:

```bash
venture generate-agent
```

### View Samples

Generate sample reference files:

```bash
venture samples
```

## Typical Workflow

### Step 1: Start brainstorming

```bash
$ venture
? Describe your product idea: I want to build a task management app
```

### Step 2: Answer questions

The Brainstorm Engine will ask clarifying questions. Answer them to improve context completeness.

### Step 3: Generate artifacts

Once completeness score is high enough, confirm to generate artifacts:

```
? Ready to generate artifacts? (y/N): y
```

### Step 4: Scaffold project

```bash
venture scaffold --type saas
```

## Output Files

After generation, you'll find:

```
/docs
├── PRD.md
├── TECH_STACK.md
├── DATA_MODEL.md
├── API_SPEC.md
├── AGENTS.md
└── TIMELINE.md
```

## Next Steps

- Read [Commands Reference](COMMANDS.md) for all available commands
- See [Architecture](ARCHITECTURE.md) for system design
- Check [Modules](MODULES.md) for API details
