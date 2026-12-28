# Project Management 02. Task Management

> **Status:** Standard · **Applies to:** All projects · **Owner:** Delivery lead · **Last reviewed:** 2026-12-16
>
> **Related:** `project-management/01-development-lifecycle.md`, `engineering/04-code-review.md`

## 1. Purpose

This document defines how work is created, prioritized, estimated, assigned, tracked, reviewed and completed. The rules apply to features, bugs, technical debt, research and operational work.

The handbook **Definition of Done** in `README.md` summarizes §10 below; use §10 as the authoritative task closure checklist.

## 2. Work item hierarchy

Use the following hierarchy where supported by the team's project tool:

```text
Project
  └── Epic
       └── Feature / User Story
            └── Task / Subtask
                 └── Checklist items
```

Use the smallest useful hierarchy. Do not create multiple layers for simple work.

## 3. Required task fields

Every task MUST include:

| Field | Requirement |
|---|---|
| Title | Short and action-oriented |
| Type | Feature, bug, task, research, technical debt or operational |
| Description | Business need and expected behavior |
| Acceptance criteria | Observable conditions for completion |
| Priority | Agreed priority level |
| Owner | One directly responsible person |
| Estimate | Effort estimate and unit |
| Dependencies | Blocking or related work |
| Component | Frontend, backend, database, DevOps, QA or other |
| Status | Current workflow state |
| Due date | Required only when there is a real deadline |
| References | Designs, API contracts, documents or related tasks |

Tasks MUST NOT be assigned without enough information for the owner to understand the expected outcome. If details are unknown, create a research/spike task.

## 4. Task description template

```md
## Objective
What outcome is required and why?

## Background
Relevant business and technical context.

## Scope
Included:
- ...

Not included:
- ...

## Acceptance Criteria
- [ ] Given ..., when ..., then ...
- [ ] ...

## Technical Notes
Frontend:
Backend:
Database:
API / Integrations:
Security / Permissions:

## Dependencies
- ...

## Testing
- ...

## References
- ...
```

## 5. User story and acceptance criteria

Write stories from the user's or system actor's point of view when useful.

Example:

> As an administrator, I want to invite a team member so that the member can access the workspace with the correct role.

Acceptance criteria MUST be testable and specific. Avoid statements such as "works properly", "user-friendly" or "fully secure" without measurable detail.

For complex workflows, use Given/When/Then:

```text
Given an administrator has permission to invite users
When they submit a valid invitation
Then an invitation is created and a notification is queued
```

## 6. Priority

Use one priority scale consistently.

| Priority | Meaning | Handling |
|---|---|---|
| P0 — Critical | Production outage, active security issue or severe data loss | Immediate response |
| P1 — High | Major business workflow blocked or serious defect | Schedule urgently |
| P2 — Normal | Important planned feature or standard defect | Normal sprint/queue |
| P3 — Low | Minor improvement or non-urgent work | Schedule when capacity allows |

Priority is not the same as urgency asserted by a requester. The project owner or agreed triage owner confirms priority.

## 7. Estimation rules

- Estimate effort, not elapsed calendar time, unless the team explicitly uses time-based estimates.
- State the unit: hours, days or story points.
- Include implementation, tests, review fixes and documentation.
- Identify assumptions and unknowns.
- Split work that is too large or uncertain to estimate reliably.
- Use a research/spike task when discovery is needed.
- Do not convert story points into fixed hours without a team-calibrated method.
- Re-estimate when scope or technical assumptions materially change.

An estimate is a planning tool, not a guarantee. Communicate changes early.

## 8. Workflow statuses

Recommended workflow:

```text
Backlog
   |
   v
Ready
   |
   v
In Progress
   |
   v
Code Review (see `engineering/04-code-review.md`)
   |
   v
QA / Testing (see `engineering/03-testing-guidelines.md`)
   |
   v
Ready for UAT (when required)
   |
   v
Done
```

Additional states:
- **Blocked:** Work cannot proceed; a reason and blocker owner are required.
- **On Hold:** Work is intentionally paused by a decision.
- **Cancelled:** Work is no longer required; record the reason.

Define exact status transitions in the project tool. Do not move work to Done to make a dashboard look complete.

## 9. Definition of Ready

A task is Ready when:
- [ ] Objective and scope are clear.
- [ ] Acceptance criteria are testable.
- [ ] Required design/API/data details are available or tracked.
- [ ] Dependencies are identified.
- [ ] Owner and priority are assigned.
- [ ] Estimate or discovery plan exists.
- [ ] The task is small enough to complete and review.

## 10. Definition of Done

