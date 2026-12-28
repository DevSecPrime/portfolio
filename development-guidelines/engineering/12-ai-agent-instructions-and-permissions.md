# Engineering 12. AI Agent Instructions & Permissions

> **Status:** Standard · **Applies to:** AI tools, all code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/07-ai-agent-skills-and-workflows.md`, `03-ai-tool-setup.md`, `engineering/05-ai-development.md`, `engineering/02-security-guidelines.md`

## 1. Purpose and scope

This document defines the project context that AI coding agents read (instruction files), which file each supported tool reads, and the permissions agents run with. It was split out of `engineering/07-ai-agent-skills-and-workflows.md`, which remains the canonical document for the agent workflow. How to install the handbook and the pointer files in a project is in `03-ai-tool-setup.md`.

## 2. Agent instructions and project context

Agents work better when the repository tells them how it works. Keep that context in a small set of files, each with one job.

### 2.1 Context files

| File | Purpose | Owner |
|---|---|---|
| `AGENTS.md` | Main instruction file for agents: commands, structure, project rules and links to this handbook | Technical lead |
| `CLAUDE.md` | Optional Claude Code file. If present, it SHOULD import `AGENTS.md` (`@AGENTS.md`) instead of repeating it, plus any Claude-only notes, because by default Claude Code ignores `AGENTS.md` when a `CLAUDE.md` exists (§3) | Technical lead |
| `GLOSSARY.md` | Domain terms and their exact meaning. No implementation details | Product owner + technical lead |
| `docs/adr/NNNN-title.md` | Architecture Decision Records: decisions that are hard to reverse, surprising without context, and the result of a real trade-off | Author of the decision |
| Nested `AGENTS.md` (for example `apps/api/AGENTS.md`) | Rules that apply to only one app or package in a monorepo | App owner |

### 2.2 Rules for instruction files

- Instruction files MUST be short. Target under 150 lines for the root `AGENTS.md`. Agents read the whole file on every task; long files waste context and get ignored.
- Instruction files MUST NOT copy rules from this handbook. They SHOULD link to the relevant handbook document instead.
- Instruction files SHOULD contain only what an agent cannot easily discover: exact commands, non-obvious conventions, forbidden actions and where things live.
- Use the terms defined in `GLOSSARY.md`. Do not introduce synonyms.
- Changes to `AGENTS.md`, `CLAUDE.md` and skill files MUST go through a pull request and SHOULD be owned in `CODEOWNERS` by the technical lead.
- When architecture, commands or folder structure change, the same PR MUST update the instruction files.
- Instruction files MUST NOT contain secrets, internal hostnames that are not already in the repository, or customer data.

## 3. Supporting multiple AI tools

Tools do not all read the same file. Use `AGENTS.md` as the single source and point every other tool at it. The instruction hierarchy (which source wins) is defined in `03-ai-tool-setup.md` §2.

Checked against each vendor's documentation on **2026-12-16**. Features marked *version-dependent* have changed between releases; confirm them in the tool's current documentation.

| Tool | Reads `AGENTS.md`? | Own instruction file | Recommended setup | Version-dependent details |
|---|---|---|---|---|
| OpenAI Codex | Yes (native) | `AGENTS.md`; `AGENTS.override.md` replaces it in the same directory | Use `AGENTS.md` directly | Walks from the repository root to the working directory and concatenates one file per directory; combined size is capped (`project_doc_max_bytes`, 32 KiB by default); extra file names via `project_doc_fallback_filenames` |
| Claude Code | Yes (native) from v2.1.277, when there is no `CLAUDE.md` or `CLAUDE.local.md` in the working directory or above | `CLAUDE.md`, `CLAUDE.local.md` | Root `AGENTS.md`, plus a `CLAUDE.md` containing `@AGENTS.md` and Claude-specific notes only. The import works on every version and on every session type | By default, a `CLAUDE.md` replaces `AGENTS.md` rather than adding to it; the "Project instructions" setting (`/config`) can load both. Versions before v2.1.277 read `CLAUDE.md` only, and before v2.1.281 some sessions (for example on Amazon Bedrock or with telemetry disabled) also read `CLAUDE.md` only. `AGENTS.override.md`, `AGENTS.local.md` and `.agents/` are not read. A subdirectory `AGENTS.md` is read when Claude opens a file there and the subdirectory has no `CLAUDE.md`. `@path` imports go at most four hops deep. A `CLAUDE.md` symlink to `AGENTS.md` also works, but Git on Windows checks it out as a plain file unless `core.symlinks` is enabled |
| GitHub Copilot | Depends on the surface (§3.1) | `.github/copilot-instructions.md` (repository-wide), `.github/instructions/**/*.instructions.md` (path-specific, with `applyTo`) | Root `AGENTS.md` plus a short `.github/copilot-instructions.md` pointer, because the repository-wide file is read on almost every surface and `AGENTS.md` is not | Surface support and precedence change often; see §3.1 |
| Cursor | Yes (project root) | `.cursor/rules/*.mdc` with frontmatter (`description`, `globs`, `alwaysApply`) | Prefer `AGENTS.md`; add rule files only for scoped, Cursor-specific behavior | Handling of nested `AGENTS.md` and of plain `.md` files in `.cursor/rules` differs between versions |
| Gemini CLI | Only when configured | `GEMINI.md` | Set `context.fileName` to include `AGENTS.md` in `.gemini/settings.json`, or add a short `GEMINI.md` pointer | Older releases used a `contextFileName` key; `context.fileName` accepts a list and loads all matches |
| Devin Desktop (formerly Windsurf) | Yes (native) | `.devin/rules/*.md`, one rule per file, with a `trigger` of `always_on`, `glob`, `model_decision` or `manual`; `.devin/global_rules.md` | Prefer `AGENTS.md`; add `.devin/rules/` files only for scoped, Devin-specific behavior | `AGENTS.md`, `AGENTS.local.md` and `AGENT.md` are always-on rules, read at the workspace root and in each directory down to the one being worked in. Legacy paths (migration note): `.windsurf/rules/*.md`, `.windsurf/global_rules.md` and `.windsurfrules` are still imported by default; files in both `.devin/rules/` and `.windsurf/rules/` load, but when both `global_rules.md` files exist only `.devin/global_rules.md` loads. The Windsurf documentation now redirects to docs.devin.ai |

### 3.1 GitHub Copilot by surface

Which repository files each Copilot surface reads, from GitHub's custom instructions support reference, checked 2026-12-16:

| Surface | `.github/copilot-instructions.md` | `.github/instructions/**/*.instructions.md` | Agent instructions |
|---|---|---|---|
| Copilot Chat on GitHub.com | Yes | No | No |
| Copilot cloud agent (coding agent) | Yes | Yes | `AGENTS.md`, `CLAUDE.md` or `GEMINI.md` |
| Copilot code review on GitHub.com | Yes | Yes | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` or `REVIEW.md` |
| Copilot CLI | Yes | Yes | `AGENTS.md`, `CLAUDE.md` or `GEMINI.md` |
| Copilot Chat in VS Code | Yes | Yes | `AGENTS.md` only |
| Copilot Chat in Visual Studio, JetBrains IDEs, Xcode | Yes | Yes | No |
| Copilot Chat in Eclipse | Yes | No | No |

