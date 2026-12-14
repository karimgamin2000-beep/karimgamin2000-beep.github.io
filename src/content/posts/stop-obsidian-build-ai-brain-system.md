---
title: "Stop Using Obsidian and Build Your AI Brain System (Step-by-Step Guide)"
description: "Why app-locked note tools break down when multiple AI agents work together—and how to build a portable, Git-synced Second Brain (BrainIA / cc-workspace) using Melvynx's Kit Cerveau IA."
pubDate: 2026-12-14
lang: "en"
category: "tools"
tags: ["second-brain", "ai-agents", "kit-cerveau-ia", "obsidian", "workflow"]
draft: false
featured: true
popular: true
translationSlug: "arrete-obsidian-construis-systeme-cerveau-ia"
---

If you are still relying on Obsidian as your main knowledge hub in the agent era, you are leaving massive leverage on the table. The moment you add a second AI agent, a second machine, or a collaborator, an app-centric local vault starts getting in the way.

Think about the difference between a **neighborhood garage** and a **Formula 1 pit stop**. A neighborhood garage is organized for one mechanic who already knows where every wrench sits. A Formula 1 pit stop is engineered so an entire crew of specialists can swap four tires in two seconds—fast, repeatable, and without stepping on each other.

AI agents work the exact same way. To get Formula 1 speed, you do not need another note-taking app. You need an **AI Brain system**.

## The Two Layers of an AI Brain

Whether you call it `BrainIA`, `cc-workspace`, or `Second Cerveau`, the architecture comes down to a simple folder on your computer split into two layers:

1. **The agents doing the work**: Claude Code, Codex, Antigravity—or even two agents running in parallel on the same context.
2. **A living knowledge base**: a plain-text Git repository filled with Markdown files (`AGENTS.md`, project `About.md` files, `Roadmap.md`, daily notes) synced to the cloud.

Because it is just plain text in Git, **your brain is not trapped on one laptop or locked inside one application**. Any machine and any agent can read, update, and collaborate on the exact same source of truth atomically. Need an Obsidian-style knowledge graph? You can simply prompt an agent to generate custom visual graphs from your files on demand—without being boxed in by a fixed UI.

## Step-by-Step Guide with Melvynx's `kit-cerveau-ia`

You can bootstrap this entire system in minutes using the open-source [Kit Cerveau IA](https://github.com/Melvynx/kit-cerveau-ia) created by Melvyn (Codelynx).

### Step 1: Create Your Brain (`setup-brain`)

Create a clean folder on your machine (for example `BrainIA` or `cc-workspace`), open it in your coding agent (such as Claude Code), and run:

```text
Crée mon brain dans ce dossier avec ce skill : https://github.com/Melvynx/kit-cerveau-ia/tree/main/skills/setup-brain
```

The `setup-brain` skill interviews you with 10 targeted questions (who you are, your technical level, how agents should work with you, and your active projects). From your answers, it builds:

- **`AGENTS.md`**: the single entry point telling every agent who you are, where everything lives, and your non-negotiable rules.
- **One folder per project** with an `About.md` (status, key links, decisions and *why* they were made) and `Roadmap.md`.
- **The core skill kit** installed globally and inside your brain (`/done`, `/connect-tool`, `skill-manager`, and Matt Pocock's `/grill-me`).

*(Want only the skills without creating a brain folder? Run `npx skills add Melvynx/kit-cerveau-ia -g -a claude-code -s '*' -y`.)*

### Step 2: Connect Your Tools (`/connect-tool`)

Inside your brain, run `/connect-tool` followed by the service you want to wire up—for example `/connect-tool notion` or `/connect-tool stripe`.

The agent installs the official CLI (or writes a lightweight Python API wrapper if none exists), tests that it works, and turns it into a reusable skill across all your projects. **Security rule**: API keys stay locally on your machine—never commit secrets to GitHub.

### Step 3: Teach It Your Workflows (`skill-manager` & `/grill-me`)

Do a recurring task once with your agent (weekly review, blog publishing, newsletter prep), then ask `skill-manager`: *"turn this into a skill."* Next time, one slash command runs the whole workflow.

Before starting any large or ambiguous feature, run `/grill-me` so the agent challenges your assumptions and sharpens the plan before writing a single line of code.

### Step 4: Save State Every Session (`/done`)

At the end of a work session inside your brain, run `/done`. The agent files what changed into the right project's `About.md` (including decisions and rejected options), updates `Roadmap.md`, logs a line in today's journal, and commits your brain.

## What This Looks Like in Practice

In my own `BrainIA` folder, a single plain-text workspace coordinates my AI & robotics engineering coursework, my solo SaaS, this tech blog, and my LinkedIn/X publishing—across multiple agents reading the exact same `AGENTS.md`.

Stop adapting your workflow to a note app's UI. Build a plain-text brain that you own, sync it in Git, and let your agents operate like a pit crew.
