---
title: "Will Software Factories Create Developers Who Can No Longer Code?"
description: "One prompt, one Pull Request delivered with 23 passing tests and screenshots, without writing a single line. Behind the promise of AI Software Factories lie three traps: skill atrophy, black-box debt, and runaway token costs."
pubDate: 2026-12-03
lang: "en"
category: "ai"
tags: ["software-factory", "ai-agents", "code-quality", "technical-debt", "engineering-culture"]
draft: false
featured: true
popular: true
translationSlug: "usines-de-logiciel-piege-boite-noire"
---

> "A factory nobody understands is not a productivity gain. It is debt waiting to happen."

The latest pitch in software engineering fits in a single sentence: stop coding by hand, and stop even prompting your AI assistant line by line. Build a **Software Factory** and let orchestrated AI agents ship the application for you.

On paper, the demo is impressive. One prompt, and a few minutes later a Pull Request lands on GitHub with **23 passing tests**, zero lint errors, a green build, and desktop and mobile screenshots ready for review.

That is precisely where the trap lies.

## What Actually Changes with a Software Factory

In a traditional software workflow, delivery is linear and human-driven:

1. The client describes their requirements to a Product Owner.
2. The Product Owner turns those requirements into formal tickets.
3. The designer creates Figma mockups while the developer writes the code and tests.
4. CI/CD (GitHub Actions, Jenkins) compiles, runs the test suite, and deploys to production.

Even with AI coding assistants (Claude, Codex, GPT), each role stayed in the driver's seat of their own tools. A **Software Factory** moves the human *outside* the production line. Anyone—Product Owner, designer, or developer—describes what they need through a single command (such as `/factory`), and specialized agents take over inside a dedicated folder (`.claude/agents/`):

- **The Architect**: breaks down the request into smaller tasks and drafts the execution plan.
- **The Builder**: writes the code, implements tests, and trims unnecessary fluff.
- **The Reviewer / Auditor**: enforces guardrails (such as banning emojis in code and READMEs), simulates edge states (offline mode, invalid input, 1280 px desktop and mobile viewports), and captures screenshots.
- **Delivery**: creates a dedicated feature branch (`feat/factory-...`), pushes via the GitHub CLI (`gh`), and opens a Pull Request ready to merge.

On a React weather app (built with Shadcn UI and Lucide), a single instruction can generate the entire application, and a second prompt can add a light/dark theme toggle verified by **23 passing tests** and before/after screenshots attached straight to the PR. The human only clicks *Merge pull request*.

## The Flip Side: Three Structural Traps

Shipping a clean PR without touching the keyboard creates the illusion of infinite velocity. In practice, three major risks emerge as soon as the system runs on autopilot.

### 1. Skill Atrophy and Blind Trust

A developer who encodes all their engineering habits into a *Builder* agent quickly stops opening the generated files. **99% of the time, nobody reads the code anymore**, as long as the screenshots look right and all 23 tests pass.

The damage is not immediate—it compounds. By stepping away from writing, debugging, and testing assumptions against real code, developers lose their technical instincts. Trust in the model becomes automatic, right up until a subtle bug slips past tests that the AI wrote for itself.

### 2. The Black Box and Deferred Technical Debt

A Software Factory is never static. Team standards evolve, dependencies age, projects migrate across stacks (for example from React to Django), and new business rules pile up.

If nobody regularly inspects both the generated codebase and the agent definitions behind it, the factory turns into a **black box**. When production breaks or a new constraint clashes with the architecture, nobody on the team understands the internals well enough to open the hood and fix it quickly. Day-one speed turns into month-six paralysis.

### 3. Runaway Token Costs

To deliver a clean result "on the first try," a multi-agent factory chains planning, code generation, testing, automated review, fixes, and screenshot capture. Every validation loop burns substantial context and tokens.

Running that machinery for a minimalist app or a simple prototype is like building an industrial assembly line to put together a stool: the token bill and factory maintenance cost far outweigh the value delivered.

## Keeping Control Without Giving Up Automation

The goal is not to reject Software Factories, but to refuse the role of passive spectator. A software factory is an engineering multiplier—not a substitute for understanding the system.

Four practical rules keep velocity high without accumulating hidden debt:

- **Right-size the factory to the problem**: reserve multi-agent pipelines for repetitive workflows or structured codebases; for an MVP or a small tool, a direct workflow costs ten times less in tokens.
- **Audit agent configs like production code**: version, review, and update prompts and guardrails (`.claude/agents/`) whenever the architecture evolves.
- **Sample critical diffs**: even with green tests, always review changes touching authentication, data access, billing, and API contracts.
- **Track true cost per feature**: measure token spend alongside human scoping and debugging time, not just the number of opened Pull Requests.

## Going Against the Grain: Why I Built *a software factory*

It is precisely to solve this paradox—capturing the speed of software factories without falling into the black-box trap—that I built [**a software factory**](https://a-software-factory.vercel.app) (*Awesome Software Factory*).

Its philosophy goes directly against the "one-prompt magic" approach where nobody understands what runs in production:

- **Architecture stays human and explicit**: every technical decision is deliberate, documented, and justified, instead of letting an agent pile up dependencies blindly.
- **Zero black box in delivery**: a real-time client dashboard (`/dashboard` backed by Convex) exposes actual progress—projects, milestones, and deliverables—rather than an opaque queue of auto-generated Pull Requests.
- **Agents as multipliers, not crutches**: autonomous AI workflows accelerate execution, testing, and automation, while every critical layer remains read, understood, and owned.

The real divide ahead will not be between those who use AI and those who code by hand. It will be between engineers who **understand and steer their systems** and those who blindly click *Merge* on a black box.

---

### Sources

- Faiz Dev (Faiz Adenle) — LinkedIn post and video walkthrough on *Software Factories* and the risk of skill atrophy (*software-factory-faiz-dev*).
