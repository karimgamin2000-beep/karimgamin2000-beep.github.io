---
title: "How to Build a Simple, Reliable AI Software Factory: From Vibe Coding to Agentic Development (Full Tutorial)"
description: "An end-to-end guide to building your own software factory using AGENTS.md, specialized subagents, reusable skills, deterministic hooks, and a strict PR workflow — built on a complete TypeScript app."
pubDate: 2026-12-31
lang: "en"
category: "ai"
categories: ["ai", "tools", "developpement"]
tags: ["software-factory", "ai-agents", "agents-md", "typescript", "fastify", "vitest", "architecture"]
draft: false
featured: true
popular: false
translationSlug: "construire-usine-logicielle-ia-fr"
---

Asking an AI assistant to implement a feature inside a single chat window works great for a weekend prototype. On a real application with business rules, a test suite, and delivery deadlines, that approach breaks down fast. By the tenth prompt the agent forgets your conventions, duplicates existing helpers, and declares the job done while type-checking is red.

The fix is not writing better prompts. It is changing the system: moving from improvised *vibe coding* to an **agentic software factory**.

In this full tutorial, we will build a simple, repeatable software factory aligned with strong software engineering standards. We use an **agnostic standard (`AGENTS.md`)** that works across **Google Antigravity**, **Claude Code**, and **Codex**. And instead of staying abstract, we walk through the entire pipeline on a real TypeScript application from A to Z: **`taskflow-api`**, a task-tracking REST API with due dates, strict validation, and a lightweight web UI.

---

## Part 1: Foundations Before the Factory

Before creating a single agent or automating any step, you need to understand why most AI-assisted workflows fail in production — and which layers must exist underneath.

### 1. How AI-Assisted Development Evolved

AI-assisted development has moved through four distinct stages:

1. **Line autocomplete**: the model predicts the next ten characters in your editor. You keep 100% of the context, architecture, and decisions.
2. **Browser or IDE chat**: you copy-paste code between two windows. The model writes isolated functions without seeing your full repository.
3. **Agentic *vibe coding***: you open a terminal or AI harness that reads and edits files, then ask for an entire feature in one sentence. It moves fast — until the context overflows.
4. **The software factory (structured agentic development)**: you stop micromanaging the agent in a sprawling chat. You build a **deterministic environment** around it: persistent project memory, short technical briefs, scoped subagents, automated hooks, and human review gates.

The role shift is sharp. You stop typing every brace and repeating the same instructions every session. You become **the architect of the production line**.

### 2. Why *Vibe Coding* Breaks Down

*Vibe coding* fails for four mechanical reasons, regardless of which model you use:

- **Context pollution**: after thirty turns, the context window holds failed attempts, stale files, and contradictory fixes. Model precision drops.
- **No explicit contract**: if your architecture conventions, test commands, and boundaries live nowhere in the repo, the agent guesses.
- **Self-declared success**: without deterministic verification gates (lint, typecheck, tests), an LLM is naturally confident. It says "Done!" on code that does not compile.
- **Mixed responsibilities**: asking the same session to explore the repo, write the spec, code the backend, build the UI, write tests, and validate its own work guarantees blind spots.

A software factory removes those four failure modes one by one.

### 3. The Five Layers of an AI-Assisted Workflow

A reliable software factory is not a magic black box. It rests on **five simple layers**, stacked in the exact order work flows:

```text
[ 5. Delivery     ] -> Structured PR, clean diff, focused human review
[ 4. Workflow     ] -> Orchestrator running the sequence and validation gates
[ 3. Agents       ] -> 7 specialized subagents with bounded scope and tools
[ 2. Knowledge    ] -> AGENTS.md, reusable Skills, deterministic Hooks
[ 1. Context      ] -> Targeted exploration and a 1-page technical brief
```

Each layer solves one problem:

