# Venture-CLI — Epic Planning & Work Breakdown

**For:** Developer mental model + agent session planning  
**Approach:** Foundation-locked, MVP-first, vertical slices  
**Last Updated:** March 2026

---

## The Core Mental Model

Before epics, internalize this single principle:

> **You cannot build vertically until the foundation is horizontal.**

This sounds like it contradicts your preferred working style — it doesn't. It means there are exactly **two phases** in this project, and they are not equal in size:

```
Phase 0 — Foundation (build once, never revisit)
  ~25% of total sessions, ~80% of total consequence
  Mistakes here compound into every feature you build after

Phase 1 — Features (fully vertical slices)
  ~75% of total sessions, the work you want to be doing
  Each slice is independent once the foundation holds
```

Your three fears — wrong context structure, missing artifacts, poor agent outputs — are all **Phase 0 problems that manifest in Phase 1**. The goal of this document is to make Phase 0 so thorough and so locked that Phase 1 never touches it again.

---

## The Dependency Map

Read this before looking at any epic. It tells you why the order is what it is.

```
                    ┌─────────────────────┐
                    │  Context Schema     │  ← Everything depends on this
                    │  (locked in E0.1)   │    Change this later = pain
                    └──────────┬──────────┘
                               │
              ┌───────────────┼───────────────┐
              │               │               │
    ┌─────────▼──────┐  ┌──────▼──────┐  ┌─────▼──────────┐
    │  CLI Skeleton │  │  Context   │  │  Artifact     │
    │  (E0.2)       │  │  Engine    │  │  Templates    │
    │                │  │  (E0.3)    │  │  (E0.4)       │
    └─────────┬──────┘  └─────┬──────┘  └───────┬────────┘
              │               │                 │
              └───────────────┼─────────────────┘
                              │
                   ┌──────────▼──────────┐
                   │  Brainstorm Engine │  ← Core value prop
                   │  (E0.5)            │    thinking + questioning
                   └──────────┬──────────┘
                              │
                   ┌──────────▼──────────┐
                   │  Writing Engine    │  ← Artifact generation
                   │  (E0.6)            │    deterministic output
                   └──────────┬──────────┘
                              │
              ┌───────────────┼─────────────────┐
              │               │                 │
    ┌─────────▼──────┐ ┌──────▼──────┐ ┌───────▼───────┐
    │  Interactive   │ │  Commands   │ │  Repo         │
    │  Mode (E1)     │ │  (E2)       │ │  Scaffolding  │
    │                │ │              │ │  (E3)         │
    └────────────────┘ └──────────────┘ └───────────────┘
              │               │                 │
              └───────────────┼─────────────────┘
                              │
                   ┌──────────▼──────────┐
                   │  Agent Generation  │  ← AGENTS.md for agents
                   │  (E4)              │
                   └─────────────────────┘
```

**The rule:** Never start an epic until everything above it in the map is done and committed. Not "mostly done" — done.

---

## Phase 0 — Foundation Epics

### "Build the floor before you build the walls"

---

### E0.1 — Context Schema & Types

**Repo:** `venture-cli`  
**Estimated sessions:** 1  
**Locks in:** The shape of all context data that flows through the system

**What you're doing:** Defining the TypeScript interfaces for context, session, and artifacts. This is your contract — once locked, nothing drifts.

**Stories:**

- Define `Context` interface — user input, existing docs, previous outputs
- Define `Session` interface — mode, context completeness, generated artifacts
- Define `Artifact` interface — type, content, metadata
- Define `BrainstormOutput` interface — understanding, gaps, suggestions, nextQuestions
- Define `RepoStructure` interface — detected type, folder structure
- Define all enums: `Mode`, `ArtifactType`, `ProductType`
- Export everything from `src/types/index.ts`

**Done means:** All TypeScript interfaces are defined and exported. No `any` types. Agent can import types from a single barrel file.

**Agent note:** Do this in a single session. Paste in `MVP_PRD.md` as context. The agent should generate types that match the PRD exactly.

---

### E0.2 — CLI Skeleton

**Repo:** `venture-cli`  
**Estimated sessions:** 1  
**Locks in:** The structural pattern every command follows

