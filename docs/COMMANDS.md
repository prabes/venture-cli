# CLI Commands Reference

Complete reference for all venture-CLI commands.

---

## Global Options

These options work with all commands:

| Flag | Description |
|------|-------------|
| `-V, --version` | Show version number |
| `-h, --help` | Show help message |
| `-v, --verbose` | Enable verbose output |
| `--no-color` | Disable colored output |

---

## Commands

### 1. Interactive Mode (Default)

```bash
venture
# or
node dist/index.js
```

Starts interactive mode with guided prompts.

**Behavior:**
- If no context exists, prompts for project details
- Shows menu: Brainstorm, Write, Status, Exit
- Guides through complete workflow

**Example Output:**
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

---

### 2. Initialize Project

```bash
venture init [options]
```

Creates a new project context.

**Options:**

| Flag | Alias | Description | Required |
|------|-------|-------------|----------|
| `--name <name>` | `-n` | Project name | Yes* |
| `--type <type>` | `-t` | Project type | Yes* |

*If not provided, prompts interactively

**Project Types:**

| Type | Flag Value | Description |
|------|------------|-------------|
| Web App | `WEB_APP` | Next.js/React with API |
| Mobile App | `MOBILE_APP` | React Native/Expo |
| SaaS | `SAAS` | Full-stack with infrastructure |
| CLI Tool | `CLI_TOOL` | Node.js CLI application |
| AI System | `AI_SYSTEM` | AI/ML application |

**Examples:**

```bash
# With all options
venture init -n "MyApp" -t "WEB_APP"

# Interactive mode
venture init
# Prompts for name and type
```

---

### 3. Brainstorm

```bash
venture brainstorm [options]
```

Run brainstorming mode non-interactively.

**Options:**

| Flag | Alias | Description | Default |
|------|-------|-------------|---------|
| `--iterations <n>` | `-i` | Number of iterations | 1 |

**Examples:**

```bash
# Single iteration
venture brainstorm

# Multiple iterations
venture brainstorm -i 3
```

**Requirements:**
- Must have existing context (`venture init` first)

---

### 4. Write (Generate Artifacts)

```bash
venture write
```

Generate all artifacts from context.

**Artifacts Generated:**

| File | Description |
|------|-------------|
| `01-PRD.md` | Product Requirements Document |
| `02-DESIGN_GUIDELINES.md` | UI/UX Guidelines |
| `03-TECH_STACK.md` | Technology Stack |
| `04-DATA_MODEL.md` | Data Model |
| `05-API_SPEC.md` | API Specification |
| `AGENTS.md` | Coding Rules |
| `TIMELINE.md` | Project Timeline |

**Output Location:** `./docs/`

**Examples:**

```bash
venture write
```

**Requirements:**
- Valid context with project name and type

---

### 5. Scaffold

```bash
venture scaffold [options]
```

Create project folder structure and base files.

**Options:**

| Flag | Alias | Description | Default |
|------|-------|-------------|---------|
| `--path <path>` | `-p` | Project path | Current directory |
| `--force` | `-f` | Overwrite existing files | false |

**Examples:**

```bash
# Current directory
venture scaffold

# Specific path
venture scaffold -p "./my-project"

# Overwrite existing
venture scaffold -p "./my-project" --force
```

**Generated Structure (WEB_APP):**

```
my-project/
├── frontend/
│   ├── src/
│   └── public/
├── backend/
│   ├── src/
│   └── tests/
├── docs/
├── scripts/
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

---

### 6. Generate Agent

```bash
venture generate-agent [options]
```

Generate AGENTS.md files for coding agents.

**Options:**

| Flag | Alias | Description | Default |
|------|-------|-------------|---------|
| `--scope <scope>` | `-s` | Agent scope | root |
| `--all` | `-a` | Generate all scopes | false |

**Scopes:**

| Scope | Output File | Description |
|-------|--------------|-------------|
| `root` | `docs/AGENTS.md` | System-wide rules |
| `backend` | `backend/AGENTS.md` | Backend-specific rules |
| `frontend` | `frontend/AGENTS.md` | Frontend-specific rules |

**Examples:**

```bash
# Generate root only
venture generate-agent

# Generate specific scope
venture generate-agent --scope backend

# Generate all
venture generate-agent --all
```

---

### 7. Generate Samples

```bash
venture samples
```

Generate sample reference files in `/docs/samples/`.

**Generated Files:**

| File | Description |
|------|-------------|
| `PRD.sample.md` | Example PRD format |
| `DATA_MODEL.sample.md` | Example data model |
| `TECH_STACK.sample.md` | Example tech stack |
| `AGENTS.sample.md` | Example agent rules |

**Examples:**

```bash
venture samples
```

---

### 8. Feedback

```bash
venture feedback
```

Display feedback summary and improvement suggestions.

**Shows:**
- Total feedback count
- Average rating
- Category breakdown
- Recent feedback
- Suggested improvements

**Examples:**

```bash
venture feedback
```

**Example Output:**
```
📊 Feedback Summary

  Total feedback: 5
  Average rating: ⭐⭐⭐⭐ 4.0

  By category:
    - artifact_quality: 3
    - usability: 2

💡 Suggested improvements:
    [medium] Multiple feedback on artifact quality
```

---

### 9. Refine

```bash
venture refine [options]
```

Update specific artifact (placeholder - not fully implemented).

**Options:**

| Flag | Alias | Description |
|------|-------|-------------|
| `--artifact <type>` | `-a` | Artifact type |

**Artifact Types:** `PRD`, `TECH_STACK`, `DATA_MODEL`, `API_SPEC`, `AGENTS`

**Examples:**

```bash
venture refine --artifact PRD
```

---

## Command Chaining

Example workflow:

```bash
# Complete workflow
venture init -n "TaskApp" -t "WEB_APP"
venture write
venture scaffold
venture generate-agent --all
venture samples

# Or use interactive mode
venture
```

---

## Exit Codes

| Code | Description |
|------|-------------|
| 0 | Success |
| 1 | Error (see error message) |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VERBOSE` | Enable verbose logging |
| `NO_COLOR` | Disable colors |

---

## Related Documents

- [Quick Start](quickstart.md) - Getting started guide
- [ARCHITECTURE.md](ARCHITECTURE.md) - System design
- [ARTIFACTS.md](ARTIFACTS.md) - Output formats
