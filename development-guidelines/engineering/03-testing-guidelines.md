# Engineering 03. Testing Guidelines

> **Status:** Standard · **Applies to:** All code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/01-coding-standards.md`, `frontend/07-accessibility.md`, `engineering/07-ai-agent-skills-and-workflows.md`

## 1. Purpose

Tests provide evidence that the application behaves as required and that changes do not break existing behavior. Testing is part of implementation, not a final optional phase.

## 2. Test levels

| Level | What it verifies | Typical tools |
|---|---|---|
| Unit | Small functions/classes in isolation | Jest / Vitest |
| Component | UI behavior and accessibility | Testing Library |
| Integration | Modules, repositories and database behavior | Jest + test database |
| API | HTTP contract, validation and authorization | Supertest |
| E2E | Complete user journeys | Playwright |
| Security | Abuse cases and access boundaries | Automated and manual tests |

Use the smallest test level that gives reliable confidence. Do not mock the behavior that the test is meant to verify.

## 3. Unit tests

- Test business rules, edge cases and error paths.
- Keep tests deterministic.
- Avoid testing private implementation details.
- Mock external systems at their boundaries.
- Use descriptive names that state behavior and expected outcome.
- Do not make unit tests depend on network or production services.

## 4. Integration tests

Integration tests SHOULD verify:
- Database queries and constraints.
- Transaction behavior.
- Module interactions.
- Authentication/authorization guards.
- External adapter behavior using controlled test doubles or provider sandboxes.

Use an isolated test database or disposable environment. Tests MUST clean up their data and MUST NOT point to production.

## 5. API tests

Cover:
- Valid request and expected response.
- Invalid body, query and route parameters.
- Authentication missing/invalid.
- Permission denied.
- Resource not found.
- Duplicate/conflict behavior.
- Pagination and sorting limits.
- Rate limit behavior where relevant.
- Error response contract.

## 6. E2E tests

Prioritize critical journeys such as:
- Sign in and sign out.
- Create/read/update workflows.
- Permission-restricted actions.
- Checkout/payment flows in a safe test mode.
- Important administrative workflows.

E2E tests SHOULD use stable selectors such as accessible roles and labels. Avoid brittle CSS selectors and arbitrary sleeps.

### 6.1 Accessibility testing

- UI changes that affect user-facing flows SHOULD include automated accessibility checks in CI where practical (for example `@axe-core/playwright`, `eslint-plugin-jsx-a11y`, or equivalent).
- Critical flows SHOULD be manually checked with keyboard-only navigation before release when automated coverage is incomplete.
- Accessibility regressions SHOULD be treated as product defects at the same severity as functional bugs for WCAG 2.2 AA–scoped surfaces.
- The testing layers and pass criteria are defined in `frontend/07-accessibility.md` §3.

## 7. Test data

- Use factories or fixtures with deterministic values.
- Do not use real personal data unless formally approved and protected.
- Avoid shared mutable test data between parallel tests.
- Keep test setup explicit.
- Ensure tests are repeatable locally and in CI.

## 8. Coverage

Do not use line coverage as the only quality measure. Prioritize critical business paths, authorization boundaries, data integrity and failure behavior.

Set project-specific coverage thresholds only after establishing a meaningful baseline. Coverage thresholds MUST NOT encourage low-value tests.

## 9. CI requirements

Every pull request MUST run the relevant:
- Formatting/lint checks (same commands as Husky `pre-commit` / `engineering/06-eslint-prettier-husky-git.md`).
- Type checks.
- Unit tests.
- Integration/API tests required for changed areas.
- Production build.
- Dependency/security checks required by policy.

Critical E2E suites SHOULD run on PRs or before release depending on execution cost and risk. Release pipelines MUST run smoke tests.

## 10. Flaky tests

- A flaky test MUST be investigated and fixed.
- Do not repeatedly rerun failures until they pass without understanding the cause.
- Quarantine only with an owner, tracking issue and expiry date.
- Do not let quarantined tests silently become permanent.

## 11. AI-assisted testing and TDD

AI can write tests quickly, but a fast test that checks the wrong thing is worse than no test: it gives false confidence. The agent workflow for TDD and debugging is in `engineering/07-ai-agent-skills-and-workflows.md` §7 and `engineering/07-ai-agent-skills-and-workflows.md` §8.

### 11.1 AI-assisted TDD

- Use Red → Green → Refactor: one failing test for one behavior, the smallest code to pass it, then refactor with tests green.
- Work in vertical slices (one test, then its implementation). Do not generate a large batch of tests first and the implementation after.
- Agree the test seams (the public interfaces to test at) before writing tests. Test behavior through those interfaces, not private methods or internal calls.
- TDD SHOULD be used for business rules, calculations, state transitions, validation and permission logic. It MAY be skipped for layout and styling, prototypes and spikes.

### 11.2 Validating generated tests

Before accepting AI-generated tests, the developer MUST check that:
- Each test maps to a requirement, acceptance criterion or known edge case.
- Expected values come from an independent source (the spec, a worked example, a known-good literal), not recomputed with the same logic as the code under test.
- Mocks behave like the real dependency (based on its types, documentation or recorded responses).
- Failure paths are covered: validation errors, 401/403, not found, conflicts, tenant boundaries.
- No existing test was deleted, skipped (`.skip`, `xit`), focused (`.only`) or weakened to make the change pass, unless the requirement changed and the PR explains it.

### 11.3 Regression testing

- Every bug fix MUST include a regression test that failed before the fix and passes after it, where the bug can be reproduced in an automated test. If it cannot, the PR MUST explain why and describe the manual verification.
- Place the regression test at the seam where the bug was observed (API test for an API bug, E2E for a broken user journey).

### 11.4 Independent verification of test results

- AI statements such as "all tests pass" are not evidence. The developer MUST run the tests or check the CI result.
- For new behavior and bug fixes, the PR SHOULD show the test failing before the change (red) and passing after (green), for example by naming the command and result.
- CI is the source of truth for merge. A change MUST NOT be merged on a locally reported result that CI did not confirm.

## 12. Test completion checklist

- [ ] Acceptance criteria have corresponding tests or documented manual verification.
- [ ] Success and failure paths are covered.
- [ ] Authorization and tenant boundaries are tested.
- [ ] Database behavior is tested where relevant.
- [ ] Test data is isolated and deterministic.
- [ ] Required CI checks pass.
- [ ] Flaky tests are addressed.
- [ ] Release smoke tests are defined.
- [ ] Bug fixes include a regression test that failed before the fix.
- [ ] AI-generated tests verify requirements and were checked per §11.2.
- [ ] Test results were confirmed independently (local run or CI), not taken from an AI summary.