- **Context layer**: control what the agent reads before writing a single line.
- **Knowledge layer**: write project rules once inside the repository.
- **Agent layer**: split work across specialized roles instead of one overloaded session.
- **Workflow layer**: orchestrate execution order with human-in-the-loop stops at the right checkpoints.
- **Delivery layer**: turn agent output into a readable, tested Pull Request ready to merge.

### 4. The Context Layer: Explore Before You Build

The number-one mistake is opening an agent session and immediately asking: "Add due-date filtering and status updates to tasks."

In a software factory, you strictly separate **exploration** from **execution**:

1. **Read-only exploration session**: ask the agent to inspect the repo, find 2 or 3 similar features, and note naming conventions, error handling, and test layout. No files are modified.
2. **One-page technical brief**: freeze what you learned in a short document — goal, allowed files, business rules, edge cases, and verifiable acceptance criteria.
3. **Fresh session**: start a clean session with only that brief and `AGENTS.md`. Zero polluted history.

That single habit immediately cuts regressions and token spend.

### 5. The Knowledge Layer: `AGENTS.md`, Skills, and Hooks

To avoid locking your workflow to one editor or vendor, we use the **`AGENTS.md`** standard at the repository root:

| Concept | Agnostic standard | Google Antigravity | Claude Code | Codex |
|---|---|---|---|---|
| Project memory | `AGENTS.md` | `AGENTS.md` | `CLAUDE.md` (or pointer to `AGENTS.md`) | `AGENTS.md` |
| Reusable procedures | `.agents/skills/<name>/SKILL.md` | `.agents/skills/` | `.claude/skills/` | Repo skills / prompts |
| Specialized subagents | `.agents/agents/<name>.md` | Subagents / workflows | `.claude/agents/` | Scoped roles |
| Deterministic hooks | `npm` scripts + harness hooks | Hooks / CI gates | `.claude/settings.json` | Pre-commit / CI commands |

> **Practical tip**: keep one source of truth (`AGENTS.md` and `.agents/`). If a tool expects `CLAUDE.md`, create a minimal file pointing to `AGENTS.md` or a symlink. Never duplicate rules.

The Knowledge layer uses three building blocks:

1. **`AGENTS.md` (the contract)**: short, factual, command-oriented. Exact stack, folder layout, verification commands, conventions, and hard boundaries.
2. **Skills (repeatable procedures)**: a tested workflow you want triggered consistently (such as `build-with-tests`), with YAML frontmatter (`name`, `description`) so the agent knows when to load it.
3. **Hooks (deterministic guardrails)**: a model can forget a prompt. A script that exits `0` (pass) or `1` (fail) never negotiates. It runs your linter, TypeScript compiler, and test suite.

---

## Part 2: Build the Agent Factory

With foundations in place, let us assemble the full chain: seven focused roles, an orchestrator, a clean delivery loop, and the **`taskflow-api`** walkthrough from A to Z.

### 6. The Agent Layer: Seven Agents That Do Focused Work

A single AI session with full permissions (read, write, shell, tests) eventually cuts corners. A more reliable approach splits the cycle into **seven specialized subagents**, each with tight scope and tool access:

| # | Agent | Permissions | Exact role | Expected output |
|---|---|---|---|---|
| 1 | `codebase-researcher` | Read-only | Maps architecture, existing patterns, and dependencies. | Concise report of files and conventions. |
| 2 | `story-writer` | Read + spec write | Turns a rough request into a clear story with acceptance criteria. | Ticket with testable criteria. |
| 3 | `spec-writer` | Read + spec write | Writes the 1-page technical brief (API contract, Zod schemas, edge cases). | `specs/<feature>.md`. |
| 4 | `backend-builder` | Read + write `src/` | Implements server routes, services, and validation schemas. | Minimal typed backend code. |
| 5 | `frontend-builder` | Read + write `public/` | Builds the lightweight UI consuming the API. | Lean, working UI. |
| 6 | `test-verifier` | Read + write `tests/` + test | Writes and runs unit and integration tests for each criterion. | Green Vitest suite. |
| 7 | `implementation-validator` | Read + verify commands | Runs typecheck, lint, tests, and checks diff against the brief. | `PASS` or list of blockers. |