Copilot code review inside IDEs supports fewer files than on GitHub.com (in Eclipse, none); check the reference for your IDE.

Precedence, as GitHub documents it:
- It depends on the surface. Most surfaces, including Copilot CLI, VS Code and Visual Studio, combine all applicable instruction files without a defined precedence order.
- On GitHub.com, the documented order is personal instructions, then repository instructions (path-specific, then repository-wide, then agent instructions such as `AGENTS.md`), then organization instructions. All relevant sets are still provided to Copilot; the order only matters when they conflict.
- When a path-specific file matches and a repository-wide file exists, both are used.
- When several `AGENTS.md` files apply, the nearest one in the directory tree takes precedence.

Because precedence is not defined on most surfaces, instruction files MUST NOT contradict each other. Keep `.github/copilot-instructions.md` a pointer to `AGENTS.md`, not a second set of rules.

### 3.2 Rules for tool support

- Before a team relies on a tool, the tooling owner MUST confirm the behavior in that tool's current documentation and update the tables in this section with the date checked.
- Agents SHOULD be told to confirm what they loaded (for example, "summarize the project rules you are following") when a project is first set up and after a tool upgrade.
- Do not depend on a version-dependent feature (imports, nested files, glob-scoped rules) for a MUST rule. Put MUST rules in the root `AGENTS.md`, which every listed tool can read directly or through a pointer.

Do not maintain several full copies of the same instructions. If a tool needs its own file, keep that file to a pointer and tool-specific notes.

## 4. Example root `AGENTS.md`

