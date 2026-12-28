# Project Management 01. Development Lifecycle

> **Status:** Standard · **Applies to:** All projects · **Owner:** Delivery lead with technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `project-management/02-task-management.md`, `project-management/03-deployment-workflow.md`, `01-project-standards.md`

## 1. Purpose

This document defines the standard lifecycle for planning, building, validating, releasing and maintaining an application. Every project MUST use these stages or document an approved variation.

The lifecycle is iterative. Teams may revisit earlier stages when requirements, risks or technical findings change.

This document complements `01-project-standards.md` (kickoff and quality gates) and links to technical standards under `frontend/`, `backend/`, `database/` and `engineering/`.

## 2. Lifecycle overview

```text
Discovery
   |
   v
Requirements & Scope
   |
   v
Planning & Estimation
   |
   v
Architecture & Design
   |
   v
Project Foundation
   |
   v
Implementation
   |
   v
Testing & QA
   |
   v
UAT / Acceptance
   |
   v
Production Release
   |
   v
Monitoring & Maintenance
```

## 3. Stage 1 — Discovery

### Activities
- Understand the business problem and expected outcomes.
- Identify users, stakeholders and decision-makers.
- Review existing systems, integrations and constraints.
- Identify risks, assumptions and unknowns.
- Confirm whether the project is new development, an extension or a migration.

### Required outputs
- Project brief.
- Initial scope and out-of-scope list.
- Stakeholder list.
- Initial risks and assumptions.
- Open questions requiring decisions.

### Exit criteria
The business problem, target users and expected outcomes are understood and accepted by the project owner.

## 4. Stage 2 — Requirements and scope

### Activities
- Define functional requirements and user workflows.
- Define non-functional requirements: performance, availability, security, accessibility, scalability and compliance.
- Define roles, permissions and data ownership.
- Identify integrations, reports, notifications and background jobs.
- Define acceptance criteria for major features.
- Prioritize requirements.

### Required outputs
- Requirements document or backlog.
- User stories/use cases.
- Acceptance criteria.
- Initial data and integration requirements.
- Non-functional requirements.
- Scope and exclusions.

### Exit criteria
Requirements are reviewed, priorities are agreed and major ambiguities are recorded as decisions or open questions.

## 5. Stage 3 — Planning and estimation

### Activities
- Break scope into epics, features and tasks.
- Identify dependencies and critical-path work.
- Estimate frontend, backend, database, QA, DevOps and review effort.
- Assign owners and identify required skills.
- Define milestones and release targets.
- Include time for testing, rework, documentation and deployment.

### Required outputs
- Project backlog.
- Milestone plan.
- Estimates and assumptions.
- Dependency list.
- Resource/ownership plan.
- Initial delivery risks.

### Exit criteria
The team understands the planned work, ownership, dependencies and delivery assumptions. Estimates are not treated as guarantees when scope or unknowns remain.

## 6. Stage 4 — Architecture and design

### Activities
- Select and document the technology stack.
- Define frontend, backend and database boundaries.
- Design modules, API contracts and data model.
- Define authentication, authorization and tenancy.
- Decide on integrations, queues, caching and file storage where needed.
- Define environments, CI/CD, monitoring and backup approach.
- Record significant choices as ADRs.

### Required outputs
- System architecture diagram.
- Folder and module structure.
- Database ER diagram/schema proposal.
- API contract/OpenAPI outline.
- Security and access model.
- ADRs for material decisions.
- Deployment approach.

### Exit criteria
The technical design is reviewed by the technical owner. High-risk design questions have decisions or explicit investigation tasks.

## 7. Stage 5 — Project foundation

### Activities
- Create repositories and branch protections.
- Set up Next.js and NestJS applications.
- Configure TypeScript, ESLint, Prettier, tests and Git hooks (Husky, lint-staged, commitlint) per `engineering/06-eslint-prettier-husky-git.md`.
- Set up environment configuration and secrets handling.
- Configure database connectivity and migration tooling.
- Create shared error handling, logging and health checks.
- Set up CI checks and development/staging environments.

### Required outputs
- Running application skeleton.
- Documented local setup.
- `.env.example` files.
- CI pipeline.
- Initial database migration.
- Basic health endpoint and logging.
- Agreed folder structure.
- Husky `pre-commit` and `commit-msg` hooks enforcing lint/format and Conventional Commits.

### Exit criteria
A developer can set up the project using documentation, run the applications, pass baseline CI checks and create commits that pass local Git hooks.

## 8. Stage 6 — Implementation

### Activities
- Deliver features in small, reviewable increments.
- Follow the frontend, backend, database and engineering standards.
- Keep tasks updated and communicate blockers early.
- Add tests with the implementation.
- Update API, schema and technical documentation as changes occur.
- Review integration points continuously.
- Open pull requests per `engineering/04-code-review.md`; use Conventional Commits on every commit.

### Required outputs
- Working features.
- Automated tests.
- Reviewed migrations.
- Updated API and technical documentation.
- Completed tasks with acceptance evidence.

### Exit criteria
Feature acceptance criteria are met, required reviews are complete and changes pass the defined quality checks.

## 9. Stage 7 — Testing and QA

### Activities
- Run unit, integration, API and E2E tests based on risk.
- Verify role and resource permissions.
- Test validation, error handling and edge cases.
- Perform regression testing.
- Verify supported browsers/devices and **WCAG 2.2 AA** where applicable (`frontend/03-component-guidelines.md`).
- Review performance and security requirements against the project's OWASP ASVS level (`engineering/02-security-guidelines.md`).
- Record defects with severity and reproduction steps.

