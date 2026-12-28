# Development Guidelines

**Version:** 1.7.2  
**Status:** Engineering standard  
**Author:** Chintan Prajapati  
**Owner:** Technical lead (assign per organization)  
**Last reviewed:** 2026-12-16  
**Stack:** Next.js App Router, NestJS, TypeScript, PostgreSQL

This handbook defines the default engineering rules for new and existing applications built with Next.js and NestJS. It is designed to be **Reusable, Practical, and Enforceable**.

## Core principles

- **Reusable:** Build shared capabilities where reuse is real; keep domain-specific behavior inside its owning feature.
- **Practical:** Prefer the simplest design that meets current requirements and has a clear path for expected growth.
- **Enforceable:** Convert important rules into lint rules, type checks, tests, CI gates, reviews, and release checklists.

## How to use this handbook

1. Read `01-project-standards.md`, `02-system-architecture.md` and `project-management/01-development-lifecycle.md` before starting a project.
2. Use `project-management/02-task-management.md` and `project-management/03-deployment-workflow.md` for backlog, delivery and releases.
3. Apply the frontend, backend, database and engineering standards to the relevant codebase.
4. Treat rules marked **MUST** as mandatory. A deviation requires a documented exception approved by the technical owner.
5. Use the checklists in each document during implementation, review, and release.
6. Tailor optional technologies to the project. Do not add a dependency just because it appears in an example.
7. To give AI coding tools the same rules, download the handbook as a ZIP and set it up as described in `03-ai-tool-setup.md`.
8. When using AI tools or coding agents, follow `engineering/05-ai-development.md` (policy), `engineering/07-ai-agent-skills-and-workflows.md` (workflow), `engineering/12-ai-agent-instructions-and-permissions.md` (instruction files and permissions) and `engineering/08-ai-agent-skills.md` (skills).
9. When writing or changing documentation, follow `engineering/11-documentation-standards.md` and run the validation script described there.

## Document map

| Document | Purpose |
|---|---|
| `01-project-standards.md` | Project setup, principles, stack selection, repository and delivery standards |
| `02-system-architecture.md` | System boundaries, request flows, integration patterns and architecture decisions |
| `03-ai-tool-setup.md` | Download the handbook and use it as shared context for AI coding tools: guideline index, starter AGENTS.md, tool pointer files |
| `frontend/01-nextjs-architecture.md` | Next.js App Router, rendering, routing, caching and runtime rules |
| `frontend/02-folder-structure.md` | Frontend directory layout and ownership rules |
| `frontend/03-component-guidelines.md` | Component design, forms, accessibility and UI quality |
| `frontend/04-state-management.md` | Server state, client state, URL state and forms |
| `frontend/05-api-integration.md` | Typed API client, errors, auth, retries and data fetching |
| `frontend/06-public-pages-seo-geo-aeo.md` | SEO, GEO and AEO for public marketing, landing and static pages |
| `frontend/07-accessibility.md` | WCAG 2.2 AA target, keyboard and focus, contrast, forms, media and accessibility testing |
| `backend/01-nestjs-architecture.md` | NestJS application layers, dependency injection and cross-cutting concerns |
| `backend/02-module-structure.md` | Domain modules, boundaries, providers and module templates |
| `backend/03-api-guidelines.md` | REST conventions, DTOs, status codes, pagination and OpenAPI |
| `backend/04-authentication.md` | Authentication, sessions/tokens, authorization and account security |
| `backend/05-business-logic.md` | Domain rules, use cases, validation, audit trail, money and time |
| `backend/06-integrations-and-background-jobs.md` | Third-party API adapters, timeouts and retries, webhooks, queues, jobs and scheduled tasks |
| `backend/07-file-and-media-handling.md` | File storage, upload validation, pre-signed URLs, serving, media processing and exports |
| `database/01-database-architecture.md` | Database selection, ownership, access patterns and data lifecycle |
| `database/02-schema-design.md` | Entities, relations, naming, constraints and example schema |
| `database/03-migrations-and-indexing.md` | Migration safety, indexes, query review and backup practices |
| `database/04-transactions-and-concurrency.md` | Transactions, isolation levels, optimistic and pessimistic locking, retries and idempotency |
| `engineering/01-coding-standards.md` | TypeScript, naming, errors, formatting and maintainability |
| `engineering/02-security-guidelines.md` | Threat-aware security controls and operational safeguards |
| `engineering/03-testing-guidelines.md` | Unit, integration, API, E2E and CI test strategy |
| `engineering/04-code-review.md` | Pull request rules, review checklist and branch workflow |
| `engineering/05-ai-development.md` | AI usage policy, responsible vibe coding, AI-generated code requirements, accountability |
| `engineering/06-eslint-prettier-husky-git.md` | ESLint, Prettier, Husky pre-commit hooks and Conventional Commits |
| `engineering/07-ai-agent-skills-and-workflows.md` | AI coding agents, AI development workflow and tracks, specifications, agent coding rules, TDD, debugging, AI code review, enforcement |
| `engineering/08-ai-agent-skills.md` | Agent skills: evaluating and installing third-party skills, approved registry, organization skills |
| `engineering/09-observability.md` | Structured logging, log levels, correlation and tracing, error tracking, metrics and alerts |
| `engineering/10-performance-and-scalability.md` | Performance budgets, designing for performance, scalability and load testing |
| `engineering/11-documentation-standards.md` | Project documentation, rule language, document structure and metadata, handbook validation |
| `engineering/12-ai-agent-instructions-and-permissions.md` | AGENTS.md and context files, verified tool compatibility (Codex, Claude Code, Copilot by surface, Cursor, Gemini CLI, Devin Desktop), agent permission tiers |
| `engineering/13-ai-prompt-examples.md` | Prompt examples for features, bug fixes, schema changes, code review and architecture review |
| `project-management/01-development-lifecycle.md` | Discovery through maintenance: stages, outputs and exit criteria |
| `project-management/02-task-management.md` | Backlog, tasks, DoR/DoD, priorities, bugs and workflow |
| `project-management/03-deployment-workflow.md` | CI/CD, releases, smoke tests, rollback, hotfix and release records |

