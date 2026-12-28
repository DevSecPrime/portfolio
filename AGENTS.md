# AGENTS.md

Entry point and primary source of truth for all AI coding agents in this repository, whichever tool runs them.
Tool-specific files only point here. See `docs/ai/AI-TOOLS-COMPATIBILITY.md`.

## Project

A personal portfolio website: the owner's work and work experience, and how clients and companies can get in touch.
**Status: all sections are built with real content.** Not published yet. Open points are in `docs/requirements.md`.

- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis, npm. See `docs/adr/`.
- **Architecture:** a static website with no backend or database. See `docs/architecture.md`.
- **Requirements:** agreed points and open questions are in `docs/requirements.md`.
- Next.js changes between versions. Read the matching guide in `node_modules/next/dist/docs/` before using its APIs.

## Layout

| Path | Contains |
|---|---|
| `README.md` | Project overview and local setup |
| `src/app/` | Pages and layouts. Keep them thin |
| `src/components/` | Shared parts: `ui/` (generic), `layout/` (header, menus, footer), `motion/` (animation) |
| `src/features/<name>/` | One module per site section, with its own `docs/README.md`. Import only from its `index.ts` |
| `src/content/` | The site's text and data |
| `src/lib/` | Shared helpers, such as `env.ts` and `motion.ts` (animation rules) |
| `tests/e2e/` | Browser tests. Unit tests sit next to the code as `*.test.ts(x)` |
| `GLOSSARY.md` | Project terms. Use these names in code, tests and docs |
| `docs/requirements.md` | Requirements and open questions |
| `docs/architecture.md` | Current architecture |
| `docs/adr/` | Architecture Decision Records, `NNNN-title.md`. Copy `0000-template.md` |
| `docs/specs/` | Feature specifications |
| `docs/ai/AI-TOOLS-COMPATIBILITY.md` | Supported AI tools and how to add one |
| `.agents/skills/README.md` | Approved skill registry. The skills are installed per user in `~/.agents/skills/` |
| `development-guidelines/` | Shared engineering handbook. Read-only |

## Commands

Use Node.js 26 (`.nvmrc`) and npm only.

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server | `npm run dev` |
| Lint, format check, type-check | `npm run lint`, `npm run format:check`, `npm run typecheck` |
| Fix lint and format | `npm run lint:fix`, `npm run format` |
| Unit tests (all, one file) | `npm test`, `npm test -- <path>` |
| Build | `npm run build` |
| Browser tests | `npm run build`, then `npm run test:e2e` |

## Engineering guidelines

This project follows the Development Guidelines handbook **v1.7.2** (source: https://docs.erothin.in/).

- Find what to read for a task in `development-guidelines/03-ai-tool-setup.md` §4. Read only what the task needs.
- Paths inside handbook documents are relative to `development-guidelines/`.
- Skip handbook documents for technologies this project does not use.
- Never edit `development-guidelines/`. To upgrade, replace the whole folder in one commit and update the version above.
- Instruction order and conflict handling: `development-guidelines/03-ai-tool-setup.md` §2.1. If sources conflict, stop and ask.

## Development workflow

Follow `development-guidelines/engineering/07-ai-agent-skills-and-workflows.md` §3, choosing the Full, Standard or
Small track by risk. For every development task:

1. Understand the requirement and inspect the relevant files and existing implementations.
2. Identify missing requirements and edge cases. Ask only what the repository cannot answer.
3. Read the applicable guidelines.
4. Prepare a technical specification, the affected modules and files, an implementation plan and the required test cases.
   Scale the detail to the track: a written spec in `docs/specs/` for Full, a line or two for Small.
5. **Present the plan and wait for approval before implementing.** This applies to every track, including Small, and is
   deliberately stricter than the handbook.
6. Implement in small, logical increments. Use test-driven development where §7.2 of the workflow document calls for it.
7. Run the relevant tests, lint, type-check and build.
8. Review the complete diff for standards and for requirement compliance.
9. Update the affected documentation, always including the README files (see "Project rules").
10. Summarize the implementation, with the commands run and their actual results.

If the work turns out bigger than planned, stop and say so.

## Project rules

- Follow the existing architecture, naming and patterns. Review and reuse existing code before adding a new pattern.
- Do not add dependencies or change package versions without approval. Avoid abstractions the task does not need.
- Never remove existing functionality without approval.
- Do not modify unrelated modules or files.
- Site text may contain only facts from the owner. Never publish a phone number or date of birth. Originals in
  `/assets/` are private and must never be committed.
- Update documentation in the same change as the functionality or architecture it describes.
- **READMEs:** every change to a module MUST update `src/features/<name>/docs/README.md`, and a new module MUST include
  one. Update the root `README.md` too whenever its status, setup, module list or content locations change.

## Where the standards live

Each area has one authoritative source. Paths are relative to `development-guidelines/`.

| Area | Source |
|---|---|
| Architecture | `02-system-architecture.md`, and `docs/architecture.md` for this project |
| Coding standards | `engineering/01-coding-standards.md` |
| Frontend | `frontend/` |
| Backend | `backend/` |
| Database | `database/` |
| Security | `engineering/02-security-guidelines.md` |
| Testing | `engineering/03-testing-guidelines.md` |
| Documentation | `engineering/11-documentation-standards.md` |
| AI workflow | `engineering/07-ai-agent-skills-and-workflows.md` |
| Code review and pull requests | `engineering/04-code-review.md` |
| Lint, formatting and commits | `engineering/06-eslint-prettier-husky-git.md` |

## Skills and MCP servers

- This file and the handbook win over any skill. Use only skills listed in `.agents/skills/README.md`, which says which
  one fits a job and which of their scripts need approval.
- Do not install or update skills, plugins or MCP servers without approval.
- The `21st` MCP server is an external service. Never send it private data, and ask before creating or publishing there.

## Security restrictions

- Never read, print or commit `.env` files, credentials, keys or tokens. `.env.example` with placeholders is allowed.
- Never access staging or production systems, or deploy to them.
- Get explicit approval each time before a destructive command, a migration or a Git command that rewrites history.
- Full rules: `development-guidelines/engineering/02-security-guidelines.md` and
  `development-guidelines/engineering/12-ai-agent-instructions-and-permissions.md` §5.

## Definition of Done

Generated code is not finished work. The canonical checklist is
`development-guidelines/project-management/02-task-management.md` §10. At minimum:

- Acceptance criteria are met and covered by relevant tests.
- Tests, lint, type-check and build were run and pass. State any check that could not be run.
- The complete diff was reviewed and contains nothing unrelated.
- Affected documentation is updated.
- A human has approved the change.
