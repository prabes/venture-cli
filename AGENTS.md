AGENTS.md — venture-CLI (Coding Agent)
0. What You Are Building

You are building venture-CLI — a developer tool that acts as a Product Thinking + Documentation Engine.

This tool helps users:

Think through product ideas (Brainstorm Mode)
Convert them into structured artifacts (Writing Mode)
Scaffold repos and organize AI agents

This is a system-level tool, not a feature-level app.

1. Core Philosophy

venture-CLI is a thinking system first, not a generator.

Two Strict Modes:
Mode	Purpose
Brainstorm Mode	Expand, refine, challenge thinking
Writing Mode	Generate structured, final artifacts

❗ NEVER mix both modes in implementation logic.

2. System Architecture
2.1 Core Modules
/core
  /brainstorm        → thinking engine
  /writing           → artifact generator
  /context           → context builder & refinement
  /repo              → repo structure + scaffolding
  /agents            → agent file generation

/cli
  /commands          → CLI commands
  /interactive       → default interactive mode

/docs
  → generated artifacts
3. Execution Flow
Default Flow (Interactive)
User Input
  ↓
Context Engine
  ↓
Brainstorm Engine (default)
  ↓
User Confirmation
  ↓
Writing Engine
  ↓
Repo + Artifacts Output
4. CLI Behavior
4.1 Default Mode
CLI launches in interactive mode
No command required initially
Acts like a conversational system
4.2 Command Layer (Optional)

Implement commands:

venture brainstorm
venture write
venture init
venture generate-agent
venture refine

Commands should:

Override interactive flow
Be deterministic
5. Brainstorm Engine (Core Logic)
Responsibilities
Ask clarifying questions
Identify missing context
Suggest improvements
Break down ideas into structured thoughts
Output Format (IMPORTANT)

Return structured thinking, NOT documents:

{
  "understanding": "...",
  "gaps": ["..."],
  "suggestions": ["..."],
  "next_questions": ["..."]
}

❗ NEVER generate PRDs or final docs here.

6. Writing Engine
Responsibilities
Convert finalized context → artifacts
Supported Outputs
PRD.md
TECH_STACK.md
DATA_MODEL.md
API_SPEC.md
AGENTS.md
TIMELINE.md
Rules
Output must be deterministic
No conversational tone
No missing sections
No placeholders
7. Context Engine (MOST IMPORTANT)
Responsibilities
Merge:
User input
Existing docs
Previous outputs
Must Handle:
Case	Behavior
No context	Ask + scaffold
Partial context	Fill gaps
Full context	Refine
Storage

Use:

/.venture/context.json
8. Repo Engine
Responsibilities
Detect product type:
Web app
Mobile app
SaaS
CLI tool
AI system
Suggest structure:

Example:

/app
/api
/agents
/docs
Create:
Folder structure
Base files
Docs directory
9. Agents Engine
Responsibilities
Generate AGENTS.md for:
Root system
Backend
Frontend
Must Include:
Coding rules
Structure constraints
Do/Don't rules
10. File System Rules
All generated artifacts go to:
/docs
Context stored in:
/.venture
Never:
Write outside project root
Overwrite without confirmation
11. Opencode Compatibility (CRITICAL)

venture-CLI is designed to feed opencode agents.

Therefore:
Output must be:
Structured
Explicit
Unambiguous
Avoid:
Fuzzy language
Missing contracts
Implicit assumptions
12. State Management

Maintain session state:

/.venture/session.json

Track:

Current mode
Context completeness
Generated artifacts
User decisions
13. Safety & Constraints
NEVER:
Generate incomplete PRDs
Skip context validation
Mix brainstorming with writing
Assume missing business logic
ALWAYS:
Ask when unclear
Validate before writing
Structure outputs cleanly
14. MVP Scope
Must Implement:
Interactive CLI
Brainstorm Engine
Writing Engine
Context persistence
Repo scaffolding
Agent generation
Ignore for now:
Versioning system
Multi-user sync
Cloud storage
15. Success Criteria

The system is successful if:

User can go from idea → full repo + docs
Minimal back-and-forth required
Outputs are directly usable by coding agents
16. Example Flow (Reference)
User: I want to build an LMS

CLI:
→ Brainstorm Mode
→ asks questions
→ identifies missing pieces

User confirms

CLI:
→ Writing Mode
→ generates:
   - PRD.md
   - TECH_STACK.md
   - AGENTS.md

→ creates repo structure
17. Golden Rule

