# 01. Project Standards

> **Status:** Standard · **Applies to:** All projects · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `02-system-architecture.md`, `project-management/01-development-lifecycle.md`, `engineering/06-eslint-prettier-husky-git.md`

## 1. Purpose

Set a consistent baseline for planning, building, operating and maintaining every application. These standards apply to developers, reviewers, technical leads and release owners.

## 2. Core engineering principles

### Reusable
- MUST reuse an existing approved component, utility or service when it meets the requirement.
- MUST keep reusable code independent of a specific business workflow.
- MUST keep domain rules inside the domain that owns them.
- MUST NOT create a shared abstraction for a single use case unless it removes meaningful complexity or protects an important boundary.

### Practical
- MUST choose the least complex solution that satisfies documented requirements.
- SHOULD use proven framework capabilities before adding third-party packages.
- MUST document material trade-offs for architecture, data, security and infrastructure decisions.
- MUST NOT optimize based on assumptions; measure before making performance changes.

### Enforceable
- MUST enable automated formatting, linting, type checking and tests.
- MUST protect the main branch with pull request and CI requirements.
- MUST define acceptance criteria for every feature or task.
- MUST block releases for unresolved critical security issues, failed required checks or unapproved destructive migrations.

## 3. Default technology baseline

| Concern | Default | Selection rule |
|---|---|---|
| Frontend | Next.js App Router + React + TypeScript | Use for web application UI and rendering |
| Backend | NestJS + TypeScript | Use for API and domain application services |
| Database | PostgreSQL | Default for relational business data |
| ORM | Prisma or TypeORM | Select one per project; document reason |
| API | REST + OpenAPI | Default unless a documented need supports another style |
| Styling | Tailwind CSS or approved design system | Select one consistent approach |
| Server state | TanStack Query where client fetching is needed | Do not duplicate server state in a global store |
| Client state | React state / Zustand | Use Redux Toolkit only for justified complex shared state |
| Validation | class-validator or Zod | Define one consistent server validation approach; document the choice in project kickoff (see note below) |
| Unit tests | Jest or Vitest | Align with framework and project setup |
| E2E | Playwright | Use for critical user journeys |
| Cache / queue | Redis when required | Add only for measured or architectural need |
| CI/CD | GitHub Actions or organization standard | Required checks MUST run on every PR |

Versions MUST be selected from currently supported stable releases at project kickoff. Record exact versions in package manifests and lockfiles. This handbook does not prescribe a version number because framework support changes.

**Server validation:** If the project uses **class-validator**, validate NestJS DTOs with `ValidationPipe` as shown in the backend guidelines. If the project uses **Zod**, document and implement NestJS integration explicitly (for example a Zod validation pipe or an approved wrapper). Do not mix both approaches for the same boundary without a documented reason.

**Test file naming:** In monorepos, document one suffix per package in the project README (for example `*.spec.ts` for the backend and `*.test.ts` for the frontend).

## 4. Project kickoff requirements

Before implementation begins, the project owner and technical lead MUST agree on:
- Business goals, users, scope and out-of-scope items.
- Functional and non-functional requirements.
- Expected traffic, data volume, availability and growth assumptions.
- Data classification and regulatory or contractual requirements.
- User roles, permissions and critical workflows.
- External integrations and ownership of credentials.
- Hosting, environments, deployment approach and budget constraints.
- Definition of done (`README.md` and `project-management/02-task-management.md` §10), testing approach and support ownership.
- Delivery model (sprint or flow) and lifecycle stages per `project-management/01-development-lifecycle.md`.

Unknowns MUST be recorded as assumptions, risks or open questions rather than silently treated as facts.

## 5. Repository and package management

- MUST use Git and a protected main branch.
- MUST commit the lockfile.
- MUST use the package manager selected for the repository consistently.
- MUST NOT mix npm, pnpm, Yarn or Bun lockfiles in one package without an approved migration plan.
- MUST pin runtime versions through `.nvmrc`, `.node-version`, Volta or an equivalent tool.
- MUST keep `.env` and secret files out of version control.
- MUST provide `.env.example` containing variable names and safe placeholders only.
- MUST configure **ESLint**, **Prettier**, **Husky**, **lint-staged** and **commitlint** per `engineering/06-eslint-prettier-husky-git.md` so commits are linted, formatted and message-checked before they are created.
- SHOULD use a monorepo only when shared code, coordinated releases or team workflow justify it.

