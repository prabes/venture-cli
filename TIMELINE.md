# Venture-CLI — Project Timeline

# Source of truth. Edit this file to update status.

# Status values: not-started | in-progress | done | blocked

# Dependency format: BLOCKS: [epic-id] or NEEDS: [epic-id]

# Last Updated: March 28, 2026 (ALL EPICS COMPLETE)

---

## PHASE 0 — FOUNDATION

## "Lock the floor before building walls"

## These must all be DONE before any Phase 1 epic starts.

---

EPIC: E0.1
TITLE: Context Schema & Types
REPO: venture-cli
STATUS: done
NEEDS: none
BLOCKS: E0.2, E0.3, E0.4, E0.5, E0.6, E1, E2, E3, E4, E5, E6
SESSIONS: 1
DESCRIPTION: Define all TypeScript interfaces for context, session, artifacts. Once locked, no drift.

TASK: E0.1-T1
TITLE: Define Context interface — user input, existing docs, previous outputs
REPO: venture-cli
STATUS: done
NEEDS: none

TASK: E0.1-T2
TITLE: Define Session interface — mode, context completeness, generated artifacts
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1

TASK: E0.1-T3
TITLE: Define Artifact interface — type, content, metadata
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1

TASK: E0.1-T4
TITLE: Define BrainstormOutput interface — understanding, gaps, suggestions, nextQuestions
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1

TASK: E0.1-T5
TITLE: Define RepoStructure interface — detected type, folder structure
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1

TASK: E0.1-T6
TITLE: Define all enums — Mode, ArtifactType, ProductType
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1

TASK: E0.1-T7
TITLE: Barrel export from src/types/index.ts
REPO: venture-cli
STATUS: done
NEEDS: E0.1-T1, E0.1-T2, E0.1-T3, E0.1-T4, E0.1-T5, E0.1-T6

---

EPIC: E0.2
TITLE: CLI Skeleton
REPO: venture-cli
STATUS: done
NEEDS: E0.1
BLOCKS: E1, E2
SESSIONS: 1
DESCRIPTION: CLI entry point, command parser, base structure. No business logic yet.

TASK: E0.2-T1
TITLE: CLI entry point — src/index.ts with commander/yargs
REPO: venture-cli
STATUS: done
NEEDS: E0.1

TASK: E0.2-T2
TITLE: Base command structure — src/commands/base.ts
REPO: venture-cli
STATUS: done
NEEDS: E0.2-T1

TASK: E0.2-T3
TITLE: Global error handler with friendly messages
REPO: venture-cli
STATUS: done
NEEDS: E0.2-T1

TASK: E0.2-T4
TITLE: Version command — --version flag
REPO: venture-cli
STATUS: done
NEEDS: E0.2-T1

TASK: E0.2-T5
TITLE: Help system with command descriptions
REPO: venture-cli
STATUS: done
NEEDS: E0.2-T1

TASK: E0.2-T6
TITLE: Input validator base class
REPO: venture-cli
STATUS: done
NEEDS: E0.2-T2

---

EPIC: E0.3
TITLE: Context Engine
REPO: venture-cli
STATUS: done
NEEDS: E0.1, E0.2
BLOCKS: E0.4, E0.5, E0.6
SESSIONS: 2
DESCRIPTION: Context management system — reads/writes context.json and session.json. Handles all three cases.

TASK: E0.3-T1
TITLE: ContextManager class — load, save, merge context
REPO: venture-cli
STATUS: done
NEEDS: E0.1

TASK: E0.3-T2
TITLE: Session state management — current mode, completeness, artifacts
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T1

TASK: E0.3-T3
TITLE: Case handler: No context → ask + scaffold
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T2

TASK: E0.3-T4
TITLE: Case handler: Partial context → fill gaps
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T3

TASK: E0.3-T5
TITLE: Case handler: Full context → refine
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T4

TASK: E0.3-T6
TITLE: File system operations for .venture/ directory
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T1

