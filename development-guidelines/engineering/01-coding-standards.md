# Engineering 01. Coding Standards

> **Status:** Standard · **Applies to:** All code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/06-eslint-prettier-husky-git.md`, `engineering/03-testing-guidelines.md`, `engineering/04-code-review.md`

## 1. General rules

- Code MUST be readable, typed, testable and consistent with the existing project.
- Prefer simple control flow and small functions.
- Avoid duplication, but do not create abstractions that obscure behavior.
- Keep side effects explicit.
- Remove dead code, debug statements and unused dependencies.
- Comments SHOULD explain intent, constraints or non-obvious decisions—not restate the code.

## 2. TypeScript

- Enable `strict` mode in `tsconfig.json` and run `tsc --noEmit` in CI. Type checking is the compiler's job, not ESLint's (`engineering/06-eslint-prettier-husky-git.md` §3.1).
- Avoid `any`; use `unknown` at untrusted boundaries and narrow it safely.
- Avoid unsafe type assertions. If one is necessary, document why runtime guarantees exist.
- Type public function inputs and outputs where it improves the contract.
- Model finite states with unions/enums rather than arbitrary strings.
- Handle null and undefined explicitly.
- Validate external data at runtime; TypeScript types do not validate JSON.

Example:

```ts
type PaymentStatus = "pending" | "succeeded" | "failed";

function canRefund(status: PaymentStatus): boolean {
  return status === "succeeded";
}
```

## 3. Naming

| Item | Convention |
|---|---|
| Variables and functions | `camelCase` |
| Classes and React components | `PascalCase` |
| Types and interfaces | `PascalCase` |
| Constants | `UPPER_SNAKE_CASE` for true module-level constants |
| Database tables/columns | `snake_case` |
| Boolean variables | `is`, `has`, `can`, `should` prefix where clear |
| Files | Follow framework conventions; otherwise consistent kebab-case or project convention |
| Unit/integration test files | `*.spec.ts` or `*.test.ts` per project README; one suffix per package in monorepos |

Do not add prefixes such as `I` to interfaces unless the project has a documented convention.

## 4. Functions and classes

- Functions SHOULD do one coherent job.
- Avoid long parameter lists; use an options object when it improves clarity.
- Keep classes focused.
- Prefer composition over inheritance.
- Avoid hidden global state.
- Make side effects clear in names and boundaries.
- Handle async failures deliberately.

## 5. Error handling

- Use typed/domain errors for expected business failures.
- Do not swallow errors silently.
- Do not return success-shaped values after failed operations.
- Log unexpected errors once at an appropriate boundary.
- Include correlation IDs in logs.
- Do not expose internal exception details to users.
- Preserve original error causes when wrapping errors where supported.

## 6. Formatting and linting

- Use **ESLint** and **Prettier** as the default formatter and linter (see `engineering/06-eslint-prettier-husky-git.md`).
- Run the same lint and format checks in **CI** and in **local Git hooks**.
- Do not disable a lint rule globally to bypass a local issue.
- Any suppression MUST be narrow and include a reason.
- Keep imports organized using the project formatter/linter.

## 7. Dependencies

Before adding a dependency:
1. Confirm the framework or platform does not already provide the capability.
2. Check maintenance, license, security and compatibility.
3. Consider bundle/runtime impact.
4. Confirm the package is necessary.
5. Record the reason for significant dependencies.

Remove unused packages and commit lockfile changes.

## 8. Git and commits

- Use focused commits with **Conventional Commits**, checked by **commitlint** in the `commit-msg` hook and in CI (see `engineering/06-eslint-prettier-husky-git.md` §6).
- Do not commit secrets, build artifacts or local environment files.
- Do not rewrite shared branch history without team agreement.
- Do not bypass `pre-commit` or `commit-msg` hooks with `--no-verify` except documented emergencies.
- Keep pull requests small enough to review.

## 9. Reuse, consistency and AI-generated code

These rules apply to all code. They matter most for AI-generated code, because AI can produce large amounts of plausible code quickly. AI-specific workflow rules are in `engineering/07-ai-agent-skills-and-workflows.md` §6.

**Reuse before creating**
- Before adding a component, hook, service, utility, DTO, type or module, search the codebase for an existing one. Reuse or extend it when it fits.
- If similar code exists and is not reused, the PR MUST explain why.
- Extract a shared abstraction only when there are at least two real uses with the same behavior. Do not extract for imagined future use.
- Shared code lives in the agreed shared location (for example `packages/ui` or a shared module), not copied into each feature.

**No unnecessary code**
- Generate only the code the task needs. No speculative options, flags, generic base classes, wrappers or "for later" helpers.
- Do not add boilerplate that the framework already provides.
- Do not rewrite, reformat or rename unrelated code in a feature PR. Propose it as a separate task.
- Remove generated placeholders, commented-out code, `TODO`s without a task link, and unused exports.

**Maintainability and consistency**
- New code MUST look like the existing code around it: same patterns, error handling, logging, naming and folder structure. One way of doing a thing per codebase.
- Do not introduce a second pattern (new state library, new error format, new validation approach) next to an existing one without an ADR.
- AI-generated code MUST meet the same standards in this document as manually written code. The author MUST understand and be able to explain every line (`engineering/05-ai-development.md` §10).

## 10. Code quality checklist

- [ ] Strict TypeScript passes.
- [ ] No unjustified `any` or unsafe assertions.
- [ ] Names describe intent.
- [ ] Functions/classes have focused responsibilities.
- [ ] Errors are handled deliberately.
- [ ] No secrets, debug code or dead code.
- [ ] Formatting and lint checks pass (including Husky pre-commit if configured).
- [ ] Commit message follows Conventional Commits (commitlint).
- [ ] Dependencies are justified.
- [ ] Existing code was reused where suitable; new abstractions have at least two real uses.
- [ ] No unrelated changes, speculative code or generated placeholders.
- [ ] New code follows the patterns already used in the codebase.
