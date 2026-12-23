---
title: "The Token, Cost, and Reliability Wall: Why Harness Architecture Beats Model Swapping"
description: "Per-token prices keep dropping, yet agent bills are surging and production reliability stays fragile. Here is why the real engineering leverage lives in the harness: code graphs, programmatic tool calling, model routing, and pass^k evals."
pubDate: 2026-12-23
lang: "en"
category: "ai"
categories: ["ai", "tools"]
tags: ["ai-engineering", "agent-harness", "software-factory", "cost-optimization", "evals"]
draft: false
featured: true
popular: true
translationSlug: "mur-tokens-couts-fiabilite-architecture-harnais-ia"
---

Swapping AI models every Monday will not make your Software Factory cheaper or more reliable.

Late December 2026 brought another wave of model launches: Gemini Helium cuts output tokens by over 40%, Claude Sonnet 5.6 and Opus 5.6 ship at unchanged pricing, and GPT-6.3 Astra pushes long-horizon agent loops further. Yet on the ground, engineering teams running coding agents hit the exact same wall: **bills spike while production predictability stays fragile.**

This is not a model problem. It is a harness problem.

## Why Bills Explode Even as Token Prices Fall

A chatbot answers in one round-trip. An autonomous agent works in loops: it explores the repository, reads files, proposes a diff, runs tests, fails, reads the error, and tries again.

In a stateful session, **every turn resends the accumulated history**. By turn 12, you are paying again for all the file reads from turns 1 through 11.

Two recent data points quantify how fast this compounds:

- **Exploratory waste**: according to the Google Cloud team behind Spanner Code Graph (`SpannerCG`, released December 19, 2026), coding agents burn **40% to 60%** of their conversation turns and token budgets just locating relevant code through brute-force `grep`, `find`, and repeated full-file reads.
- **Unchecked Jevons paradox**: a Bain & Company survey published in late November 2026 across 150 CFOs and finance leaders at $1B+ companies found that **77%** ran into unexpected agentic AI costs. Worse, only **10%** capture nearly all agent spending in formal cost reporting, and just **17%** have automated controls to slow or stop a runaway agent.

At Aiven, internal AI usage grew **30×** alongside **5×** more merged pull requests per engineer. The result: their AI bill was doubling every two months, even as unit model prices kept falling.

> As long as you treat an agent as a black box billed per loop, every drop in per-token pricing gets absorbed by longer loops.

## Four Concrete Harness Architecture Levers

Moving past ad-hoc prompting means shifting intelligence from the prompt into the infrastructure wrapping the model. Four mechanisms make a measurable difference right now.

### 1. Replace Brute-Force Search With a Code Graph

Letting an agent grep its way through 500 files burns both tokens and latency. A cleaner alternative is exposing codebase structure as a queryable graph over MCP (Model Context Protocol).

That is the design behind **SpannerCG** (open-sourced under an MIT license by Google): the repository is indexed once, source files stay local, and the agent queries symbol definitions, call paths, and cross-repo dependencies. In internal A/B tests across multi-file repositories, structured graph queries cut token usage by **up to 50%** and tool calls by **up to 65%**.

On a smaller scale—a solo SaaS or an internal tool—the same principle applies from day one: an explicit architectural map, strict boundaries, and progressive context loading (`AGENTS.md`, targeted skills) stop the agent from re-reading half the repo on every task.

### 2. Orchestrate Tools Through Code (Programmatic Tool Calling)

The standard `model → tool call → raw output into context → model` cycle clogs the context window with noisy intermediate payloads.

With **Programmatic Tool Calling** (available in OpenAI's Responses API), the model writes a short JavaScript snippet executed inside an isolated V8 runtime—with no Node.js, no direct network access, and no persistent filesystem. That snippet calls multiple tools concurrently, loops, filters large JSON payloads, and returns only the distilled result to the model.

Fewer round-trips, cleaner context, and lower cost per completed task. It is basic software engineering applied to tool orchestration: never pay frontier-model reasoning rates to filter data that a ten-line loop handles deterministically.

### 3. Route Models by Task Criticality, Not Ego

Using your heaviest frontier model to rename a variable, run a linter, or check a config file is like hiring a principal architect to sweep the job site.

When Aiven's AI bill doubled, leadership did not ration developers. They split the workload: frontier models stayed reserved for planning and complex research, while routine loops—reading files, running tests, initial code reviews—moved to cheaper open-weight models. Heavy-user spend dropped by **80%** while delivery kept climbing.

That same constraint drove how I built **MonoShell-harness**, my minimalist Python CLI harness: zero-SDK HTTP adapters (`urllib.request`) that route seamlessly across OpenAI-compatible endpoints, Anthropic, Gemini, or local Ollama depending on the job. And in **agy-factory**, low-risk changes take a short `--fast` path while high-impact work goes through the full 6-stage pipeline (`intake → research → plan → execute → evaluate → ship`) backed by quality ratchets and repeat-failure tracking (`scorecard`).

### 4. Measure Consistency With `pass^k`, Not `pass@k`

Static benchmarks love `pass@k`: the probability that an agent succeeds **at least once** within $k$ attempts. That flatters demos, not production systems.

In real workflows, the metric that matters is **`pass^k`** (pioneered by $\tau$-bench and highlighted in Anthropic's agent evaluation research): the probability that the agent succeeds across **all $k$ consecutive attempts** on the exact same task. Under independence, even an 85% single-run success rate drops to roughly **27%** over 8 consecutive runs ($0.85^8$).

Raising that reliability floor requires deterministic guardrails around the model:

1. **Typed actions instead of raw shell**: replace `bash -c` or `shell=True` with a typed, workspace-confined action plan (like the `ShellPlan` engine in `MonoShell-harness`).
2. **End-state verification**: grade an agent on real test execution (`pytest`, `node --test`, Playwright), strict types, and lint checks—never on its own summary text.
3. **Explicit spend and loop caps**: bound turn counts, detect repeated failures early, and halt into an explicit `--blocked` state instead of letting an agent burn tokens indefinitely.

## A Quick Audit Checklist for Your Harness This Week

Before adding another model subscription, ask your workflow four questions:

- **How many turns does your agent spend just hunting for files?** If exploration exceeds 30% of the budget, structure the repo and index symbols.
- **Are routine loops still hitting your most expensive model?** Split planning (frontier model) from mechanical execution (fast or local model).
- **Do tool calls filter data before entering context?** Aggregate inside the runtime rather than polluting message history.
- **Do you track multi-run consistency and hard spend caps?** Without deterministic checks and turn limits, faster code generation just builds technical debt faster.

The 2027 race will not be Model A versus Model B. It will be teams improvising prompts versus teams engineering **disciplined, observable, bounded harnesses**.

### Sources

- Google Cloud Blog (Dec 19, 2026) — [Cut AI coding agent token costs with code graphs on Spanner](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) and [cloudspannerecosystem/spannercg](https://github.com/cloudspannerecosystem/spannercg)
- Bain & Company (Nov 2026) — [AI Agents Are Spending. Are CFOs in Control?](https://www.bain.com/insights/ai-agents-are-spending-are-cfos-in-control/)
- The New Stack / Aiven (Dec 2026) — [Tokens Got Cheaper. Your AI Bill Didn't](https://thenewstack.io/webinar/tokens-got-cheaper-your-ai-bill-didnt/)
- OpenAI Platform — [Programmatic Tool Calling (Responses API / Agents API)](https://platform.openai.com)
- Anthropic Research — [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