**What you're doing:** Creating the CLI entry point, command parser, and base structure. No business logic yet — just scaffolding that proves the architecture works.

**Stories:**

- CLI entry point: `src/index.ts` with commander/yargs
- Base command structure: `src/commands/base.ts`
- Global error handler with friendly messages
- Version command: `--version` flag
- Help system with command descriptions
- Input validator base class

**Done means:** `venture --help` shows all available commands. Invalid commands show helpful error. The CLI launches without errors.

**Agent note:** One session is enough since there's no logic — just structure. Use commander or yargs.

---

### E0.3 — Context Engine

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Locks in:** How context is merged, stored, and retrieved

**What you're doing:** The core context management system — reads/writes `/.venture/context.json` and `/.venture/session.json`. Must handle all three cases: no context, partial context, full context.

**Stories:**

- `ContextManager` class — load, save, merge context
- Session state management — current mode, completeness, artifacts
- Case handlers:
  - No context → ask + scaffold
  - Partial context → fill gaps
  - Full context → refine
- File system operations for `/.venture/` directory
- Context validation — ensure completeness before writing

**Done means:** `/.venture/context.json` and `/.venture/session.json` are created/read/written correctly. All three cases (no/partial/full context) are handled.

**Agent note:** Two sessions — session 1 = core file operations, session 2 = case handlers and validation. Don't combine them.

---

### E0.4 — Artifact Templates

**Repo:** `venture-cli`  
**Estimated sessions:** 1  
**Locks in:** The exact format of every generated artifact

**What you're doing:** Creating all artifact templates that Writing Mode will use. These are strict, deterministic templates with no placeholders left unfilled.

**Stories:**

- `PRD.md` template — problem, vision, goals, users, concept, features, flow
- `TECH_STACK.md` template — frontend, backend, databases, services
- `DATA_MODEL.md` template — entities, relationships, indexes
- `API_SPEC.md` template — endpoints, requests, responses
- `AGENTS.md` template — coding rules, structure constraints, do/don't
- `TIMELINE.md` template — phases, epics, tasks, dependencies

**Done means:** Every template is a complete, valid markdown file. Templates have clear sections and no ambiguous language.

**Agent note:** One session. Reference the existing `MVP_PRD.md` for structure. Templates must be deterministic — no conversational tone.

---

### E0.5 — Brainstorm Engine

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Locks in:** How thinking is structured and questions are asked

**What you're doing:** The core thinking engine — structured questioning, gap detection, iterative refinement. Uses OpenCode tool for model-assisted reasoning.

**Stories:**

- `BrainstormEngine` class — orchestrates the brainstorm flow
- Structured question generator — based on context gaps
- Model prompt builder — sends context to OpenCode tool
- `BrainstormOutput` parser — extracts understanding, gaps, suggestions
- Completeness evaluator — calculates completeness score
- Follow-up question generator — produces next questions
- Loop handler — iterate until user confirms or max iterations reached

**Done means:** Brainstorm mode returns structured output (not documents). User can iterate multiple times. Completeness score is calculated.

**Agent note:** Two sessions — session 1 = core engine + model integration, session 2 = completeness evaluation + loop handling. Critical: Output must be JSON, not markdown docs.

---

### E0.6 — Writing Engine

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Locks in:** How refined context becomes production-ready artifacts

**What you're doing:** The deterministic artifact generator — takes finalized context and writes clean `.md` files to `/docs/`.

**Stories:**

- `WritingEngine` class — orchestrates artifact generation
- Context-to-template mapper — fills templates with context data
- Artifact writer — writes to `/docs/` directory
- File collision handler — warn before overwrite
- Generated artifacts:
  - `01-PRD.md`
  - `02-DESIGN_GUIDELINES.md`
  - `03-TECH_STACK.md`
  - `04-DATA_MODEL.md`
  - `05-API_SPEC.md`
  - `AGENTS.md`
  - `TIMELINE.md`
- Validation — ensure no missing sections, no placeholders

**Done means:** All artifacts are generated deterministically. No conversational tone. All sections filled. Files written to `/docs/`.