```md
# AGENTS.md

Customer portal: Next.js (App Router) frontend + NestJS API + PostgreSQL.
Monorepo managed with pnpm workspaces.

## Engineering standards
Follow the team handbook. Read only the documents relevant to the task:
- Coding: development-guidelines/engineering/01-coding-standards.md
- Security: development-guidelines/engineering/02-security-guidelines.md
- Testing: development-guidelines/engineering/03-testing-guidelines.md
- AI workflow: development-guidelines/engineering/07-ai-agent-skills-and-workflows.md
- Frontend: development-guidelines/frontend/  Backend: development-guidelines/backend/
- Database: development-guidelines/database/

## Layout
- apps/web     Next.js app. Feature code in src/features/<feature>/
- apps/api     NestJS API. One module per domain in src/modules/<module>/
- packages/ui  Shared UI components. Check here before creating a component.
- packages/contracts  Shared Zod schemas and API types.
- docs/adr     Architecture decisions. Read ADRs in the area you change.
- GLOSSARY.md  Domain terms. Use these names in code and tests.

## Commands
- Install: pnpm install --frozen-lockfile
- Type-check: pnpm typecheck
- Lint: pnpm lint
- Unit tests (one package): pnpm --filter <app> test -- <path>
- API integration tests: pnpm --filter api test:int   (needs docker compose up db)
- Build: pnpm build

## Rules
- Inspect existing code before adding new code. Reuse packages/ui and packages/contracts.
- Do not add dependencies without asking.
- Migrations: generate with pnpm --filter api migration:generate <Name>; never edit an applied migration.
- Never run commands against staging or production. Never read .env files.
- Ask before deleting files or changing more than the task requires.
- Done means: typecheck, lint and relevant tests pass, and the diff is summarized.

## Agent skills
Approved skills: see .agents/skills/README.md
```

The paths to the handbook depend on how your project consumes it (Git submodule, shared docs site or copied folder). Use whichever path the agent can actually read. A copy-ready starter template, the ready-made pointer files for each tool, and how to download the handbook into a project are in `03-ai-tool-setup.md`.

## 5. Security and permissions

These are the agent permission tiers and controls. The policy rules behind them are in `engineering/05-ai-development.md` §4 (prohibited use) and `engineering/05-ai-development.md` §9 (permissions), and general controls in `engineering/02-security-guidelines.md`.

### 5.1 Permission tiers

| Tier | Agent may | Use for |
|---|---|---|
| **Read-only** | Read and search the repository, read docs | Investigation, questions, review, planning |
| **Workspace write** | Edit files in the repository working tree; run allow-listed commands (type-check, lint, tests, build, local dev server) | Normal implementation |
| **Elevated (per action approval)** | Install packages, run migrations on the local database, run Git commands that change history, network access to non-allow-listed hosts | Only with explicit approval for each action |
| **Never** | Access production or staging data, production credentials, deploy to production, delete shared resources | — |

### 5.2 Rules

- Agents MUST run with the least privilege the task needs. Start in read-only or ask-before-edit mode; widen only when needed.
- Command execution SHOULD use an allow list (tests, lint, type-check, build). Commands outside it require approval.
- Agents MUST NOT have access to production databases or production credentials. Database access MUST be limited to local or disposable development databases with synthetic data.
- `.env` files, key files and credential stores SHOULD be excluded from agent reads using the tool's permission settings.
- Secrets MUST NOT appear in prompts, instruction files, skills, logs pasted to AI or generated code.
- Destructive commands MUST require explicit human approval every time, including: `rm -rf`, `git push --force`, `git reset --hard`, branch deletion, `DROP` / `TRUNCATE` / `DELETE` without a narrow `WHERE`, migration rollback, infrastructure `destroy` or `delete`.
- AI agents MUST NOT independently perform destructive operations on production, or deploy to production. Production changes go through the approved pipeline with human approval.
- Agents that open PRs or comment on trackers MUST use a token scoped to that repository and those actions.
- Background or unattended agents (CI agents, scheduled agents) MUST run in an isolated environment (container or disposable worktree) with no production access, and their output MUST go through a PR.
- Enable audit logs for agent actions where the tool supports them, for high-impact repositories.

## 6. Checklist

- [ ] Root `AGENTS.md` exists, is under about 150 lines and links to the handbook instead of copying it.
- [ ] Each other tool file (`CLAUDE.md`, `.github/copilot-instructions.md`, `GEMINI.md` or settings, rule folders) is a pointer plus tool-specific notes only.
- [ ] Tool behavior was confirmed in the tool's current documentation, and the date in §3 is current.
- [ ] Instruction files contain no secrets, customer data or unlisted internal hostnames.
- [ ] Instruction files and skills are owned in `CODEOWNERS` and changed through pull requests.
- [ ] Agents run with the lowest permission tier the task needs; no production access or credentials.
- [ ] Destructive commands require approval every time.
