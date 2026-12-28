# Engineering 08. AI Agent Skills

> **Status:** Standard · **Applies to:** AI tools · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/07-ai-agent-skills-and-workflows.md`, `engineering/05-ai-development.md`, `03-ai-tool-setup.md`

## 1. Purpose and scope

This document covers reusable **agent skills**: what they are, how to evaluate and install third-party skills, the approved skills registry, and how to write organization-specific skills.

It was split out of `engineering/07-ai-agent-skills-and-workflows.md`, which remains the canonical document for the agent workflow. Instruction files and permissions are in `engineering/12-ai-agent-instructions-and-permissions.md`. Skills support that workflow; they do not replace it. A skill MUST NOT weaken a rule in the handbook or in the project's `AGENTS.md`.

Related documents:
- `engineering/05-ai-development.md`: AI usage policy and accountability.
- `engineering/07-ai-agent-skills-and-workflows.md` §3: the workflow stages that skills plug into.
- `engineering/12-ai-agent-instructions-and-permissions.md` §5: permission tiers. A skill runs with the permissions of the agent that loads it.
- `03-ai-tool-setup.md`: placing the handbook and instruction files in a project.

Skills support is **version-dependent**. File locations, frontmatter fields and how a tool chooses to load a skill differ between tools and change between releases. Check the tool's current documentation before relying on any behavior described here.

## 2. Reusable agent skills

### 2.1 What a skill is

An **agent skill** is a folder of instructions that teaches an agent how to do one kind of task well. Most tools that support skills use the same basic shape: a `SKILL.md` file with YAML frontmatter (`name`, `description`) followed by Markdown instructions, and optional supporting files (references, templates, scripts).

```text
tdd/
├── SKILL.md        # name, description, then the instructions
├── tests.md        # supporting reference, loaded only when needed
└── mocking.md
```

The agent sees only the name and description of each installed skill until the skill is used. The full instructions load when the skill runs. This keeps context small, so a focused skill is cheaper and more reliable than a long instruction file.

### 2.2 User-invoked and model-invoked skills

| Type | Who starts it | Typical job | Example |
|---|---|---|---|
| **User-invoked** | Only the developer, by typing its command (for example `/to-spec`) | Orchestrates a workflow: interview, write a spec, break into tickets | `grill-with-docs`, `to-spec`, `to-tickets`, `implement` |
| **Model-invoked** | The developer **or** the agent, when the task matches the description | Holds a reusable discipline the agent applies when relevant | `tdd`, `diagnosing-bugs`, `code-review` |

How a skill is marked user-only is tool-specific. In the reference repository below, user-invoked skills set `disable-model-invocation: true` in their frontmatter, which is a Claude Code setting. Other tools use their own metadata. Verify how your tool handles it.

Rule of thumb: workflows that create artifacts or change trackers SHOULD be user-invoked. Disciplines that improve every relevant task (testing, debugging) MAY be model-invoked.

### 2.3 Reference example: `mattpocock/skills`

The public repository [`mattpocock/skills`](https://github.com/mattpocock/skills) (MIT license) is a good reference for small, composable engineering skills. It describes itself as skills "to do real engineering - not vibe coding". The skill names and behavior below were checked against the repository on 2026-12-16 (commit `4cf254e`). Re-check before relying on them; the repository changes often.

| Skill | Invoked by | What it does | Our workflow stage (`engineering/07-ai-agent-skills-and-workflows.md` §3) |
|---|---|---|---|
| `grill-with-docs` | User | Interviews you about a plan until every open question is resolved, and updates `GLOSSARY.md` and ADRs as terms and decisions settle. Combines the `grilling` and `domain-modeling` skills | 1 Requirement clarification |
| `domain-modeling` | Model | Challenges fuzzy terms, tests the model with edge-case scenarios, updates `GLOSSARY.md` and offers ADRs only for hard-to-reverse decisions | 1, 4 |
| `research` | Model | Investigates a question against primary sources and saves cited findings as Markdown in the repo | 2 Codebase and technology investigation |
| `to-spec` | User | Turns the current conversation into a spec (problem, solution, user stories, implementation and testing decisions, out of scope) and publishes it to the issue tracker. Does not interview | 3 Technical specification |
| `codebase-design` | Model | Shared vocabulary for designing "deep modules": a lot of behavior behind a small interface, tested at that interface | 4 Architecture impact |
| `to-tickets` | User | Splits a spec into vertical "tracer-bullet" tickets, each with its blocking tickets, and asks you to approve the breakdown before publishing | 5 Task breakdown |
| `implement` | User | Implements a spec or tickets, using `tdd` at agreed test seams, then runs `code-review` before committing | 7 Implementation |
| `implement-spec` | User | Implements a whole spec on one integration branch, running several implementer sub-agents in parallel, then `code-review` | 7 (large specs, experienced users only) |
| `tdd` | Model | Red → green loop, one vertical slice at a time, tests only at seams agreed with the user, with named anti-patterns | 7, 8 |
| `diagnosing-bugs` | Model | Builds a fast, deterministic, failing feedback loop **before** forming hypotheses, then minimizes, instruments, fixes and adds a regression test | Debugging (`engineering/07-ai-agent-skills-and-workflows.md` §8) |
| `code-review` | Model | Two-axis review of the diff since a fixed point: **Standards** (repo rules + code smell baseline) and **Spec** (does it implement the issue?), in separate sub-agents | 9 Code review |
| `improve-codebase-architecture` | User | Scans the codebase for "deepening" opportunities and presents candidates for discussion. A survey, not an automatic refactor | Architecture review (`engineering/07-ai-agent-skills-and-workflows.md` §9) |
| `pr` | Model | Shapes a PR description: summary, before/after evidence and a merge-risk call | 9, 11 |
| `retro` | User | After a session, suggests improvements to the agent's environment (instructions, checks, tooling) | Continuous improvement |
| `setup-matt-pocock-skills` | User | One-time per-repo setup: issue tracker, triage labels, location of `GLOSSARY.md` and ADRs. Edits the existing `CLAUDE.md` or `AGENTS.md` | Setup |

Installation, as documented in the upstream README on the date above (verify before use):

```bash
# Claude Code (plugin, updates itself)
claude plugin install mattpocock-skills@claude-plugins-official