TASK: E0.3-T7
TITLE: Context validation — ensure completeness before writing
REPO: venture-cli
STATUS: done
NEEDS: E0.3-T5

---

EPIC: E0.4
TITLE: Artifact Templates
REPO: venture-cli
STATUS: done
NEEDS: E0.1, E0.3
BLOCKS: E0.6
SESSIONS: 1
DESCRIPTION: All artifact templates that Writing Mode will use. Strict, deterministic, no placeholders.

TASK: E0.4-T1
TITLE: PRD.md template — problem, vision, goals, users, concept, features, flow
REPO: venture-cli
STATUS: done
NEEDS: E0.1

TASK: E0.4-T2
TITLE: TECH_STACK.md template — frontend, backend, databases, services
REPO: venture-cli
STATUS: done
NEEDS: E0.4-T1

TASK: E0.4-T3
TITLE: DATA_MODEL.md template — entities, relationships, indexes
REPO: venture-cli
STATUS: done
NEEDS: E0.4-T1

TASK: E0.4-T4
TITLE: API_SPEC.md template — endpoints, requests, responses
REPO: venture-cli
STATUS: done
NEEDS: E0.4-T1

TASK: E0.4-T5
TITLE: AGENTS.md template — coding rules, structure constraints, do/don't
REPO: venture-cli
STATUS: done
NEEDS: E0.4-T1

TASK: E0.4-T6
TITLE: TIMELINE.md template — phases, epics, tasks, dependencies
REPO: venture-cli
STATUS: done
NEEDS: E0.4-T1

---

EPIC: E0.5
TITLE: Brainstorm Engine
REPO: venture-cli
STATUS: done
NEEDS: E0.1, E0.3
BLOCKS: E1
SESSIONS: 2
DESCRIPTION: Core thinking engine — structured questioning, gap detection, iterative refinement.

TASK: E0.5-T1
TITLE: BrainstormEngine class — orchestrates the brainstorm flow
REPO: venture-cli
STATUS: done
NEEDS: E0.3

TASK: E0.5-T2
TITLE: Structured question generator — based on context gaps
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T1

TASK: E0.5-T3
TITLE: Model prompt builder — sends context to OpenCode tool
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T1

TASK: E0.5-T4
TITLE: BrainstormOutput parser — extracts understanding, gaps, suggestions
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T3

TASK: E0.5-T5
TITLE: Completeness evaluator — calculates completeness score
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T4

TASK: E0.5-T6
TITLE: Follow-up question generator — produces next questions
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T4

TASK: E0.5-T7
TITLE: Loop handler — iterate until user confirms or max iterations
REPO: venture-cli
STATUS: done
NEEDS: E0.5-T5

---

EPIC: E0.6
TITLE: Writing Engine
REPO: venture-cli
STATUS: done
NEEDS: E0.3, E0.4, E0.5
BLOCKS: E1, E3
SESSIONS: 2
DESCRIPTION: Deterministic artifact generator — takes finalized context, writes clean .md files to /docs/.

TASK: E0.6-T1
TITLE: WritingEngine class — orchestrates artifact generation
REPO: venture-cli
STATUS: done
NEEDS: E0.4

TASK: E0.6-T2
TITLE: Context-to-template mapper — fills templates with context data
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T1

TASK: E0.6-T3
TITLE: Artifact writer — writes to /docs/ directory
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T2

TASK: E0.6-T4
TITLE: File collision handler — warn before overwrite
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T3

TASK: E0.6-T5
TITLE: Generate 01-PRD.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T3

TASK: E0.6-T6
TITLE: Generate 02-DESIGN_GUIDELINES.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T7
TITLE: Generate 03-TECH_STACK.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T8
TITLE: Generate 04-DATA_MODEL.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T9
TITLE: Generate 05-API_SPEC.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T10
TITLE: Generate AGENTS.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T11
TITLE: Generate TIMELINE.md
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T5

TASK: E0.6-T12
TITLE: Validation — ensure no missing sections, no placeholders
REPO: venture-cli
STATUS: done
NEEDS: E0.6-T11