A task is Done only when:
- [ ] Acceptance criteria are met.
- [ ] Implementation follows architecture and standards (`02-system-architecture.md`, `frontend/`, `backend/`, `database/`, `engineering/`).
- [ ] Validation, authorization and error handling are implemented where applicable.
- [ ] Relevant automated tests pass (`engineering/03-testing-guidelines.md`).
- [ ] Lint, type-check and build pass; local Husky hooks and CI agree (`engineering/06-eslint-prettier-husky-git.md`).
- [ ] Commits on the task's branch follow Conventional Commits.
- [ ] Code review is approved (`engineering/04-code-review.md`).
- [ ] API, database and technical documentation are updated.
- [ ] AI-generated or AI-assisted changes were verified per `engineering/05-ai-development.md` when applicable.
- [ ] Public/indexable frontend routes meet `frontend/06-public-pages-seo-geo-aeo.md` when applicable.
- [ ] QA/UAT evidence is recorded when required (`project-management/01-development-lifecycle.md`).
- [ ] No unresolved blocker or release-critical defect remains.
- [ ] Deployment is complete if deployment is part of the task scope (`project-management/03-deployment-workflow.md`).

If a task is merged but not deployed, use a separate release status or clearly state that it is implemented but not released.

## 11. Bug management

Every bug report SHOULD include:
- Summary and affected environment/version.
- Steps to reproduce.
- Expected result.
- Actual result.
- Frequency and impact.
- Screenshots, logs or request IDs with sensitive data removed.
- Severity and priority.
- Workaround, if known.

Severity describes impact; priority describes order of work. Do not use them interchangeably.

## 12. Sprint or flow management

For sprint-based teams:
- Set a sprint goal.
- Select work based on capacity and priority.
- Confirm dependencies before commitment.
- Review progress and blockers during the sprint.
- Demonstrate completed work.
- Review unfinished work and update estimates/backlog.
- Hold a retrospective and assign improvement actions.

For continuous-flow teams:
- Set work-in-progress limits.
- Pull Ready work based on priority and capacity.
- Track cycle time and blocked time.
- Review aging tasks and bottlenecks.

Do not run both methods inconsistently; document the team's chosen delivery model.

## 13. Communication rules

- Owners MUST update task status when work meaningfully changes.
- Blockers MUST be raised promptly with impact and required decision.
- Scope changes MUST be recorded in the task.
- Decisions made in chat or meetings that affect scope or architecture MUST be added to the relevant work item or ADR.
- Avoid status updates that only say "working on it"; state progress, next step and blocker.

## 14. Preparing AI-ready tasks

An **AI-ready task** is a task that a developer can hand to an AI coding agent with a good chance of a correct, reviewable result. The same qualities make tasks easier for people too. The agent workflow is in `engineering/07-ai-agent-skills-and-workflows.md` §3.

A task assigned for AI-assisted implementation MUST meet the Definition of Ready (§9) and SHOULD also have:

| Element | What to provide |
|---|---|
| Clear scope | What is included and, explicitly, what is not. One outcome per task |
| Context | Links to the spec, designs, API contract, ADRs and relevant `GLOSSARY.md` terms. Name the modules or features involved and an existing example to follow |
| Acceptance criteria | Testable, preferably Given/When/Then, including permission and error cases |
| Dependencies | Tasks that must be finished first ("blocked by"), and tasks this one blocks |
| Constraints | No new dependencies, files or areas not to touch, performance or security limits |
| Test expectations | Test level and seams, and whether TDD is expected |
| Size | Small enough for one focused session and one reviewable PR |
| Workflow track | Full, Standard or Small (`engineering/07-ai-agent-skills-and-workflows.md` §3.2) |

Rules:
- Tasks MUST NOT contain secrets, credentials or real customer data. Use sanitized examples and request IDs.
- Large features SHOULD be split into vertical slices: each task delivers a thin, working path through UI, API, database and tests that can be shown on its own.
- Preparatory refactoring SHOULD be a separate task that comes first.
- AI-generated tasks MUST be reviewed by the task owner or technical lead before they are marked Ready.
- If an agent finds during work that the task is unclear or larger than described, the developer updates the task (§13) before continuing.

Add this to the task description template (§4) when the task is AI-ready:

```md
## AI Context
Workflow track: Full / Standard / Small
Read first: AGENTS.md, <spec link>, <ADR links>
Follow the pattern in: <existing module or component>
Do not change: <areas out of scope>
Blocked by: <task IDs>
Test expectations: <seams, levels, TDD yes/no>
```

## 15. Task management checklist

- [ ] Task has a clear objective and scope.
- [ ] Acceptance criteria are testable.
- [ ] Priority and owner are assigned.
- [ ] Estimate and assumptions are recorded.
- [ ] Dependencies are visible.
- [ ] Status reflects actual progress.
- [ ] Blockers have owners.
- [ ] Definition of Done is met before closure.
- [ ] Decisions and scope changes are documented.
- [ ] Tasks intended for AI-assisted implementation meet the AI-ready rules (§14).
