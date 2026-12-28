# 03. Using the Handbook with AI Coding Tools

> **Status:** Standard · **Applies to:** AI tools, all projects · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/05-ai-development.md`, `engineering/07-ai-agent-skills-and-workflows.md`, `engineering/12-ai-agent-instructions-and-permissions.md`, `engineering/08-ai-agent-skills.md`

## 1. Purpose

This handbook is the shared rule set for our projects: architecture, coding standards, security, testing, delivery and AI-assisted development. The same Markdown files serve two readers:

- **Developers** browse them on the handbook website.
- **AI coding tools** (Claude Code, Cursor, GitHub Copilot, OpenAI Codex, Gemini CLI, Devin Desktop (formerly Windsurf) and others) read them as project context.

This document explains how to put the handbook into a project so that every AI tool follows the same rules, without keeping a separate copy of the rules for each tool. The agent workflow itself is defined in `engineering/07-ai-agent-skills-and-workflows.md`, instruction files, tool compatibility and permissions in `engineering/12-ai-agent-instructions-and-permissions.md`, prompt examples in `engineering/13-ai-prompt-examples.md`, and skills in `engineering/08-ai-agent-skills.md`; this document only covers setup.

## 2. Principles

- **One source of truth.** The rules live only in the handbook Markdown files. Tool-specific files contain pointers, never copies of rules.
- **Tool-agnostic content.** Handbook documents MUST NOT depend on one AI tool. Tool-specific behavior belongs in the small pointer files in §6.
- **Load only what the task needs.** Agents SHOULD read the documents relevant to the task through the index in §4, not the whole handbook on every request.
- **Project rules extend, not replace.** Project-specific decisions go in the project's own `AGENTS.md`, `GLOSSARY.md` and ADRs. They MAY add stricter rules; deviations from a MUST rule need an approved exception (`README.md`).

### 2.1 Instruction hierarchy

Agents read instructions from four layers. Each layer has one job.

| Order | Layer | Contains | Examples |
|---|---|---|---|
| 1 | `AGENTS.md` | Entry point: project summary, commands, where everything else is, project-specific rules | Root `AGENTS.md`; nested `AGENTS.md` in large monorepos |
| 2 | Project documentation | What this project must do and the decisions it has made | Requirements, specs, `docs/architecture.md`, `docs/adr/`, `GLOSSARY.md`, API contracts |
| 3 | Development Guidelines | Shared engineering standards that apply to every project | This handbook in `development-guidelines/` |
| 4 | Tool-specific files | Pointers to `AGENTS.md` plus notes that only apply to one tool | `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/`, `GEMINI.md`, `.devin/rules/` |

How conflicts are resolved:
- An agent starts at `AGENTS.md` and follows its links. It does not go looking for rules elsewhere.
- Project documentation (layer 2) decides **what** to build. The handbook (layer 3) decides **how** to build it.
- A project MAY be stricter than the handbook. It MAY relax a handbook MUST rule only through an approved exception recorded in an ADR, and `AGENTS.md` MUST link to that exception.
- Tool-specific files (layer 4) MUST NOT add or change engineering rules. They only point to `AGENTS.md` and describe tool behavior.
- If two sources still conflict, the agent MUST stop and ask instead of choosing one. Report the conflict so the source can be fixed.
- Direct instructions from the developer in the session apply to that task only. They do not override a MUST rule; the agent should point out the conflict.

## 3. Download and place the handbook

1. On the handbook website, use **Download all documentation**. You get `project-handbook-docs.zip`, built from the current Markdown files.
2. The archive contains one folder, `development-guidelines/`, with every Markdown file in its original folder structure (`engineering/`, `frontend/`, `backend/`, `database/`, `project-management/`).
3. Extract it into the project repository, for example at the repository root:

```text
my-project/
├── AGENTS.md                      # Project instructions for agents (§5)
├── CLAUDE.md                      # Pointer for Claude Code (§6)
├── GLOSSARY.md                    # Project domain terms
├── development-guidelines/        # This handbook, unchanged
│   ├── README.md
│   ├── 01-project-standards.md
│   ├── engineering/
│   └── ...
├── docs/
│   └── adr/                       # Project architecture decisions
└── apps/ ...
```

Rules:
- The extracted handbook MUST NOT be edited inside a project. Propose changes to the handbook itself, then download the new version.
- Record the handbook version (from `README.md`) in the project's `AGENTS.md` so reviewers know which rules applied.
- When the handbook changes, replace the whole `development-guidelines/` folder in one commit (`docs: update development guidelines to v1.x`).
- Teams MAY use a Git submodule or a shared package instead of a copied folder. Keep the path that agents read stable.

## 4. Guideline index for AI tools

Point agents to this index instead of loading every document. Each topic has one canonical document.

### 4.1 What to read for each kind of task

Read `AGENTS.md` and the project documents it links first, then:

| Task | Always read | Also read when relevant |
|---|---|---|
| Any code change | `engineering/01-coding-standards.md`, `engineering/05-ai-development.md`, `engineering/07-ai-agent-skills-and-workflows.md` §3 | `engineering/03-testing-guidelines.md` |
| Frontend page or component | `frontend/01-nextjs-architecture.md`, `frontend/03-component-guidelines.md` | `frontend/02-folder-structure.md`, `frontend/04-state-management.md`, `frontend/05-api-integration.md`, `frontend/07-accessibility.md`, `frontend/06-public-pages-seo-geo-aeo.md` for public pages |
| Backend endpoint or module | `backend/01-nestjs-architecture.md`, `backend/03-api-guidelines.md` | `backend/02-module-structure.md`, `backend/04-authentication.md`, `backend/05-business-logic.md` |
| External API, webhook or background job | `backend/06-integrations-and-background-jobs.md` | `engineering/02-security-guidelines.md`, `engineering/09-observability.md` |
| File upload or media | `backend/07-file-and-media-handling.md` | `engineering/02-security-guidelines.md` |
| Schema change or migration | `database/02-schema-design.md`, `database/03-migrations-and-indexing.md` | `database/04-transactions-and-concurrency.md`, `project-management/03-deployment-workflow.md` §8 |
| Concurrent updates, transactions, locking | `database/04-transactions-and-concurrency.md` | `backend/05-business-logic.md` |
| Authentication or authorization | `backend/04-authentication.md`, `engineering/02-security-guidelines.md` | `02-system-architecture.md` §7 for multi-tenancy |
| Bug fix | `engineering/07-ai-agent-skills-and-workflows.md` §8, `engineering/03-testing-guidelines.md` | `engineering/09-observability.md` |
| Performance work | `engineering/10-performance-and-scalability.md` | `database/03-migrations-and-indexing.md` |
| Code review | `engineering/04-code-review.md`, `engineering/07-ai-agent-skills-and-workflows.md` §10 | The documents for the changed area |
| Tooling, lint, commits | `engineering/06-eslint-prettier-husky-git.md` | — |
| Writing or changing documentation | `engineering/11-documentation-standards.md` | — |
| AI tool setup, instruction files, agent permissions | `engineering/12-ai-agent-instructions-and-permissions.md` | `engineering/08-ai-agent-skills.md`, `engineering/13-ai-prompt-examples.md` |
| Release or deployment | `project-management/03-deployment-workflow.md` | `database/03-migrations-and-indexing.md` |

### 4.2 Topic index

| Topic | Read |
|---|---|
| Principles, technology stack, environments, configuration | `01-project-standards.md` |
| System architecture, boundaries, caching, multi-tenancy, ADRs | `02-system-architecture.md` |
| Frontend architecture, rendering, caching, frontend performance, environment variables | `frontend/01-nextjs-architecture.md` |
| Frontend folder structure, import rules and naming | `frontend/02-folder-structure.md` |
| Component development, accessibility, loading/error states | `frontend/03-component-guidelines.md` |
| Client and server state | `frontend/04-state-management.md` |
| Calling APIs from the frontend, error handling in the UI | `frontend/05-api-integration.md` |
| Public pages, SEO, GEO and AEO | `frontend/06-public-pages-seo-geo-aeo.md` |
| Accessibility (WCAG 2.2 AA), keyboard, contrast, a11y testing | `frontend/07-accessibility.md` |
| Backend architecture, layers, error handling, configuration | `backend/01-nestjs-architecture.md` |
| Backend module structure and module rules | `backend/02-module-structure.md` |
| API development standards: REST, DTOs, status codes, pagination, OpenAPI | `backend/03-api-guidelines.md` |
| Authentication and authorization | `backend/04-authentication.md` |
| Business logic, use cases, audit trail, money and time | `backend/05-business-logic.md` |
| Third-party integrations, webhooks, queues, background jobs, scheduled tasks | `backend/06-integrations-and-background-jobs.md` |
| File uploads, storage, media processing, exports | `backend/07-file-and-media-handling.md` |
| Database architecture and access patterns | `database/01-database-architecture.md` |
| Database schema design and naming | `database/02-schema-design.md` |
| Migrations, indexing, query performance, backups | `database/03-migrations-and-indexing.md` |
| Transactions, isolation, locking, concurrency, idempotency | `database/04-transactions-and-concurrency.md` |
| Coding standards, TypeScript, naming, error handling, reuse | `engineering/01-coding-standards.md` |
| Security guidelines, secrets, logging and privacy | `engineering/02-security-guidelines.md` |
| Testing requirements, TDD, CI | `engineering/03-testing-guidelines.md` |
| Pull requests, branch naming, code review | `engineering/04-code-review.md` |
| AI usage policy and accountability | `engineering/05-ai-development.md` |
| Linting, formatting, Git hooks, commit conventions | `engineering/06-eslint-prettier-husky-git.md` |
| AI agent workflow, TDD, debugging and review with agents | `engineering/07-ai-agent-skills-and-workflows.md` |
| Instruction files, tool compatibility, agent permissions | `engineering/12-ai-agent-instructions-and-permissions.md` |
| AI prompt examples | `engineering/13-ai-prompt-examples.md` |
| Agent skills, skills registry, organization skills | `engineering/08-ai-agent-skills.md` |
| Logging, monitoring, tracing, alerts | `engineering/09-observability.md` |
| Performance budgets, scalability, load testing | `engineering/10-performance-and-scalability.md` |
| Documentation standards, metadata, handbook validation | `engineering/11-documentation-standards.md` |
| Development lifecycle | `project-management/01-development-lifecycle.md` |
| Tasks, Definition of Ready and Done, AI-ready tasks | `project-management/02-task-management.md` |
| Deployment, environments, releases, rollback | `project-management/03-deployment-workflow.md` |

## 5. Starter `AGENTS.md`

`AGENTS.md` is the single entry point for agents (`engineering/12-ai-agent-instructions-and-permissions.md` §2). Start from this template and fill in the project-specific parts. A fully worked example is in `engineering/12-ai-agent-instructions-and-permissions.md` §4.

```md
# AGENTS.md