**Agent note:** Two sessions — session 1 = core engine + template mapping, session 2 = all artifact types + validation.

---

## The Foundation Gate

After E0.6 is complete, **stop**. Do this review before writing a feature:

```
□ Context schema types are complete and exported
□ CLI skeleton runs without errors
□ Context engine handles all three cases (no/partial/full)
□ All artifact templates are deterministic
□ Brainstorm mode returns structured JSON (not docs)
□ Writing mode generates all 7 artifact types
□ No TODOs or skipped items in any E0 epic
```

If any box is unchecked, fix it before starting E1. This gate exists because every feature epic assumes E0 is solid.

---

## Phase 1 — Feature Epics

### "Now build vertically — one full slice at a time"

Each epic below is a **complete vertical slice**: design, implementation, and testing of a feature. You finish one before starting the next.

---

### E1 — Interactive Mode

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**This is the default user experience. Ship this, and users can brainstorm interactively.**

**Stories:**

- Interactive prompt system — inquirer integration
- Welcome flow — detect existing context vs new project
- Mode switcher — user can choose Brainstorm vs Writing
- Confirmation prompts — user confirms before writing
- Progress indicators — show what's happening during generation
- Exit handling — clean exit with session summary

**Done means:** CLI launches in interactive mode by default. User can navigate through brainstorm → confirm → write flow. All prompts are clear and helpful.

---

### E2 — Command Layer

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**For power users who want deterministic commands.**

**Stories:**

- `venture init` — initialize new project context
- `venture brainstorm` — run brainstorm mode non-interactively
- `venture write` — generate artifacts from context
- `venture refine` — update specific artifact
- `venture generate-agent` — generate AGENTS.md for a scope
- Command validation — required args, proper flags
- Help text for each command

**Done means:** All commands work as expected. `venture --help` shows available commands. Each command has proper usage documentation.

---

### E3 — Repo Scaffolding

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Auto-detect product type and create folder structure.**

**Stories:**

- Product type detector — web app, mobile, SaaS, CLI, AI system
- Structure suggestion engine — based on product type
- Folder creator — creates `/app/`, `/api/`, `/frontend/`, etc.
- Base files generator — `package.json`, `tsconfig.json`, `README.md`
- User override handler — user can accept or modify suggested structure
- `/docs/` directory creation with sample artifacts
- `/system-context/` directory for compiled context

**Done means:** User runs init → system suggests structure → user confirms → folders created. All base files are valid.

---

### E4 — Agent Generation

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Generate AGENTS.md files for OpenCode agents.**

**Stories:**

- Root AGENTS.md generator — system-wide coordination rules
- Backend AGENTS.md — API scope, data model, endpoints, business logic
- Frontend AGENTS.md — UI scope, API contracts, design rules
- Agent file placer — writes to correct directories
- Coding rules extractor — pulls from existing context
- Structure constraints — folder rules, naming conventions
- Do/Don't rules generator — based on project patterns

**Done means:** `/docs/AGENTS.md`, `/frontend/AGENT.md`, `/backend/AGENT.md` are all generated with proper content. Agents can read these files for context.

---

### E5 — Sample Artifacts

**Repo:** `venture-cli`  
**Estimated sessions:** 1  
**Reference examples to ensure consistency.**

**Stories:**

- `/docs/samples/PRD.sample.md` — example PRD format
- `/docs/samples/DATA_MODEL.sample.md` — example data model format
- `/docs/samples/TECH_STACK.sample.md` — example tech stack format
- `/docs/samples/AGENTS.sample.md` — example agent rules format
- Sample validator — ensure samples are complete

**Done means:** All sample files exist and are valid reference documents. Users can reference these for format guidance.

---

### E6 — Feedback Loop & Polish

**Repo:** `venture-cli`  
**Estimated sessions:** 2  
**Capture learnings and improve outputs over time.**

**Stories:**

- Post-generation survey — ask user about output quality
- Feedback storage — save to `/.venture/feedback.json`
- Improvement suggester — based on feedback patterns
- Context refinement — apply improvements with user approval
- Error recovery — handle malformed context gracefully
- Edge case handler — what happens with empty input, corrupted files

