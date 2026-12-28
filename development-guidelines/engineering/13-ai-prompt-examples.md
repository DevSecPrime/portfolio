# Engineering 13. AI Prompt Examples

> **Status:** Standard · **Applies to:** AI tools, all code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/07-ai-agent-skills-and-workflows.md`, `engineering/05-ai-development.md`, `engineering/04-code-review.md`

## 1. Purpose

Practical prompts for common agent tasks. They follow the workflow in `engineering/07-ai-agent-skills-and-workflows.md`, from which this document was split. The examples are illustrations, not mandatory templates.

## 2. Practical prompt examples

Prompts work best when they name the goal, the context to read, constraints, the expected process and the output. Adjust paths and names to your project.

### 2.1 Feature development (Next.js + NestJS)

```text
Feature: Workspace admins can invite team members by email (task PROJ-142).

Context:
- Read AGENTS.md, GLOSSARY.md (terms: Workspace, Member, Invitation) and docs/adr/.
- Acceptance criteria are in PROJ-142. Summarize them back before starting.
- Existing patterns: apps/api/src/modules/members (module), apps/web/src/features/members (UI).

Constraints:
- Only users with the workspace "admin" role can invite. Invitations expire after 7 days.
- Reuse the existing EmailService and the Dialog and Form components from packages/ui.
- No new dependencies. No changes outside the members module and feature folder without asking.

Process:
1. Investigate the code and list what you will reuse. Ask me only about real gaps.
2. Propose a plan: API contract (POST /workspaces/:id/invitations), DTOs, schema change,
   UI changes and test seams. Wait for my approval.
3. Implement test-first in vertical slices: API first, then UI.
4. Run typecheck, lint and the affected tests after each slice.

Output: a summary of changes, test results, and anything left open.
```

### 2.2 Bug fixing

```text
Bug (PROJ-207): On /orders, filtering by status "shipped" shows page 2 as empty
although the badge says 34 results. Happens in staging since release 1.8.0.

Evidence: the request is GET /api/orders?status=shipped&page=2&limit=20 and returns
{ items: [], total: 34 }. No errors in logs. Request ID: <redacted>.

Follow the debugging process in engineering/07-ai-agent-skills-and-workflows.md §8:
1. Reproduce with a failing API integration test in apps/api before changing code.
   Show me the test output.
2. Find the root cause. Check commits in apps/api/src/modules/orders since v1.8.0.
3. Propose the smallest fix and explain why it addresses the cause.
4. Keep the regression test, confirm red → green, and run the orders test suite.

Do not change frontend code unless the root cause is there. Do not touch other modules.
```

### 2.3 Database schema change

```text
Change: Customers can have several shipping addresses. Today there is one address
stored as columns on the customers table (about 2 million rows in production).

Read database/02-schema-design.md and database/03-migrations-and-indexing.md first.

Produce a proposal only. Do not generate or run migrations yet:
1. New table design (customer_addresses), constraints, indexes, "default address" rule.
2. Expand → migrate → contract plan that keeps the currently deployed API working:
   - migration 1: create table; backfill plan for 2M rows in batches
   - app change: write to both, read from new
   - later migration: drop old columns
3. Locking and runtime risk for each migration, and the rollback or forward-fix plan.
4. API and DTO changes in apps/api and affected screens in apps/web.
5. Tests needed at each step.

List assumptions and open questions at the end.
```

### 2.4 Code review

```text
Review the changes on this branch against main for PROJ-142 (team invitations).

Diff: git diff --merge-base main, plus untracked files. Review every file in it.

Do two separate reviews and report them separately:

A. Engineering standards. Check against engineering/01-coding-standards.md,
   02-security-guidelines.md, 03-testing-guidelines.md and backend/ and frontend/ docs:
   - authorization and workspace scoping on every new endpoint
   - DTO validation, error format, N+1 queries, missing indexes
   - reuse of existing components and services, unnecessary abstractions
   - test quality: do tests check requirements or just mirror the code?

B. Requirement compliance. For each acceptance criterion in PROJ-142, say whether it
   is met, partly met or missing, with the file and line as evidence. List anything
   implemented that was not asked for.

For each finding: severity (blocker / should fix / nit), location, why it matters,
suggested fix. Do not change any code.
```

### 2.5 Architecture review

```text
Review the architecture of apps/api/src/modules/billing. It has grown to about
40 files and changes there keep breaking invoices and subscriptions.

Read backend/01-nestjs-architecture.md, backend/02-module-structure.md,
backend/05-business-logic.md and docs/adr/ first.

Report, without changing code:
1. Current responsibilities and dependencies (which modules import billing and vice versa).
   Flag circular dependencies.
2. Duplicated logic and business rules in the wrong layer (controllers, entities, cron jobs).
3. The 3 most valuable improvement candidates. For each: problem, proposed module
   boundary and interface, how it would be tested, effort, risk, and what to do first.
4. What NOT to change, and why.

Keep proposals proportional: no new frameworks or generic plugin systems.
I will choose a candidate and we will turn it into a spec and an ADR.
```

## 3. Checklist

- [ ] The prompt states the goal and links the task or acceptance criteria.
- [ ] It names the context to read: `AGENTS.md`, `GLOSSARY.md`, ADRs and the relevant handbook documents.
- [ ] It states constraints: scope, reuse, no new dependencies, modules not to touch.
- [ ] It asks for a plan and waits for approval before larger changes.
- [ ] It asks for evidence: test output, red → green, the commands run.
- [ ] It contains no secrets, credentials or customer data.
