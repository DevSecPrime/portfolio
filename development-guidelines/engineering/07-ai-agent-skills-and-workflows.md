# Engineering 07. AI Agent Workflows

> **Status:** Standard · **Applies to:** AI tools, all code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/05-ai-development.md`, `engineering/12-ai-agent-instructions-and-permissions.md`, `engineering/13-ai-prompt-examples.md`, `engineering/08-ai-agent-skills.md`, `03-ai-tool-setup.md`

## 1. Purpose and scope

This document defines how the team works with AI coding agents. Instruction files, tool compatibility and agent permissions are in `engineering/12-ai-agent-instructions-and-permissions.md`, prompt examples are in `engineering/13-ai-prompt-examples.md`, and reusable agent skills are in `engineering/08-ai-agent-skills.md`. It turns the AI policy in `engineering/05-ai-development.md` into a repeatable workflow that every developer can follow, whichever AI tool they use.

The goal is not to encourage uncontrolled "vibe coding". AI should speed up delivery while the team keeps the fundamentals: clear requirements, proper architecture, reusable code, small steps, tests, security, code review and human accountability.

How this document relates to the rest of the handbook:

| Topic | Canonical document |
|---|---|
| AI usage policy, data rules, accountability, AI checklist | `engineering/05-ai-development.md` |
| Setup: instruction hierarchy, which documents to read per task, tool pointer files | `03-ai-tool-setup.md` |
| Agent workflow, coding, TDD, debugging and review rules for agents | This document |
| Instruction files, tool compatibility, permission tiers | `engineering/12-ai-agent-instructions-and-permissions.md` |
| Prompt examples | `engineering/13-ai-prompt-examples.md` |
| Agent skills: installing, evaluating, registry, organization skills | `engineering/08-ai-agent-skills.md` |
| Coding rules (apply to all code, AI-generated or not) | `engineering/01-coding-standards.md` |
| Security controls | `engineering/02-security-guidelines.md` |
| Testing, TDD and CI | `engineering/03-testing-guidelines.md` |
| Pull requests and review | `engineering/04-code-review.md` |
| Lifecycle and task preparation | `project-management/01-development-lifecycle.md`, `project-management/02-task-management.md` |

When two documents seem to disagree, the canonical document wins. Report the conflict so it can be fixed.

## 2. AI coding agents

### 2.1 What an AI coding agent is

An **AI coding agent** is an AI tool that can act inside your development environment, not just answer questions. Depending on the tool and its configuration, an agent can:

- Read and search files in the repository.
- Create, edit and delete files.
- Run terminal commands: install packages, run tests, run migrations, call Git.
- Use a browser or other tools: fetch documentation, drive a local app, call APIs through connectors (for example MCP servers).
- Work through multi-step tasks with little input: plan, edit, run checks, fix failures and repeat.

### 2.2 Agents compared with chat assistants

| | Chat assistant | Coding agent |
|---|---|---|
| Context | Only what you paste | Can read the repository and run tools |
| Output | Text and code snippets you copy | Direct file changes, commands, commits |
| Feedback loop | You run the code | Agent can run type-check, tests and build itself |
| Risk | Wrong advice | Wrong advice **plus** real side effects (deleted files, changed data, leaked secrets) |
| Control needed | Review the answer | Review the answer, the diff **and** every action it was allowed to take |

Because agents act, they need permissions, boundaries and approval points. The rules in `engineering/12-ai-agent-instructions-and-permissions.md` §5 apply to every agent.

### 2.3 Capabilities and limitations

- Agents **do not know your project** beyond what they read in the session and what instruction files tell them.
- Agents **may invent** APIs, package options, file paths and test results. Verify every claim that matters.
- Agents **follow the patterns they see**. A messy area of the codebase produces messy changes. Point agents at good examples.
- Agents **lose context** in long sessions. Large tasks MUST be split (§5).
- Agent capabilities differ by tool, version, plan and configuration. Do not assume one tool supports what another does. Check the tool's own documentation.

### 2.4 Human approval points

Regardless of tool, a human MUST approve:

1. The plan or specification before a non-trivial implementation starts (§3).
2. Any action that is destructive, irreversible or touches shared environments (`engineering/12-ai-agent-instructions-and-permissions.md` §5).
3. The final diff before it is pushed for review.
4. Merge and production deployment (`project-management/03-deployment-workflow.md`).

## 3. Standard AI development workflow

### 3.1 The full workflow

| # | Stage | Output | Typical skill (optional, see `engineering/08-ai-agent-skills.md`) |
|---|---|---|---|
| 1 | Requirement clarification | Confirmed goal, rules, roles, edge cases, acceptance criteria (§4) | `grill-with-docs`, `requirement-analysis` |
| 2 | Existing codebase investigation | List of affected modules, reusable code, current patterns, constraints | `research` |
| 3 | Technical specification | Spec with scope, decisions and out-of-scope (§5) | `to-spec`, `technical-specification` |
| 4 | Architecture and database impact | Module boundaries, API contract, schema and migration plan, ADR if needed | `codebase-design`, `database-design` |
| 5 | Task breakdown | Small vertical tasks with acceptance criteria and dependencies | `to-tickets` |
| 6 | Implementation planning | Ordered steps for the current task, files to touch, test seams | — |
| 7 | Incremental implementation | Small commits, each passing type-check and relevant tests | `implement`, `tdd` |
| 8 | Automated testing | Tests for acceptance criteria, edge cases and regressions; full suite green | `tdd` |
| 9 | Code review | AI self-review on two axes, then human review (§10) | `code-review`, `pr` |
| 10 | Documentation updates | API docs, ADRs, `GLOSSARY.md`, `AGENTS.md`, README as affected | `documentation` |
| 11 | Human approval | Approved PR | — |
| 12 | Deployment | Released through the pipeline, never by an agent directly to production | — |

### 3.2 Choosing the workflow size

Not every change needs all twelve stages. Pick the track by risk, not by how easy the change looks.

| Track | Use for | Mandatory stages |
|---|---|---|
| **Full** | New features, cross-module changes, schema changes, authentication/authorization, payments, personal data, public API changes, anything touching more than one app | All 12. Stages 3–5 produce written artifacts linked from the task |
| **Standard** | Contained change in one module with clear acceptance criteria and no schema or permission change | 1 (short), 2, 6, 7, 8, 9, 10 if affected, 11, 12 |
| **Small** | Copy changes, styling, small bug with known cause, dependency patch, test-only change | 2 (look before editing), 7, 8 (run affected tests), 9, 11, 12 |

Rules:
- Any change that touches authentication, authorization, payments, personal data, database schema or production infrastructure MUST use the Full track, however small it looks.
- If the agent discovers during work that the change is bigger than the chosen track, it MUST stop and say so. Move to the larger track; do not keep going.
- Stages 9, 11 and 12 are never skipped.

## 4. Requirement clarification

AI MUST NOT start implementation while requirements are unclear.

Before writing code on a Full or Standard track task, the agent SHOULD:

- Restate the goal in one or two sentences and confirm it.
- List its assumptions explicitly, so the developer can correct them.
- Identify missing business rules (for example: "What happens to pending invitations when the inviter is removed?").
- Identify edge cases: empty states, limits, duplicates, concurrency, time zones, partial failures.
- Clarify user roles and permissions: who can do it, on whose data, in which tenant.
- Confirm acceptance criteria in observable terms (Given/When/Then where helpful).
- Check terms against `GLOSSARY.md` and flag conflicts.

Avoid unnecessary questions:
- Do not ask what the code, task or documentation already answers. Investigate first, then ask.
- Ask one focused question at a time, or a short numbered list, and lead with a recommended answer.
- When the task already has clear acceptance criteria and the change is on the Small track, state assumptions and proceed.

Unresolved questions that block the work MUST be recorded on the task (`project-management/02-task-management.md` §13), not left only in the chat.

## 5. Specification and task generation

### 5.1 Technical specification

For Full track work, the agent drafts and the developer approves a specification that contains:

1. **Problem** from the user's point of view.
2. **Solution** summary.
3. **User stories / acceptance criteria**, testable and numbered.
4. **Architecture changes:** modules added or changed, new boundaries, why existing modules are not enough.
5. **Database changes:** tables, columns, constraints, indexes, migration and backfill plan, rollback or forward-fix approach (`database/03-migrations-and-indexing.md`).
6. **API contracts:** endpoints, request/response DTOs, status codes, errors, pagination, auth (`backend/03-api-guidelines.md`).
7. **Security and permissions:** roles, ownership checks, tenant scope, sensitive data.
8. **Testing scenarios:** which seams are tested, at which level, key edge and failure cases (`engineering/03-testing-guidelines.md`).
9. **Out of scope.**
10. **Open questions and decisions** (ADR candidates).

Specs SHOULD describe modules and contracts, not exact file paths or full code, because those change during implementation.

### 5.2 Tasks

Generated tasks MUST follow the task rules and the AI-ready task rules in `project-management/02-task-management.md` §14. In particular, every generated task:

- MUST have testable acceptance criteria.
- MUST list its dependencies ("blocked by").
- SHOULD be a **vertical slice**: a narrow path through UI, API, database and tests that can be demonstrated on its own.
- SHOULD be small enough for one focused agent session and one reviewable PR.
- SHOULD put preparatory refactoring ("make the change easy") in its own task first.

Wide mechanical changes (renaming a shared column or type) SHOULD use **expand → migrate → contract**: add the new form beside the old, move callers in batches, then remove the old form.

### 5.3 Implementation plan

Before editing code on a task, the agent SHOULD present a short plan: files or modules to change, existing code to reuse, test seams, and the order of steps. The developer approves it or corrects it. For the Small track, a one-line plan is enough.

## 6. AI-assisted coding rules

These rules apply to every AI-generated change. They add AI-specific behavior to `engineering/01-coding-standards.md`, which applies in full.

### 6.1 Mandatory rules

- AI MUST follow the existing project architecture and folder structure.
- AI MUST inspect existing code before creating new code: search for similar components, services, hooks, utilities, DTOs and modules.
- AI MUST reuse existing code when it fits. If it creates something similar to existing code, it MUST say why reuse was not possible.
- AI MUST NOT add a dependency without developer approval (`engineering/01-coding-standards.md` §7).
- AI MUST NOT add abstractions, options or extension points that the current requirement does not need.
- AI MUST keep each change small and reviewable. Target one task per PR.
- AI MUST NOT rewrite, reformat or "improve" unrelated code. Propose it as a separate task instead.
- AI MUST NOT invent APIs, configuration options or package capabilities. When unsure, it checks the installed version's types, source or official docs.
- AI MUST check framework and package versions in `package.json` / lockfile before using version-specific APIs.
- AI MUST keep strict TypeScript: no new `any`, no unsafe assertions, no `@ts-ignore` without a documented reason.
- AI MUST follow existing naming and formatting; the linter and formatter are the final authority.
- AI MUST update or add tests and update affected documentation in the same change.

### 6.2 Next.js considerations

- Check the installed Next.js version and its documentation before using routing, caching or rendering APIs. These change between major versions; training data is often outdated.
- Default to Server Components; add `"use client"` only where interactivity requires it (`frontend/01-nextjs-architecture.md`).
- Put code in the correct feature folder (`frontend/02-folder-structure.md`). Reuse shared UI components before creating new ones.
- Do not fetch data in client components when a server component or the existing data layer can do it (`frontend/05-api-integration.md`).
- Never expose secrets through `NEXT_PUBLIC_` variables or client bundles.
- Keep forms accessible and validated on the server as well as the client (`frontend/03-component-guidelines.md`).

### 6.3 NestJS considerations

- Keep controllers thin; business rules belong in services or domain logic (`backend/05-business-logic.md`).
- Respect module boundaries. Use a module's exported providers; do not import another module's internals (`backend/02-module-structure.md`).
- Every new endpoint MUST have DTO validation, authentication and authorization guards, and ownership/tenant checks (`backend/04-authentication.md`).
- Use the existing error format, logging and configuration patterns. Do not create a new pattern next to an existing one.
- Watch for circular module imports; do not hide them with `forwardRef` unless an ADR approves it.

### 6.4 TypeScript considerations

- Share types through the agreed contracts package or module rather than duplicating them.
- Validate external data at runtime (DTOs, Zod or the project's validator); types alone do not validate.
- Model finite states with unions or enums; avoid stringly-typed status fields.

### 6.5 Database considerations

- Schema changes MUST be generated as migrations with the project's tool and reviewed by a human before they run anywhere shared (`database/03-migrations-and-indexing.md`).
- AI MUST NOT edit a migration that has already been applied to a shared environment.
- Migrations on large or busy tables MUST consider locking, backfill strategy and backward compatibility with the currently deployed code.
- New queries SHOULD be checked for indexes and N+1 patterns. Use the query plan for queries on large tables.
- AI MUST NOT run migrations or data changes against staging or production (`engineering/12-ai-agent-instructions-and-permissions.md` §5).

## 7. Test-driven development with AI

### 7.1 Red → Green → Refactor

1. **Red:** write one test for one behavior at an agreed seam. Run it. Confirm it fails for the expected reason.
2. **Green:** write the smallest code that makes it pass. Run it. Confirm it passes.
3. **Refactor:** improve the code without changing behavior. Run the tests again.
4. Repeat with the next behavior.

Work in vertical slices: one test, then its implementation, then the next test. Do not write all tests first and all code after.

### 7.2 When AI should use TDD

| Situation | Approach |
|---|---|
| Business rules, calculations, state transitions, validation, permission logic | TDD SHOULD be used |
| Bug fix | A failing regression test MUST be written first, where the bug can be reproduced in a test |
| API endpoint behavior | Tests at the API seam SHOULD be written first |
| UI layout or styling, prototypes, spikes | TDD MAY be skipped; add tests for the behavior that remains |
| Pure refactor | Existing tests MUST pass before and after; add characterization tests first if coverage is missing |

### 7.3 Rules for AI-generated tests

- Tests MUST verify the requirement or acceptance criterion, not repeat how the implementation works.
- Expected values MUST come from an independent source: the spec, a worked example, a known-good value. A test that recomputes the expected value with the same logic as the code proves nothing.
- Mocks MUST behave like the real dependency (use its types, documentation or recorded responses).
- The agent MUST show that a new test fails before the fix or feature (red) and passes after (green). Report the command and the result.
- Developers MUST check that tests are not weakened, skipped or deleted to make a change pass.

The detailed testing rules are in `engineering/03-testing-guidelines.md` §11.

## 8. AI-assisted debugging

AI MUST NOT change several files at random until a symptom disappears. Use this process:

1. **Reproduce.** Build a fast, repeatable signal that fails on this bug: a failing test, a `curl` script, a Playwright script. Run it and show the output. If the bug cannot be reproduced, stop and ask for evidence (logs, request IDs, steps, environment). Do not guess.
2. **Collect evidence.** Logs, stack traces, request/response pairs, recent commits, versions. Redact secrets and personal data before sharing (`engineering/05-ai-development.md` §4).
3. **Investigate the root cause.** Trace the failing path through the code. Narrow down with bisection (`git bisect`) or by minimizing the input.
4. **Form and test hypotheses.** State each hypothesis and the check that would confirm or reject it. Test one at a time. Remove temporary instrumentation afterwards.
5. **Fix minimally.** Change only what the root cause requires.
6. **Add a regression test** at the seam that catches this bug, and confirm it went from red to green.
7. **Validate.** Run the full relevant test suite and verify the original symptom manually where needed.

The PR for a bug fix MUST state the root cause, the evidence, and the regression test. "Changed X and it works now" is not a root cause.

## 9. Architecture and code quality

Agents speed up coding, and with it the growth of complexity. Keep design under control:

- **Module boundaries:** before changing code, the agent identifies which module owns the behavior and keeps the change there. Cross-module calls go through public interfaces.
- **Circular dependencies:** new imports MUST NOT create cycles. Use a dependency check in CI where available (for example `dependency-cruiser` or `madge`).
- **Duplicate logic:** before adding logic, search for existing implementations. Report duplicates found during work instead of silently adding another.
- **Complexity:** flag modules that are very large, have many reasons to change, or have shallow pass-through layers. Prefer "deep" modules: a lot of behavior behind a small, stable interface.
- **Correct layer:** business rules in the backend domain/service layer, not in controllers, React components or SQL triggers, unless an ADR says otherwise.
- **Avoid overengineering:** no generic frameworks, plugin systems or configuration for needs that do not exist yet.

Architecture improvements suggested by AI MUST be reviewed by the technical lead before implementation. Record accepted, significant decisions as ADRs. An architecture review (for example with `improve-codebase-architecture` or the prompt in `engineering/13-ai-prompt-examples.md` §2.5) produces **candidates for discussion**, not a refactor PR.

## 10. AI code review

Every change, AI-generated or not, goes through `engineering/04-code-review.md`. For AI-generated changes, the author SHOULD run an AI self-review before requesting human review, and the review MUST cover two separate perspectives:

1. **Engineering standards:** architecture and boundaries, security and authorization, maintainability, performance and queries, tests, and the rules in this handbook.
2. **Requirement compliance:** does the change actually do what the spec and acceptance criteria say? Is anything missing, extra or different from what was asked?

Rules:
- Review the **complete diff** against the base branch (`git diff --merge-base main`), including new untracked files, not only the final state of a few files.
- Run the two perspectives separately (separate prompts or sub-agents) so findings on one do not hide the other.
- AI review findings are input for the author, not approval. Human approval is still required.
- The author MUST resolve or explain each AI finding they decide not to fix.

## 11. AI usage accountability

**The developer who submits a change owns the code, whether it was written manually or generated by AI.**

**AI-generated code MUST meet exactly the same engineering, testing, security and review standards as manually written code.**

This restates `engineering/05-ai-development.md` §10, which is the canonical rule. In practice:
- "The AI wrote it" is never a reason to accept a defect, skip a test or bypass review.
- The author MUST be able to explain every line of their PR during review.
- Reviewers apply the same bar to all code and MAY ask the author to explain any part of it.

## 12. Enforcement

Rules are only useful if something checks them. Map each rule to a control:

| Rule | Level | How it is enforced |
|---|---|---|
| AI-generated code is reviewed by the developer before the PR | MUST | PR template AI section (`engineering/04-code-review.md` §6); reviewer asks the author to explain code |
| AI-generated code passes the required quality gates | MUST | CI: format, lint, type-check, tests, build; branch protection blocks merge on failure |
| Human approval before merge | MUST | Branch protection: at least one approving human review; agents cannot approve their own PRs |
| AI does not receive unapproved secrets or customer data | MUST | Approved tool list; secret scanning in CI and pre-commit; agent read deny rules for `.env` and key files; synthetic data only in dev |
| Destructive operations require explicit approval | MUST | Agent permission settings (ask-before-run, deny lists); no production credentials on developer or agent machines |
| No AI deployment to production | MUST | Deployment only through the pipeline with a protected production environment and required approver |
| Instruction files and skills are reviewed | MUST | `CODEOWNERS` for `AGENTS.md`, `CLAUDE.md`, `.agents/`; registry PRs |
| Tests not weakened to pass | MUST | Review checklist; CI flags new `.skip` / `.only`; coverage on changed files where configured |
| AI investigates existing code before proposing new architecture | SHOULD | Plan step in §3; reviewer checks the PR explains reuse decisions |
| Use the Full track for high-risk changes | MUST | Task template and PR template ask for the spec link; reviewer rejects missing spec |
| Developers use approved skills | MAY | Registry in `.agents/skills/README.md` (`engineering/08-ai-agent-skills.md` §2.6) |

Exceptions follow the handbook rule: a documented exception approved by the technical owner (`README.md`).

## 13. Checklists

### 13.1 Before starting with an agent

- [ ] Task has clear scope, acceptance criteria and dependencies (or the agent is asked to clarify first).
- [ ] Workflow track chosen (Full / Standard / Small) and justified by risk.
- [ ] Agent runs with the right permission tier; no production access.
- [ ] `AGENTS.md` and `GLOSSARY.md` are current for the affected area.

### 13.2 Before opening the PR

- [ ] Plan was approved (Full and Standard tracks).
- [ ] Existing code was reused where possible; new abstractions are justified.
- [ ] No unrelated changes, no new unapproved dependencies.
- [ ] Tests verify requirements; red → green shown for new behavior and bug fixes.
- [ ] Type-check, lint, tests and build pass locally.
- [ ] Two-perspective self-review done on the complete diff.
- [ ] Docs, ADRs, `GLOSSARY.md` and instruction files updated where affected.
- [ ] I understand and can explain every changed line.

### 13.3 Team maintenance (quarterly)

- [ ] Tool compatibility table (`engineering/12-ai-agent-instructions-and-permissions.md` §3) re-verified.
- [ ] Approved skills registry reviewed (`engineering/08-ai-agent-skills.md` §4).
- [ ] Recurring AI review findings turned into lint rules, tests, instruction updates or skills.