### Required outputs
- Test results.
- Defect list and severity.
- Regression evidence.
- Security/performance findings where applicable.
- QA sign-off or documented exceptions.

### Exit criteria
No open release-blocking defects remain. Accepted known issues have an owner, impact statement and approval.

## 10. Stage 8 — UAT and acceptance

### Activities
- Deploy the release candidate to the agreed UAT environment.
- Provide test accounts and scenarios using safe test data.
- Validate business workflows with designated users.
- Record feedback and defects.
- Confirm acceptance criteria and outstanding limitations.

### Required outputs
- UAT scenarios/results.
- Accepted defects or change requests.
- Business acceptance approval.

### Exit criteria
The designated business owner accepts the release or records a clear decision to defer it.

## 11. Stage 9 — Production release

### Activities
- Follow `project-management/03-deployment-workflow.md` (standard or hotfix path).
- Confirm release scope and version (semver or project tagging policy).
- Review migrations and backward compatibility (`database/03-migrations-and-indexing.md`).
- Verify environment variables and secrets.
- Confirm backup and rollback/forward-fix plans.
- Confirm **security release gate**: no unresolved critical vulnerability or authorization bypass (`engineering/02-security-guidelines.md` §13).
- For public marketing launches, verify SEO/GEO/AEO checklist (`frontend/06-public-pages-seo-geo-aeo.md`).
- Deploy through the approved pipeline.
- Run smoke tests and verify critical workflows.
- Monitor logs, metrics and errors after release.

### Required outputs
- Release notes.
- Deployment record.
- Migration record.
- Smoke-test results.
- Rollback or recovery instructions.
- Release approval.

### Exit criteria
The release is deployed, critical workflows work and monitoring shows no unresolved release-blocking issue.

## 12. Stage 10 — Monitoring and maintenance

### Activities
- Monitor availability, latency, error rates and background jobs.
- Review user feedback and support issues.
- Apply security and dependency updates.
- Maintain backups and test restores.
- Plan technical debt and performance improvements.
- Review incidents and capture lessons learned.

### Required outputs
- Operational dashboards/alerts.
- Incident records.
- Maintenance backlog.
- Backup and restore evidence.
- Periodic technical review.

### Exit criteria
There is a named owner for ongoing support, monitoring and maintenance.

## 13. Change control

When scope, timeline, budget or architecture changes:
1. Describe the requested change.
2. Identify business value and urgency.
3. Estimate effort and dependencies.
4. Assess security, data and operational impact.
5. Identify what must be delayed or removed.
6. Obtain approval from the appropriate owner.
7. Update scope, backlog and documentation.

Do not silently add material scope while keeping the original estimate and deadline unchanged.

## 14. AI-assisted lifecycle activities

AI MAY support every stage, but each stage's outputs and exit criteria stay the same, and people remain the decision-makers. The agent workflow is in `engineering/07-ai-agent-skills-and-workflows.md` §3; the usage policy is in `engineering/05-ai-development.md`.

### 14.1 Requirement analysis (Stages 1–2)

AI MAY be used to:
- Interview the product owner or developer about a feature to uncover missing business rules, roles, permissions, edge cases and non-functional requirements.
- Turn meeting notes into draft user stories and Given/When/Then acceptance criteria.
- Check requirements against the domain glossary (`GLOSSARY.md`) and flag inconsistent terms.

Rules:
- AI-drafted requirements MUST be reviewed and accepted by the project owner before they are treated as requirements.
- Assumptions made by AI MUST be listed and confirmed or turned into open questions.
- Client material MUST be shared only with approved tools (`engineering/05-ai-development.md` §4).

### 14.2 Specification generation (Stages 3–4)

AI MAY draft technical specifications, API contracts, database change proposals, test scenarios and ADR drafts, after investigating the existing codebase.

Rules:
- The technical owner MUST review and approve AI-drafted specifications, architecture changes and schema proposals before implementation (`engineering/07-ai-agent-skills-and-workflows.md` §5).
- Significant decisions MUST be recorded as ADRs by a person who understands and agrees with them.
- Specifications SHOULD be stored in the issue tracker or project `docs/`, linked from the tasks they produce.

### 14.3 Planning and implementation planning (Stages 3 and 6)

AI MAY break an approved specification into tasks, propose dependencies and estimate relative size, and draft a step-by-step implementation plan per task.

Rules:
- AI-generated tasks MUST meet the AI-ready task rules in `project-management/02-task-management.md` §14 and be reviewed before they enter the backlog as Ready.
- AI estimates are input only; the team owns estimates.
- For each task, the implementation plan (files or modules, reuse, test seams, order) SHOULD be approved before the agent writes code.
- Implementation, testing, review and release follow the normal stages and gates. AI does not shorten QA, UAT or release approval.

## 15. Project stage review checklist

- [ ] Each stage has an owner.
- [ ] Required outputs are recorded.
- [ ] Exit criteria are met before proceeding.
- [ ] Risks and assumptions are visible.
- [ ] Scope changes are approved.
- [ ] Technical decisions are documented.
- [ ] Testing and deployment work are included in estimates.
- [ ] Release path is defined (`project-management/03-deployment-workflow.md`).
- [ ] Business and technical acceptance are recorded.
- [ ] AI-drafted requirements, specifications and plans were reviewed and approved by their owners (§14).