<One or two sentences: what this project is and its stack.>

## Engineering guidelines
This project follows the Development Guidelines handbook v<version> in development-guidelines/.
- Start with development-guidelines/03-ai-tool-setup.md §4 (guideline index).
- Read only the documents relevant to the task. Do not copy rules from them into code comments.
- AI workflow: development-guidelines/engineering/07-ai-agent-skills-and-workflows.md
- Agent instructions and permissions: development-guidelines/engineering/12-ai-agent-instructions-and-permissions.md
- Project decisions that override defaults are in docs/adr/.
- Domain terms: GLOSSARY.md. Use these names in code, tests and messages.

## Project layout
<Where the apps, shared packages and feature folders live. Where to look for existing components and modules before creating new ones.>

## Commands
- Install: <command>
- Type-check: <command>
- Lint: <command>
- Tests: <command for one file> / <command for all>
- Build: <command>

## Project rules
- Follow the existing architecture. Inspect and reuse existing code before adding new code.
- Do not add dependencies, change the database schema or touch CI without asking.
- Never read .env files or access staging/production systems.
- Ask before destructive commands.
- Done means: type-check, lint and relevant tests pass, and the diff is summarized.
```

Keep the filled-in file short (under about 150 lines). Everything else belongs in the handbook or in project docs.

## 6. Tool pointer files

Each tool needs at most a small pointer to `AGENTS.md`. Which file a tool reads by default, and which features are version-dependent, is listed in `engineering/12-ai-agent-instructions-and-permissions.md` §3 (checked 2026-12-16); verify it in the tool's current documentation before relying on it.

| Tool | What to add |
|---|---|
| OpenAI Codex | Nothing. It reads `AGENTS.md` natively |
| Claude Code | `CLAUDE.md` at the repository root containing the import below. Claude Code v2.1.277 and later reads a root `AGENTS.md` natively, but by default only when no `CLAUDE.md` exists; the import works on every version and keeps `AGENTS.md` loaded when Claude-specific notes are added |
| GitHub Copilot | Root `AGENTS.md` plus a short `.github/copilot-instructions.md` containing the pointer below. Per GitHub's support reference, `AGENTS.md` is read by the cloud (coding) agent, code review on GitHub.com, the CLI and Chat in VS Code, but not by Chat on GitHub.com or Chat in Visual Studio, JetBrains IDEs, Xcode or Eclipse; `.github/copilot-instructions.md` is read on all of these. Per-surface support and precedence: `engineering/12-ai-agent-instructions-and-permissions.md` §3.1 |
| Cursor | Nothing; current versions read a root `AGENTS.md`. Use `.cursor/rules/*.mdc` only for scoped, Cursor-specific rules |
| Gemini CLI | `.gemini/settings.json` containing `{"context": {"fileName": ["AGENTS.md", "GEMINI.md"]}}`, or a `GEMINI.md` with the pointer below |
| Devin Desktop (formerly Windsurf) | Nothing; it reads `AGENTS.md` as an always-on rule. Use `.devin/rules/` only for Devin-specific rules. Existing `.windsurf/rules/` and `.windsurfrules` files are still imported (migration note); move them to `.devin/rules/` when convenient |
| Other assistants | Add `AGENTS.md` (or the files it lists) to the assistant's context, or paste the pointer below as a project instruction |

`CLAUDE.md` (Claude Code supports `@path` imports):

```md
@AGENTS.md

<!-- Claude Code-specific notes only. Project rules belong in AGENTS.md. -->
```

Generic pointer for tools that cannot import files:

```md
Read AGENTS.md at the repository root before every task and follow it.
It links to the engineering guidelines in development-guidelines/.
Do not duplicate those rules here.
```

Rules:
- Pointer files MUST NOT repeat rules from `AGENTS.md` or the handbook.
- A pointer file MAY add notes that apply only to that tool (for example, how it should run tests in its sandbox).
- Pointer and instruction files are reviewed in pull requests like code (`engineering/12-ai-agent-instructions-and-permissions.md` §2.2).

## 7. Using the handbook in a chat assistant

For assistants without repository access (for example a chat window or a custom project in a web assistant):

- Upload or attach only the documents relevant to the task, using the index in §4. Uploading the whole archive is acceptable when the tool handles it well.
- Always include `engineering/05-ai-development.md` and `engineering/01-coding-standards.md` for coding tasks.
- Do not upload project code or data to a tool that is not approved for it (`engineering/05-ai-development.md` §4).

## 8. Setup checklist

- [ ] Handbook extracted unchanged into the project; version recorded in `AGENTS.md`.
- [ ] Root `AGENTS.md` created from §5, short, with real commands.
- [ ] Pointer files added only for the tools the team uses (§6); no copied rules.
- [ ] `GLOSSARY.md` and `docs/adr/` exist or are planned.
- [ ] Instruction files are owned in `CODEOWNERS`.
- [ ] Each developer's AI tool confirmed to load `AGENTS.md` (ask it to summarize the project rules).