**Done means:** User can provide feedback after artifact generation. System stores feedback and can suggest improvements. All edge cases are handled.

---

## Epic Summary Table

| Epic                        | Phase      | Repo        | Sessions         | Blocks           |
| --------------------------- | ---------- | ----------- | ---------------- | ---------------- |
| E0.1 Context Schema & Types | Foundation | venture-cli | 1                | Everything       |
| E0.2 CLI Skeleton           | Foundation | venture-cli | 1                | E1, E2           |
| E0.3 Context Engine         | Foundation | venture-cli | 2                | E0.4, E0.5, E0.6 |
| E0.4 Artifact Templates     | Foundation | venture-cli | 1                | E0.6             |
| E0.5 Brainstorm Engine      | Foundation | venture-cli | 2                | E1               |
| E0.6 Writing Engine         | Foundation | venture-cli | 2                | E1, E3           |
| **— FOUNDATION GATE —**     |            |             |                  |                  |
| E1 Interactive Mode         | Feature    | venture-cli | 2                | E2, E4           |
| E2 Command Layer            | Feature    | venture-cli | 2                | E3               |
| E3 Repo Scaffolding         | Feature    | venture-cli | 2                | E4               |
| E4 Agent Generation         | Feature    | venture-cli | 2                | E5               |
| E5 Sample Artifacts         | Feature    | venture-cli | 1                | E6               |
| E6 Feedback Loop + Polish   | Feature    | venture-cli | 2                | Nothing          |
| **Total**                   |            |             | **~21 sessions** |                  |

---

## How to Make This Agent-Friendly

### 1. One session = one story

Don't give the agent an epic. Give it one story. An epic is your planning unit — a story is the agent's work unit.

```
❌ "Build the Brainstorm Engine"

✅ "Build the BrainstormOutput parser. It should:
    - Parse JSON from OpenCode tool response
    - Extract: understanding, gaps, suggestions, nextQuestions
    - Validate all fields are present
    - Return typed BrainstormOutput object
    Context: @src/types/index.ts @MVP_PRD.md"
```

### 2. Create an epic ticket file per epic

Before starting each epic, create a plain markdown file inside the project:

```
venture-cli/.tasks/E0.5-brainstorm-engine.md
```

Format:

```markdown
# E0.5 — Brainstorm Engine

## Stories

- [ ] BrainstormEngine class — orchestrates flow
- [ ] Structured question generator — based on gaps
- [ ] Model prompt builder — sends to OpenCode
- [ ] BrainstormOutput parser — extracts JSON
- [ ] Completeness evaluator — calculates score
- [ ] Follow-up question generator

## Done when

- [ ] Brainstorm returns structured JSON (not docs)
- [ ] User can iterate multiple times
- [ ] Completeness score is calculated

## Notes

- Use OpenCode tool for LLM calls
- Output must be JSON, not markdown
- Max iterations: 5 to prevent infinite loops
```

This file serves two purposes. It's your checkbox as the human. And you can paste it at the start of each agent session as instant context.

### 3. The session primer template (per story)

```
Epic: E0.5 — Brainstorm Engine
Story: [story name]
Status: [what's already done in this epic]

Already built in this repo:
- [list what exists]

Task for this session:
- [one specific story]

Constraints:
- Follow AGENTS.md conventions exactly
- Types must come from src/types/
- Do not install new packages without asking first

Context files:
@AGENTS.md
@[relevant file]
```

The "do not install new packages" constraint is important. It's a primary source of session-to-session breakage.

### 4. End every session with a status update

Before closing OpenCode after a session, ask:

```
"Update .tasks/E0.5-brainstorm-engine.md to mark what we completed today
 and add any notes about decisions made or things to watch out for."
```

Next session, the first thing you paste is that updated task file. This is your session-to-session memory.

### 5. The schema freeze reminder

Add this to your `AGENTS.md` under a clearly visible section:

```markdown
## ⚠️ Schema Freeze

The Context Schema (E0.1) is LOCKED for MVP.
Before suggesting ANY type change, stop and ask the developer explicitly.
Type changes require: interface update + all dependent services.
```

Agents will casually add a field to solve a problem without understanding the cascade.