# Codex
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock

# GitHub Copilot CLI
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock

# Other agents, or editable copies committed to the repo (manual updates)
npx skills@latest add mattpocock/skills -a <agent>

# Pin one skill to an exact commit (recommended for team-shared copies)
npx skills@1.10.1 add https://github.com/mattpocock/skills/tree/<full-sha>/skills/engineering/tdd --copy
```

Upstream notes that you should pick one install method per agent; installing both a plugin and copied files gives every skill twice. Pinned copies record their source commit in `skills-lock.json`.

What we adopt from this repository is the **practice**, not every file: align before building, keep a shared glossary, write specs and vertical tickets, use red-green TDD, debug with a feedback loop first, and review against both standards and spec. Our workflow in `engineering/07-ai-agent-skills-and-workflows.md` §3 is written so it works with or without these skills.

### 2.4 Installing and maintaining skills

- Developers MAY install skills from the approved list (§2.6) for their own tool.
- Developers MUST NOT be required to install every approved skill. Install what you use.
- Skills shared through the repository MUST be pinned to a reviewed version (commit SHA or lockfile), not "latest".
- Self-updating plugins MAY be used for personal workflows. For skills that change team artifacts (trackers, CI, shared docs), prefer pinned copies.
- When a skill is updated, the reviewer reads the diff of the skill itself, the same as code.

### 2.5 Evaluating a third-party skill

Skills are instructions that an agent will follow with your permissions. Treat them like code from the internet.

Before a third-party skill is approved, check:

- [ ] **Source and license:** known author, public repository, license allows our use.
- [ ] **Instructions read in full:** including every supporting file and script. No hidden network calls, data uploads, credential access or instructions to bypass approvals.
- [ ] **Commands it runs:** scripts are understood and safe to run in our environment.
- [ ] **Conflicts:** does not contradict this handbook (for example, auto-committing to `main`, skipping review, editing applied migrations). Where it does, either adapt it in an organization copy or reject it.
- [ ] **External services:** writes to trackers, PRs or chat only through approved integrations.
- [ ] **Value:** solves a real, recurring problem better than the team's current approach.
- [ ] **Version pinned:** recorded with commit SHA, reviewer and date.

### 2.6 Approved skills registry

Maintain one registry per organization (or per repository if teams differ), for example `.agents/skills/README.md`:

```md
# Approved agent skills