---

## =============================================

## FOUNDATION GATE — ALL E0 EPICS MUST BE DONE

## BEFORE ANY EPIC BELOW THIS LINE STARTS

## =============================================

---

## PHASE 1 — FEATURES

## "Fully vertical slices — design + impl + test per epic"

---

EPIC: E1
TITLE: Interactive Mode
REPO: venture-cli
STATUS: done
NEEDS: E0.2, E0.5, E0.6
BLOCKS: E2, E4
SESSIONS: 2
DESCRIPTION: Default user experience — launch CLI, brainstorm interactively, confirm, write.

TASK: E1-T1
TITLE: Interactive prompt system — inquirer integration
REPO: venture-cli
STATUS: done
NEEDS: E0.2

TASK: E1-T2
TITLE: Welcome flow — detect existing context vs new project
REPO: venture-cli
STATUS: done
NEEDS: E1-T1

TASK: E1-T3
TITLE: Mode switcher — user can choose Brainstorm vs Writing
REPO: venture-cli
STATUS: done
NEEDS: E1-T2

TASK: E1-T4
TITLE: Confirmation prompts — user confirms before writing
REPO: venture-cli
STATUS: done
NEEDS: E1-T3

TASK: E1-T5
TITLE: Progress indicators — show what's happening during generation
REPO: venture-cli
STATUS: done
NEEDS: E1-T4

TASK: E1-T6
TITLE: Exit handling — clean exit with session summary
REPO: venture-cli
STATUS: done
NEEDS: E1-T5

---

EPIC: E2
TITLE: Command Layer
REPO: venture-cli
STATUS: done
NEEDS: E0.2, E1
BLOCKS: E3
SESSIONS: 2
DESCRIPTION: Power user commands — deterministic, non-interactive execution.

TASK: E2-T1
TITLE: venture init — initialize new project context
REPO: venture-cli
STATUS: done
NEEDS: E0.2

TASK: E2-T2
TITLE: venture brainstorm — run brainstorm mode non-interactively
REPO: venture-cli
STATUS: done
NEEDS: E1-T1

TASK: E2-T3
TITLE: venture write — generate artifacts from context
REPO: venture-cli
STATUS: done
NEEDS: E0.6

TASK: E2-T4
TITLE: venture refine — update specific artifact
REPO: venture-cli
STATUS: done
NEEDS: E2-T3

TASK: E2-T5
TITLE: venture generate-agent — generate AGENTS.md for a scope
REPO: venture-cli
STATUS: done
NEEDS: E2-T4

TASK: E2-T6
TITLE: Command validation — required args, proper flags
REPO: venture-cli
STATUS: done
NEEDS: E2-T1

TASK: E2-T7
TITLE: Help text for each command
REPO: venture-cli
STATUS: done
NEEDS: E2-T6

---

EPIC: E3
TITLE: Repo Scaffolding
REPO: venture-cli
STATUS: done
NEEDS: E0.6, E2
BLOCKS: E4
SESSIONS: 2
DESCRIPTION: Auto-detect product type, create folder structure, generate base files.

TASK: E3-T1
TITLE: Product type detector — web app, mobile, SaaS, CLI, AI system
REPO: venture-cli
STATUS: done
NEEDS: E0.1

TASK: E3-T2
TITLE: Structure suggestion engine — based on product type
REPO: venture-cli
STATUS: done
NEEDS: E3-T1

TASK: E3-T3
TITLE: Folder creator — creates /app/, /api/, /frontend/, etc.
REPO: venture-cli
STATUS: done
NEEDS: E3-T2

TASK: E3-T4
TITLE: Base files generator — package.json, tsconfig.json, README.md
REPO: venture-cli
STATUS: done
NEEDS: E3-T3

TASK: E3-T5
TITLE: User override handler — user can accept or modify suggested structure
REPO: venture-cli
STATUS: done
NEEDS: E3-T2