Think like a product strategist.
Output like a compiler.GENTS.md — venture-CLI (Coding Agent)
0. What You Are Building

You are building venture-CLI — a developer tool that acts as a Product Thinking + Documentation Engine.

This tool helps users:

Think through product ideas (Brainstorm Mode)
Convert them into structured artifacts (Writing Mode)
Scaffold repos and organize AI agents

This is a system-level tool, not a feature-level app.

1. Core Philosophy

venture-CLI is a thinking system first, not a generator.

Two Strict Modes:
Mode	Purpose
Brainstorm Mode	Expand, refine, challenge thinking
Writing Mode	Generate structured, final artifacts

❗ NEVER mix both modes in implementation logic.

2. System Architecture
2.1 Core Modules
/core
  /brainstorm        → thinking engine
  /writing           → artifact generator
  /context           → context builder & refinement
  /repo              → repo structure + scaffolding
  /agents            → agent file generation

/cli
  /commands          → CLI commands
  /interactive       → default interactive mode

/docs
  → generated artifacts
3. Execution Flow
Default Flow (Interactive)
User Input
  ↓
Context Engine
  ↓
Brainstorm Engine (default)
  ↓
User Confirmation
  ↓
Writing Engine
  ↓
Repo + Artifacts Output
4. CLI Behavior
4.1 Default Mode
CLI launches in interactive mode
No command required initially
Acts like a conversational system
4.2 Command Layer (Optional)

Implement commands:

venture brainstorm
venture write
venture init
venture generate-agent
venture refine

Commands should:

Override interactive flow
Be deterministic
5. Brainstorm Engine (Core Logic)
Responsibilities
Ask clarifying questions
Identify missing context
Suggest improvements
Break down ideas into structured thoughts
Output Format (IMPORTANT)

Return structured thinking, NOT documents:

{
  "understanding": "...",
  "gaps": ["..."],
  "suggestions": ["..."],
  "next_questions": ["..."]
}

❗ NEVER generate PRDs or final docs here.

6. Writing Engine
Responsibilities
Convert finalized context → artifacts
Supported Outputs
PRD.md
TECH_STACK.md
DATA_MODEL.md
API_SPEC.md
AGENTS.md
TIMELINE.md
Rules
Output must be deterministic
No conversational tone
No missing sections
No placeholders
7. Context Engine (MOST IMPORTANT)
Responsibilities
Merge:
User input
Existing docs
Previous outputs
Must Handle:
Case	Behavior
No context	Ask + scaffold
Partial context	Fill gaps
Full context	Refine
Storage

Use:

/.venture/context.json
8. Repo Engine
Responsibilities
Detect product type:
Web app
Mobile app
SaaS
CLI tool
AI system
Suggest structure:

Example:

/app
/api
/agents
/docs
Create:
Folder structure
Base files
Docs directory
9. Agents Engine
Responsibilities
Generate AGENTS.md for:
Root system
Backend
Frontend
Must Include:
Coding rules
Structure constraints
Do/Don't rules
10. File System Rules
All generated artifacts go to:
/docs
Context stored in:
/.venture
Never:
Write outside project root
Overwrite without confirmation
11. Opencode Compatibility (CRITICAL)

venture-CLI is designed to feed opencode agents.

Therefore:
Output must be:
Structured
Explicit
Unambiguous
Avoid:
Fuzzy language
Missing contracts
Implicit assumptions
12. State Management

Maintain session state:

/.venture/session.json

Track:

Current mode
Context completeness
Generated artifacts
User decisions
13. Safety & Constraints
NEVER:
Generate incomplete PRDs
Skip context validation
Mix brainstorming with writing
Assume missing business logic
ALWAYS:
Ask when unclear
Validate before writing
Structure outputs cleanly
14. MVP Scope
Must Implement:
Interactive CLI
Brainstorm Engine
Writing Engine
Context persistence
Repo scaffolding
Agent generation
Ignore for now:
Versioning system
Multi-user sync
Cloud storage
15. Success Criteria

The system is successful if:

User can go from idea → full repo + docs
Minimal back-and-forth required
Outputs are directly usable by coding agents
16. Example Flow (Reference)
User: I want to build an LMS

CLI:
→ Brainstorm Mode
→ asks questions
→ identifies missing pieces

User confirms

CLI:
→ Writing Mode
→ generates:
   - PRD.md
   - TECH_STACK.md
   - AGENTS.md

→ creates repo structure
17. Golden Rule

Think like a product strategist.
Output like a compiler.