| Skill | Source | Version | Type | Owner | Reviewed | Notes |
|---|---|---|---|---|---|---|
| tdd | mattpocock/skills | 4cf254e | third-party, model-invoked | @tech-lead | 2026-12-16 | Use with engineering/03-testing-guidelines.md §11 |
| diagnosing-bugs | mattpocock/skills | 4cf254e | third-party, model-invoked | @tech-lead | 2026-12-16 | |
| code-review | mattpocock/skills | 4cf254e | third-party, model-invoked | @tech-lead | 2026-12-16 | Our standards files: engineering/*.md |
| nestjs-development | org | v1.0 | org, model-invoked | @backend-lead | 2026-12-16 | |
```

Rules:
- Only skills in the registry MAY be committed to a project or used on client code.
- Each skill has an owner who reviews upstream changes at least quarterly and removes skills nobody uses.
- Developers MAY try unlisted skills on personal or sample code, then propose them through a PR to the registry.

## 3. Organization-specific skills

### 3.1 Proposed structure

Keep organization-owned skills in one place, separate from third-party skills:

```text
.agents/
├── skills/                         # Organization-owned skills
│   ├── README.md                   # Approved skills registry (§2.6)
│   ├── requirement-analysis/
│   │   └── SKILL.md
│   ├── technical-specification/
│   ├── architecture-review/
│   ├── nextjs-development/
│   ├── nestjs-development/
│   ├── database-design/
│   ├── api-development/
│   ├── tdd/
│   ├── debugging/
│   ├── code-review/
│   ├── security-review/
│   └── documentation/
└── third-party-skills/             # Pinned, reviewed copies of external skills
    ├── SOURCES.md                  # Source repo, commit SHA, license, reviewer, date
    └── mattpocock/
        └── tdd/
```

This is a target structure, not a requirement to create every skill now. Create a skill when the team repeats the same instructions to agents several times, or when a review keeps finding the same AI mistake.

Tools look for skills in different places (for example, Claude Code uses `.claude/skills/`). Expose `.agents/` skills to each tool through its supported location, by symlink or a small sync script, and verify the location in the tool's documentation. Do not maintain divergent copies. If an installer writes third-party skills somewhere else, record them in `SOURCES.md` anyway.

### 3.2 Writing an organization skill

- One skill, one job. The `description` says when to use it in one or two sentences; the agent uses it to decide.
- Skills MUST reference the handbook instead of copying it. A skill holds the **procedure** (steps, checks, output format); the handbook holds the **rules**.
- Keep `SKILL.md` short; move long references into supporting files that load only when needed.
- Mark workflow skills that create artifacts or call external systems as user-invoked.
- Every skill MUST be reviewed through a PR, have an owner in the registry and a version.
- Test a new skill on two or three real tasks before adding it to the registry.

Example:

```md
---
name: nestjs-development
description: Use when adding or changing a NestJS module, controller, service, DTO or guard in apps/api.
---

# NestJS development

Rules live in the handbook. Read the relevant parts before changing code:
- backend/01-nestjs-architecture.md, backend/02-module-structure.md
- backend/03-api-guidelines.md for endpoints and DTOs
- backend/04-authentication.md for guards and ownership checks
- engineering/03-testing-guidelines.md for test levels

## Procedure
1. Find the owning module in apps/api/src/modules. Read its module file and one existing endpoint as the pattern.
2. Confirm the endpoint contract (route, DTOs, status codes, errors, auth) with the developer.
3. Write a failing API test (Supertest) for the first acceptance criterion.
4. Implement: DTO with validation → controller (thin) → service (rules) → repository.
5. Add tests for 401, 403, 404, validation errors and the tenant/ownership boundary.
6. Run: pnpm --filter api typecheck && pnpm --filter api test -- <module>
7. Update the OpenAPI decorators and summarize the diff.

## Do not
- Import another module's internals; use its exported providers.
- Add a new error format, logger or config pattern.
```

## 4. Skills checklist

### 4.1 Before adopting a skill

- [ ] Source, licence and pinned commit or version are recorded in the registry (§2.6).
- [ ] The skill was read in full and evaluated (§2.5); scripts it runs are understood.
- [ ] It does not conflict with the handbook or `AGENTS.md`, and it asks for no wider permissions than the task needs.
- [ ] An owner and review date are assigned.

### 4.2 Quarterly maintenance

- [ ] Registry reviewed; unused skills removed.
- [ ] Pinned versions updated only after reviewing the upstream diff.
- [ ] Organization skills (§3) still match the current handbook version.