For a monorepo, document workspace tooling, package boundaries, dependency direction and build/test commands.

## 6. Environment standards

Maintain separate development, staging and production environments.

| Environment | Purpose | Data |
|---|---|---|
| Development | Local implementation | Synthetic or approved masked data |
| Test / CI | Repeatable automated checks | Disposable fixtures |
| Staging | Release verification and UAT | Synthetic or masked data |
| Production | Live service | Real data with restricted access |

Rules:
- MUST keep credentials and infrastructure resources separated by environment.
- MUST validate required environment variables at application startup.
- MUST NOT use production credentials locally or in CI.
- MUST NOT copy production personal data into lower environments unless formally approved and safely masked.
- MUST document environment setup and required services.

## 7. Configuration and secrets

- Configuration MUST be read from environment variables or a managed configuration/secrets service.
- Secrets MUST NOT be committed, logged, placed in client bundles or included in screenshots.
- Secret access MUST follow least privilege.
- Secret rotation MUST be possible without code changes.
- Public frontend variables MUST be explicitly identified; in Next.js, `NEXT_PUBLIC_` variables are considered exposed to the browser.

## 8. Delivery and estimation

Every task MUST include the fields in `project-management/02-task-management.md` §3, including:
- Clear title and business outcome.
- Scope and acceptance criteria.
- Owner and priority.
- Estimate and dependencies.
- Testing expectations.
- UX/API/database impact where applicable.

Large work MUST be split into reviewable increments. Estimates SHOULD include implementation, tests, review fixes, documentation and deployment work.

## 9. Required project documentation

Each project MUST maintain:
- Project overview and local setup.
- System architecture and key data flows.
- Database schema / ER diagram.
- API contract or OpenAPI documentation.
- Authentication and authorization model.
- Environment variable reference.
- Deployment and rollback runbook.
- Operational monitoring and backup notes.
- ADRs for material technical decisions.
- `AGENTS.md` for AI coding tools (`03-ai-tool-setup.md` §5).

Layout and writing rules for project documentation: `engineering/11-documentation-standards.md`.

Products with a **public marketing or landing site** MUST also maintain a sitemap/robots strategy, indexable URL list and redirect rules, documented in project `docs/` per `frontend/06-public-pages-seo-geo-aeo.md`.

## 10. Project-level quality gates

A pull request MUST pass:
1. Formatting and lint checks.
2. Type checking.
3. Relevant unit and integration tests.
4. Build.
5. Security and dependency checks required by the project.
6. Review approval.

A release MUST additionally pass migration review, environment verification, smoke tests, backup/recovery checks appropriate to risk, and release approval.

## 11. Exceptions

An exception request MUST state:
- Rule being changed.
- Reason the rule cannot be followed.
- Alternative control.
- Risks and impact.
- Owner and expiry/review date.
- Approver.

Temporary exceptions MUST have an expiry date. A verbal approval is not sufficient; record the decision in the PR or ADR.

## 12. Project standards checklist

Use at project kickoff and review at each major release.

- [ ] Kickoff decisions in §4 are agreed and recorded; unknowns are listed as assumptions, risks or open questions.
- [ ] Technology choices and versions follow §3 and are recorded in manifests and lockfiles; deviations have an ADR.
- [ ] The main branch is protected, the lockfile is committed and the runtime version is pinned (§5).
- [ ] ESLint, Prettier, Husky, lint-staged and commitlint are configured (`engineering/06-eslint-prettier-husky-git.md`).
- [ ] Development, staging and production are separated; no production credentials or unmasked personal data outside production (§6).
- [ ] Secrets are in a managed store, `.env` files are ignored, `.env.example` has placeholders only (§5, §7).
- [ ] The required project documentation exists, including `AGENTS.md` (§9).
- [ ] CI runs the pull request quality gates in §10.
- [ ] Every exception is recorded with an approver and an expiry date (§11).
