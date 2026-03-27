01-PRD.md — Agentic Project Orchestrator CLI (Final)

1. 🧩 Problem Statement

Coding agents like OpenCode + Minimax produce high-quality output only when given clear, structured, and relevant context.

However, in real workflows:

Projects start with unstructured ideas or incomplete docs
There is no standardized system to convert ideas → artifacts
Developers pass messy or excessive context to agents

This results in:

inconsistent code output
multiple iteration cycles
poor scalability across projects 2. 🎯 Product Vision

Build an interactive CLI-based system that:

Transforms raw ideas or existing documentation into structured, standardized, and agent-ready artifacts — and prepares optimized context for coding agents.

3. 🎯 Goals
   Primary Goals
   Standardize project setup across all projects
   Improve coding agent output quality via better context
   Enable a reliable idea → execution pipeline
   Reduce inconsistency in agent-driven development
   Secondary Goals
   Reduce developer thinking overhead
   Enable reuse of structured artifacts
   Maintain consistency across FE/BE systems
4. 👥 Target Users
   Primary Users
   Developers using OpenCode / Minimax
   Indie hackers
   Technical founders
   Secondary Users
   Product engineers
   Small dev teams using agent workflows
5. 🧠 Core Concept

The system operates in two strictly separated modes:

🟦 Brainstorm Mode
Interactive (default)
Explores ideas
Detects gaps in thinking
Asks structured follow-up questions
Uses model (via OpenCode) to assist reasoning

👉 Output: refined internal context (not yet written)

🟩 Writing Mode
Deterministic
Converts refined context → structured artifacts
Enforces strict formats
Writes clean .md files

👉 Output: production-ready docs for agents

6. ⚙️ Key Features
   6.1 Interactive Project Initialization
   proj init

Flow:

Ask if user already has documentation
Support:
Import existing docs
Start from scratch
6.2 Documentation Handling
If Docs Exist:
Parse and normalize
Map into system structure:
01-PRD.md
02-DESIGN_GUIDELINES.md
etc.
Run gap detection
If Docs Do Not Exist:
Enter Brainstorm Mode
Generate from guided interaction
6.3 Brainstorm Mode Engine
Structured questioning
Model-assisted reasoning via OpenCode
Iterative refinement
Completeness evaluation

Output includes:

completeness score
missing areas
follow-up prompts
6.4 Repo Structure Intelligence (Auto Decision)

System analyzes project and suggests structure:

Examples:

frontend/ + API/ (web app)
app/ (monolith - Next.js)
mobile/ + backend/

User can:

accept
override
6.5 Writing Mode (Artifact Generation)

Generates:

/docs/
01-PRD.md
02-DESIGN_GUIDELINES.md
03-TECH_STACK.md
04-DATA_MODEL.md
AGENTS.md
EPIC-PLAN.md
6.6 Sample Artifacts (NEW)
/docs/samples/
PRD.sample.md
DATA_MODEL.sample.md
TECH_STACK.sample.md

Purpose:

reference format
ensure consistency
guide agent outputs
6.7 Repo & Folder Auto-Creation

Based on selected structure:

Example:
/frontend/
AGENT.md

/API/
AGENT.md

/system-context/
compiled-context.md

OR

/app/
AGENT.md
6.8 Agent Context Generation

Creates scoped agent files:

/frontend/AGENT.md
UI scope
API contracts (relevant only)
design rules
/API/AGENT.md
data model
endpoints
business logic
/docs/AGENTS.md
system-wide coordination rules
6.9 Context Compiler

Generates:

/system-context/compiled-context.md
token-efficient
distilled
cross-referenced
6.10 Command Layer (Optional)

For power users:

proj brainstorm <artifact>
proj write <artifact>
proj build prepare
proj sync agents
6.11 Feedback Loop (Optional)
Capture learnings after code generation
Suggest doc improvements
Apply only with user approval 7. 🔄 User Flow
First-Time Flow
Run proj init
Choose:
existing docs OR new idea
Enter Brainstorm Mode
Refine context via interaction
System evaluates completeness
Repo structure suggested
Writing Mode generates artifacts
Context compiled
Agent files placed
User runs OpenCode manually
Iteration Flow
Update specific artifact
Run Brainstorm Mode for that artifact
Writing Mode updates docs
Recompile context 8. 🧱 Functional Requirements
MVP
Interactive CLI
Brainstorm Mode
Writing Mode
Docs import + normalization
PRD generation
Data Model generation
Tech Stack generation
Gap detection
Repo structure suggestion
Auto folder + repo setup
Agent context generation
Context compilation
Sample docs generation
Post-MVP
Partial updates (non-destructive)
Cross-artifact dependency awareness
Smart next-step suggestions
Advanced feedback loop 9. 🚫 Non-Goals
Not a coding agent
Not replacing OpenCode
Not handling deployments or infra
Not managing runtime execution 10. 📊 Success Metrics
Improved agent output quality
Reduced iteration cycles
Faster project initialization
Consistent structure across projects
Reusability of artifacts 11. ⚠️ Constraints & Assumptions
User already uses OpenCode + Minimax
Model access is only via OpenCode
CLI runs locally
No agent configuration management 12. 🔑 Design Principles
Strict separation: Brainstorm vs Writing
Structured > flexible
Opinionated defaults
Context quality > quantity
Deterministic outputs for agents 13. 🚀 Future Vision

Expand beyond technical artifacts:

Business strategy
Marketing systems
Growth workflows

Evolve into:

A complete operating system for building products using AI agents