The key invariant is simple: **`backend-builder` does not edit the tests verifying its own code**, and **`implementation-validator` cannot edit code to hide a failure**. It reports failures factually.

### 7. The Workflow Layer: The Orchestrator That Runs the Chain

The seven agents do not run at random. An orchestrator executes a clear sequence with **two mandatory human stops**:

```text
Raw request
   │
   ▼
1. codebase-researcher  (read-only)
   │
   ▼
2. story-writer + spec-writer
   │
   ▼
[ HUMAN STOP #1 ] ──► Approve the 1-page technical brief
   │
   ▼
3. backend-builder  ──► (parallel once contract is locked) ──► 4. frontend-builder
   │
   ▼
5. test-verifier (Vitest)
   │
   ▼
6. implementation-validator (typecheck + lint + test + build)
   │
   ├── Fail -> targeted return to responsible agent (max 2 loops)
   └── Pass
         │
         ▼
[ HUMAN STOP #2 ] ──► Review the diff and approve the PR
```

> **Practical ROI rule**: do not chase "100% lights-out autonomy" on day one. Two human stops take two minutes and catch 90% of architecture drift before a single bad line hits review.

Notice the loop cap (`max 2 loops`). If an agent fails twice to fix a test or type error, the factory stops and escalates. Infinite loops burn tokens without addressing root causes.

### 8. The Delivery Layer: PRs, Reviews, and the New SDLC

In a classic workflow, code review meant checking every line for typos or missing types. With agents, deterministic tools (ESLint, `tsc --noEmit`, Vitest) handle the mechanical checks.

Human review shifts to three questions:

1. **Does the solution match the approved brief** (no over-engineering, no out-of-scope file edits)?
2. **Are edge cases and security rules actually covered** by tests?
3. **Will these architecture decisions remain easy to maintain** in six months?

To keep reviews fast, every PR produced by the factory follows a standard template: link to the brief, three-line summary, proof of `npm run verify`, and explicit risks or review focus areas.

### 9. Build Your First Software Factory from A to Z

Now let us build and evolve **`taskflow-api`**, a real TypeScript task-tracking app with:

- **Backend**: Node.js + Fastify + Zod (strict input validation)
- **Frontend**: lightweight HTML/TS interface served directly by Fastify
- **Quality gates**: strict TypeScript (`tsc --noEmit`), ESLint, Vitest

#### Step 1: Repository layout

```text
taskflow-api/
├── AGENTS.md
├── package.json
├── tsconfig.json
├── eslint.config.js
├── specs/
│   └── 001-task-due-date-filter.md
├── scripts/
│   └── verify.mjs
├── .agents/
│   ├── skills/
│   │   └── build-with-tests/
│   │       └── SKILL.md
│   └── agents/
│       ├── codebase-researcher.md
│       ├── story-writer.md
│       ├── spec-writer.md
│       ├── backend-builder.md
│       ├── frontend-builder.md
│       ├── test-verifier.md
│       └── implementation-validator.md
├── src/
│   ├── server.ts
│   ├── schemas/
│   │   └── task.schema.ts
│   ├── services/
│   │   └── task.service.ts
│   └── routes/
│       └── tasks.route.ts
├── public/
│   └── index.html
└── tests/
    └── tasks.route.test.ts
```

#### Step 2: Write the `AGENTS.md` contract

Create `AGENTS.md` at the root. Keep it concise and concrete (under 60 lines):