## AI-assisted engineering

AI-assisted development is covered across the handbook. Start with the first four documents.

Agents read instructions in this order (defined in `03-ai-tool-setup.md` §2.1):

1. `AGENTS.md`: the project's entry point.
2. Project documentation: requirements, architecture, ADRs, `GLOSSARY.md`.
3. These Development Guidelines: shared engineering standards.
4. Tool-specific files (`CLAUDE.md`, Copilot, Cursor, Gemini, Devin Desktop rules): pointers to `AGENTS.md` only.

- `03-ai-tool-setup.md`: setup — instruction hierarchy, what to read for each task, download the handbook, starter `AGENTS.md`, pointer files for each AI tool
- `engineering/05-ai-development.md`: policy — approved use, data rules, vibe coding limits, code requirements, accountability, checklist
- `engineering/07-ai-agent-skills-and-workflows.md`: workflow — agents, 12-stage workflow and tracks, coding rules, TDD, debugging, review, enforcement
- `engineering/12-ai-agent-instructions-and-permissions.md`: instruction files, verified tool compatibility, permission tiers
- `engineering/13-ai-prompt-examples.md`: prompt examples
- `engineering/08-ai-agent-skills.md`: skills — what a skill is, evaluating third-party skills, approved registry, organization skills
- `engineering/01-coding-standards.md` §9: Reuse before creating, no unnecessary code, consistency
- `engineering/03-testing-guidelines.md` §11: AI-assisted TDD, generated test validation, regression tests, independent verification
- `engineering/04-code-review.md` §9: reviewing AI-generated changes — two perspectives, complete diff, human approval
- `project-management/01-development-lifecycle.md` §14: AI-assisted requirement analysis, specifications and planning
- `project-management/02-task-management.md` §14: Preparing AI-ready tasks

## Rule language

- **MUST / MUST NOT:** Required. A violation blocks merge or release unless an approved exception exists.
- **SHOULD / SHOULD NOT:** Default practice. Deviations need a clear reason in the PR or architecture decision record.
- **MAY:** Optional, based on project needs.