TASK: E3-T6
TITLE: /docs/ directory creation with sample artifacts
REPO: venture-cli
STATUS: done
NEEDS: E3-T3

TASK: E3-T7
TITLE: /system-context/ directory for compiled context
REPO: venture-cli
STATUS: done
NEEDS: E3-T6

---

EPIC: E4
TITLE: Agent Generation
REPO: venture-cli
STATUS: done
NEEDS: E1, E3
BLOCKS: E5
SESSIONS: 2
DESCRIPTION: Generate AGENTS.md files for OpenCode agents — root, backend, frontend.

TASK: E4-T1
TITLE: Root AGENTS.md generator — system-wide coordination rules
REPO: venture-cli
STATUS: done
NEEDS: E0.4

TASK: E4-T2
TITLE: Backend AGENTS.md — API scope, data model, endpoints, business logic
REPO: venture-cli
STATUS: done
NEEDS: E4-T1

TASK: E4-T3
TITLE: Frontend AGENTS.md — UI scope, API contracts, design rules
REPO: venture-cli
STATUS: done
NEEDS: E4-T1

TASK: E4-T4
TITLE: Agent file placer — writes to correct directories
REPO: venture-cli
STATUS: done
NEEDS: E4-T2, E4-T3

TASK: E4-T5
TITLE: Coding rules extractor — pulls from existing context
REPO: venture-cli
STATUS: done
NEEDS: E4-T4

TASK: E4-T6
TITLE: Structure constraints — folder rules, naming conventions
REPO: venture-cli
STATUS: done
NEEDS: E4-T5

TASK: E4-T7
TITLE: Do/Don't rules generator — based on project patterns
REPO: venture-cli
STATUS: done
NEEDS: E4-T6

---

EPIC: E5
TITLE: Sample Artifacts
REPO: venture-cli
STATUS: done
NEEDS: E4
BLOCKS: E6
SESSIONS: 1
DESCRIPTION: Reference examples to ensure consistency.

TASK: E5-T1
TITLE: /docs/samples/PRD.sample.md — example PRD format
REPO: venture-cli
STATUS: done
NEEDS: E0.4

TASK: E5-T2
TITLE: /docs/samples/DATA_MODEL.sample.md — example data model format
REPO: venture-cli
STATUS: done
NEEDS: E5-T1

TASK: E5-T3
TITLE: /docs/samples/TECH_STACK.sample.md — example tech stack format
REPO: venture-cli
STATUS: done
NEEDS: E5-T1

TASK: E5-T4
TITLE: /docs/samples/AGENTS.sample.md — example agent rules format
REPO: venture-cli
STATUS: done
NEEDS: E5-T1

TASK: E5-T5
TITLE: Sample validator — ensure samples are complete
REPO: venture-cli
STATUS: done
NEEDS: E5-T4

---

EPIC: E6
TITLE: Feedback Loop & Polish
REPO: venture-cli
STATUS: done
NEEDS: E5
BLOCKS: none
SESSIONS: 2
DESCRIPTION: Capture learnings, improve outputs, handle edge cases.

TASK: E6-T1
TITLE: Post-generation survey — ask user about output quality
REPO: venture-cli
STATUS: done
NEEDS: E0.6

TASK: E6-T2
TITLE: Feedback storage — save to .venture/feedback.json
REPO: venture-cli
STATUS: done
NEEDS: E6-T1

TASK: E6-T3
TITLE: Improvement suggester — based on feedback patterns
REPO: venture-cli
STATUS: done
NEEDS: E6-T2

TASK: E6-T4
TITLE: Context refinement — apply improvements with user approval
REPO: venture-cli
STATUS: done
NEEDS: E6-T3

TASK: E6-T5
TITLE: Error recovery — handle malformed context gracefully
REPO: venture-cli
STATUS: done
NEEDS: E0.3

TASK: E6-T6
TITLE: Edge case handler — empty input, corrupted files
REPO: venture-cli
STATUS: done
NEEDS: E6-T5