```markdown
# AGENTS.md — taskflow-api

## Stack
- Runtime: Node.js 22+ / strict TypeScript
- API: Fastify 5 + Zod 3
- Tests: Vitest (`app.inject()` native to Fastify)
- Lint: ESLint 9 (flat config)

## Reference Commands
- Install: `npm install`
- Dev: `npm run dev`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
- Tests: `npm test`
- Full verification: `npm run verify`

## Architecture & Conventions
- Mandatory Zod input validation in `src/schemas/`.
- Pure, testable business logic in `src/services/` (no Fastify imports in services).
- Thin routes in `src/routes/`: validate, call service, return HTTP status.
- Never use `any`, `as any`, or disable ESLint rules without explicit justification.
- Every new feature starts with an approved brief in `specs/`.

## Definition of Done
- `npm run verify` exits with code `0`.
- Every acceptance criterion in the brief has at least one test in `tests/`.
- No out-of-scope files are modified.
```

#### Step 3: `package.json` and the deterministic hook

```json
{
  "name": "taskflow-api",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src tests",
    "test": "vitest run",
    "verify": "npm run typecheck && npm run lint && npm test && npm run build"
  }
}
```

And a lightweight deterministic hook (`scripts/verify.mjs`):

```js
import { execFileSync } from 'node:child_process';

const checks = [
  ['typecheck', 'npm', ['run', 'typecheck']],
  ['lint', 'npm', ['run', 'lint']],
  ['test', 'npm', ['test']],
  ['build', 'npm', ['run', 'build']],
];

for (const [name, cmd, args] of checks) {
  console.log(`\n[verify] Running: ${name}...`);
  try {
    execFileSync(cmd, args, { stdio: 'inherit', shell: false });
  } catch {
    console.error(`\n[verify] FAILED on ${name}. Fix before continuing.`);
    process.exit(1);
  }
}

console.log('\n[verify] OK — all gates are green.');
```

Notice `execFileSync` with `shell: false` and explicit argument arrays: no free-form shell interpolation even inside an automation script.

#### Step 4: Add the `build-with-tests` skill

Create `.agents/skills/build-with-tests/SKILL.md`:

```markdown
---
name: build-with-tests
description: Implements a feature from a brief in specs/ with Zod schemas, pure business logic, Vitest tests, and npm run verify validation.
---

# build-with-tests Procedure

1. Read `AGENTS.md` and `specs/<feature>.md`.
2. Inspect 2 similar existing files in `src/` and `tests/`.
3. Update the Zod schema first (`src/schemas/`).
4. Implement pure service logic (`src/services/`), then the route (`src/routes/`).
5. Add unit and integration tests (`tests/`) covering every acceptance criterion and edge case.
6. Run `npm run verify`. On failure, fix the root cause and re-run (max 2 attempts).
```

#### Step 5: Define the 7 subagents (representative examples)

Each file in `.agents/agents/` enforces a strict role:

```markdown
<!-- .agents/agents/codebase-researcher.md -->
---
name: codebase-researcher
tools: [read, search, list]
---
You are a read-only codebase researcher.
Never edit any file.
For each task, return:
1. Directly impacted existing files.
2. Observed conventions (naming, validation, HTTP codes, test layout).
3. Potential risks or hidden dependencies.
```

```markdown
<!-- .agents/agents/backend-builder.md -->
---
name: backend-builder
tools: [read, write, edit]
---
You implement server-side code in `src/` only.
Strictly follow `AGENTS.md` and the approved brief in `specs/`.
Do not edit `tests/` or `public/`.
```

```markdown
<!-- .agents/agents/implementation-validator.md -->
---
name: implementation-validator
tools: [read, run_verify]
---
You run `node scripts/verify.mjs` and compare the Git diff against `specs/`.
You do not fix anything yourself.
Return a structured verdict: `PASS` or `FAIL` with the exact gaps.
```

The other four agents (`story-writer`, `spec-writer`, `frontend-builder`, `test-verifier`) follow the same tight, single-responsibility format.

#### Step 6: The minimal `taskflow-api` baseline