## Project tailoring

Create a project-level `docs/` directory for business-specific architecture, domain glossary, ER diagrams, API contracts, deployment runbooks and Architecture Decision Records (ADRs). This handbook is the baseline; it does not replace project-specific requirements.

## Changelog

| Version | Date | Summary |
|---|---|---|
| 1.7.2 | 2026-12-16 | Corrections: Claude Code native `AGENTS.md` support and version notes; Devin Desktop (formerly Windsurf) with `.devin/rules/` and legacy paths; GitHub Copilot instruction support and precedence per surface; commitlint `subject-case` explanation and config matched to actual behavior; final checklists in project standards, security and code review; AI agent workflows split into workflows (07), instructions and permissions (12) and prompt examples (13); `validate:docs` checks titles, final checklists and document length |
| 1.7.1 | 2026-12-16 | Corrections: accessibility heading rule vs WCAG levels, large-text threshold, axe impact ratings; NestJS `ValidationPipe` 400 vs 422; server-only API base URL; GitHub Copilot instruction files per surface |
| 1.7 | 2026-12-16 | Full review: AI instruction hierarchy and task reading guide; tool compatibility verified against vendor docs; agent skills split into their own document; new documents for transactions and concurrency, integrations and background jobs, file and media handling, observability, performance and scalability, accessibility, documentation standards; ESLint vs TypeScript responsibilities, commitlint rules and Husky 9 hooks corrected; metadata on every document; `validate:docs` script |
| 1.6 | 2026-12-16 | Using the handbook with AI coding tools: guideline index, starter AGENTS.md, tool pointer files; Windsurf in tool table; downloadable Markdown archive |
| 1.5 | 2026-12-16 | AI-assisted engineering: new agent skills and workflows guide; expanded AI policy; AI rules in coding, testing, code review, lifecycle and task management |
| 1.4 | 2025-12-15 | Project management integrated; cross-links, unified DoD, hotfix and release gates |
| 1.3 | 2025-12-15 | ESLint, Prettier, Husky, lint-staged, commitlint and commit message examples |
| 1.2 | 2025-12-15 | Public pages guide: SEO, GEO and AEO for unauthenticated routes |
| 1.1 | 2025-12-15 | OWASP ASVS baseline, WCAG 2.2 AA target, API error format note, SSRF guidance, handbook metadata |
| 1.0 | — | Initial handbook |

## Known gaps

These topics are not yet covered by a dedicated standard. Until they are, record project decisions in ADRs:

- Internationalization and localization.
- Infrastructure as code and container standards.
- Feature flag lifecycle beyond release use (`project-management/03-deployment-workflow.md` §11 covers release use).
- Data privacy operations (data subject requests, retention schedules) beyond the security baseline.
- Mobile applications.

## Definition of done

The **canonical checklist** for tasks and deliverables is in `project-management/02-task-management.md` (§10). Use this summary for pull requests and day-to-day work:

- [ ] Acceptance criteria are met.
- [ ] Code follows approved architecture and engineering standards (`frontend/`, `backend/`, `database/`, `engineering/`).
- [ ] Validation, authorization and error handling are implemented.
- [ ] Relevant automated tests pass (`engineering/03-testing-guidelines.md`).
- [ ] Lint, type-check and build pass locally (Husky) and in CI (`engineering/06-eslint-prettier-husky-git.md`).
- [ ] Commits follow Conventional Commits (commitlint).
- [ ] Code review is approved by a human (`engineering/04-code-review.md`).
- [ ] AI-assisted changes meet `engineering/05-ai-development.md` when applicable.
- [ ] API, database and technical documentation are updated where affected.
- [ ] Public/indexable routes meet `frontend/06-public-pages-seo-geo-aeo.md` when applicable.
- [ ] QA/UAT evidence is recorded when the release process requires it (`project-management/01-development-lifecycle.md`).
- [ ] Production releases meet pre-deploy and security gates (`project-management/03-deployment-workflow.md`, `engineering/02-security-guidelines.md` §13).
- [ ] Deployment, migration and rollback impact is understood.