```ts
// src/schemas/task.schema.ts
import { z } from 'zod';

export const TaskStatusSchema = z.enum(['todo', 'in_progress', 'done']);

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected format: YYYY-MM-DD').optional(),
});

export const ListTasksQuerySchema = z.object({
  status: TaskStatusSchema.optional(),
  dueBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected format: YYYY-MM-DD').optional(),
});

export type TaskStatus = z.infer<typeof TaskStatusSchema>;
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type ListTasksQuery = z.infer<typeof ListTasksQuerySchema>;

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate?: string;
  createdAt: string;
}
```

```ts
// src/services/task.service.ts
import { randomUUID } from 'node:crypto';
import type { CreateTaskInput, ListTasksQuery, Task, TaskStatus } from '../schemas/task.schema.js';

export class TaskService {
  private readonly tasks = new Map<string, Task>();

  create(input: CreateTaskInput): Task {
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      status: 'todo',
      ...(input.dueDate ? { dueDate: input.dueDate } : {}),
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  list(query: ListTasksQuery = {}): Task[] {
    return [...this.tasks.values()].filter((task) => {
      if (query.status && task.status !== query.status) return false;
      if (query.dueBefore) {
        if (!task.dueDate || task.dueDate > query.dueBefore) return false;
      }
      return true;
    });
  }

  updateStatus(id: string, status: TaskStatus): Task | null {
    const current = this.tasks.get(id);
    if (!current) return null;
    const updated: Task = { ...current, status };
    this.tasks.set(id, updated);
    return updated;
  }
}
```

```ts
// src/routes/tasks.route.ts
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import {
  CreateTaskSchema,
  ListTasksQuerySchema,
  TaskStatusSchema,
} from '../schemas/task.schema.js';
import type { TaskService } from '../services/task.service.js';

const PatchTaskStatusSchema = z.object({ status: TaskStatusSchema });

export function registerTaskRoutes(app: FastifyInstance, service: TaskService): void {
  app.post('/api/tasks', async (request, reply) => {
    const parsed = CreateTaskSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid payload', details: parsed.error.flatten() });
    }
    const task = service.create(parsed.data);
    return reply.code(201).send(task);
  });

  app.get('/api/tasks', async (request, reply) => {
    const parsed = ListTasksQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid query', details: parsed.error.flatten() });
    }
    return reply.send({ items: service.list(parsed.data) });
  });

  app.patch<{ Params: { id: string } }>('/api/tasks/:id/status', async (request, reply) => {
    const parsed = PatchTaskStatusSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid status', details: parsed.error.flatten() });
    }
    const updated = service.updateStatus(request.params.id, parsed.data.status);
    if (!updated) {
      return reply.code(404).send({ error: 'Task not found' });
    }
    return reply.send(updated);
  });
}
```

#### Step 7: Ship a real feature through the factory

Now let us add an **`overdue=true` filter** (returning unfinished tasks whose `dueDate` is strictly before today) and expose it in `public/index.html`.

1. **Brief from `spec-writer` (`specs/001-task-due-date-filter.md`)**:

```markdown
# Spec 001 — Overdue Tasks Filter (`overdue`)

## Goal
Support `GET /api/tasks?overdue=true` returning only tasks where:
- `status !== 'done'`
- `dueDate` is defined and strictly `< today` (`YYYY-MM-DD`, UTC).

## Rules & Edge Cases
- `overdue=false` or omitted: no overdue filtering.
- Invalid `overdue` values (e.g. `overdue=maybe`) return HTTP `400`.
- Tasks without a `dueDate` are never overdue.
- `done` tasks with a past `dueDate` are not overdue.

## Allowed Files
- `src/schemas/task.schema.ts`
- `src/services/task.service.ts`
- `public/index.html`
- `tests/tasks.route.test.ts`

## Acceptance Criteria
1. `GET /api/tasks?overdue=true` returns only unfinished overdue tasks.
2. `GET /api/tasks?overdue=maybe` returns HTTP `400`.
3. The "Overdue only" checkbox in `public/index.html` triggers the filtered request.
```

**[HUMAN STOP #1]**: you read this spec in 30 seconds. It is clear, bounded, and testable. You approve it.

2. **Diff produced by `backend-builder`**:

```diff
--- a/src/schemas/task.schema.ts
+++ b/src/schemas/task.schema.ts
 export const ListTasksQuerySchema = z.object({
   status: TaskStatusSchema.optional(),
   dueBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected format: YYYY-MM-DD').optional(),
+  overdue: z.enum(['true', 'false']).optional(),
 });
```

```diff
--- a/src/services/task.service.ts
+++ b/src/services/task.service.ts
-  list(query: ListTasksQuery = {}): Task[] {
+  list(query: ListTasksQuery = {}, today = new Date().toISOString().slice(0, 10)): Task[] {
     return [...this.tasks.values()].filter((task) => {
       if (query.status && task.status !== query.status) return false;
       if (query.dueBefore) {
         if (!task.dueDate || task.dueDate > query.dueBefore) return false;
       }
+      if (query.overdue === 'true') {
+        if (task.status === 'done' || !task.dueDate || task.dueDate >= today) return false;
+      }
       return true;
     });
   }
```

Injecting the optional `today` parameter keeps the method **pure and deterministic** for tests without mocking the system clock.

3. **Tests written by `test-verifier` (`tests/tasks.route.test.ts`)**:

```ts
import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { registerTaskRoutes } from '../src/routes/tasks.route.js';
import { TaskService } from '../src/services/task.service.js';

describe('GET /api/tasks?overdue=true', () => {
  it('returns only non-done tasks with a past dueDate', async () => {
    const app = Fastify();
    const service = new TaskService();
    registerTaskRoutes(app, service);

    const late = service.create({ title: 'Fix CI', dueDate: '2026-01-01' });
    const doneLate = service.create({ title: 'Old task', dueDate: '2026-01-01' });
    service.updateStatus(doneLate.id, 'done');
    service.create({ title: 'No due date' });

    const res = await app.inject({ method: 'GET', url: '/api/tasks?overdue=true' });
    expect(res.statusCode).toBe(200);
    expect(res.json().items.map((t: { id: string }) => t.id)).toEqual([late.id]);
  });

  it('rejects invalid overdue query values with 400', async () => {
    const app = Fastify();
    registerTaskRoutes(app, new TaskService());

    const res = await app.inject({ method: 'GET', url: '/api/tasks?overdue=maybe' });
    expect(res.statusCode).toBe(400);
  });
});
```

4. **Deterministic validation by `implementation-validator`**:

```text
$ node scripts/verify.mjs

[verify] Running: typecheck...
[verify] Running: lint...
[verify] Running: test...
 ✓ tests/tasks.route.test.ts (2 tests)
[verify] Running: build...

[verify] OK — all gates are green.
```

5. **Pull Request template ready for `[HUMAN STOP #2]`**:

```markdown
## Summary
- Add `overdue=true|false` filter on `GET /api/tasks`.
- Inject `today` into `TaskService.list()` to keep logic pure and testable.
- Wire the "Overdue only" checkbox in `public/index.html`.

## Spec Reference
- `specs/001-task-due-date-filter.md`

## Verification Evidence
- `node scripts/verify.mjs` -> exit code `0` (typecheck, lint, 2/2 Vitest tests, build).

## Scope & Risks
- Modified files: exactly the 4 files listed in the spec.
- Risk: timezone handling (UTC `YYYY-MM-DD` comparison). Documented in spec.
```

You review a tiny diff, confirm the edge cases are tested, and merge. No surprises.

---

## Part 3: Wrap Up

A good software factory does not end at the first shipped feature — it stays intentionally small so you understand every moving part.

### 10. What I Did Not Cover (and Where to Go Next)

To keep this first version shippable in one afternoon, several advanced pieces were left out on purpose:

- **Parallel execution in isolated Git worktrees**: essential once multiple features run simultaneously without stepping on each other.
- **Full CI and continuous deployment**: wire the exact same `npm run verify` command into GitHub Actions so the server enforces the same gates as your agents.
- **Observability and cost control**: track tokens per feature, retry loops per agent, and first-pass PR merge rate.
- **Hardened security**: tighter filesystem permissions, automated secret scanning, and prompt-injection guardrails whenever agents read external sources.
- **Persistent database and authentication**: once your app leaves prototype stage, add versioned migrations and database contract tests to the same `verify` gate.

Add these pieces **only when real pain shows up**. An over-engineered factory slows you down just as much as unguarded *vibe coding*.

### 11. Closing Thoughts

This guide starts from a simple idea: **use AI to automate structured work, not chaotic work.**

Define the system before automating anything. Write `AGENTS.md`. Capture the skills you repeat every week. Create focused agents for narrow roles. Wire the orchestrator. Add deterministic guardrails. And keep humans where judgment matters — not where typing boilerplate happens.

A software factory is not a giant autonomous machine that builds your product overnight. It is a small set of versioned files in your repository that turn one developer and an AI into a coordinated team. **Agents are the resource. The factory is how you put them to work.**

#### The New Way of Working

Once a single engineer can ship a complete vertical slice, the dynamic of the entire team shifts.

Software delivery has long operated like a relay race. A product lead writes the story, a tech lead turns it into a spec, a backend engineer builds the API, a frontend engineer builds the UI, and a specialist handles a critical integration. Between every handoff, work sits idle.

```text
[ Old setup: sequential handoffs ]

Product ──► Lead (spec) ──► Backend ──► Frontend ──► Security / QA
             (waiting)     (waiting)   (waiting)       (waiting)
```

The factory eliminates most of that waiting because expertise is no longer locked inside one person's calendar. It is shared as code and agents:

- A frontend developer who has never wired a payment webhook can ship the feature when the payments specialist maintains a `payments-integration` agent.
- A backend developer who rarely touches the design system can build a clean UI through a `dashboard-component-builder` agent.
- Agents like `regression-suite-writer` (QA), `ci-pipeline-updater` (DevOps), and `auth-checker` (security) become available to every engineer on every PR.

```text
[ New setup: shared agent library ]

Engineer A ──┐
Engineer B ──┼──► Shared agent library (spec, backend, frontend, QA, security) ──► Shipped PR
Engineer C ──┘         ▲
                       │ (continuous improvement)
                 Specialists (architecture, payments, design, DevOps)
```

Specialists do not disappear — they gain far more leverage. That shift shows up in three concrete ways:

1. **Shorter lead times**: a feature that used to wait on three calendars is shipped by one engineer. The PR opens the same day instead of a week later.
2. **Higher-leverage specialists**: instead of spending half their week unblocking individual integrations, specialists improve the agent itself. Every fix compounds across every future feature.
3. **Faster onboarding**: hiring a tenth engineer no longer adds another coordination hop. They arrive on day one backed by the collective expertise of the other nine.

The teams that figure this out first will not be the ones with the largest headcount or the biggest AI budget. They will be the ones whose agent libraries reflect their shared engineering taste — kept tight, updated continuously, and pruned ruthlessly.

Start small: add `AGENTS.md` and `npm run verify` to an active repo this week. Ship one feature through both human stops. Then iterate.

---

### A Brief Note

This process will evolve as the tools evolve, and every team has its own way of working. The version presented here is the simplest one that has proven itself under real production deadlines. It is not a final answer, but a starting point you can adapt to your team, your tools, and your preferences.

If you build a version of this setup within your team, I would love to hear about your experience: what worked and what did not. The best way to improve a process is to learn from mistakes others have already made. Good luck building your factory!

### Sources

- [How to Build a Software Factory with Claude Code — freeCodeCamp](https://www.freecodecamp.org/news/how-to-build-software-factory-with-claude-code/)
