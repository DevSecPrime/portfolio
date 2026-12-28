# Engineering 06. ESLint, Prettier, Husky & Git Commits

> **Status:** Standard · **Applies to:** All TypeScript projects · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/01-coding-standards.md`, `engineering/04-code-review.md`, `project-management/03-deployment-workflow.md`

## 1. Purpose

Every TypeScript project MUST enforce consistent code style and block low-quality commits before they reach the remote. **ESLint** finds problems, **Prettier** formats code, **Husky** runs checks at Git hooks, and **commit message rules** keep history searchable.

Local hooks complement CI; they do not replace it. CI MUST still run the same checks on every pull request.

## 2. Required tooling

| Tool | Role |
|---|---|
| **ESLint** | Lint TypeScript/JavaScript; enforce project rules |
| **Prettier** | Deterministic formatting |
| **eslint-config-prettier** | Turn off ESLint rules that conflict with Prettier |
| **Husky** | Git hooks (`pre-commit`, `commit-msg`) |
| **lint-staged** | Run checks only on staged files in `pre-commit` |
| **@commitlint/cli** + **@commitlint/config-conventional** | Validate commit messages in `commit-msg` |
| **TypeScript (`tsc`)** | Type checking with `strict` options from `tsconfig.json`; run as `npm run typecheck` |

Supported versions: this document assumes **ESLint 9+** (flat config), **Husky 9+** and **commitlint 19+**. Projects on older majors SHOULD plan an upgrade; the hook and config examples below do not apply unchanged to Husky 4–8 or ESLint 8 `.eslintrc`.

Projects MAY add `@typescript-eslint/eslint-plugin`, `eslint-plugin-import`, framework configs (`eslint-config-next`, Nest-compatible setup), `eslint-plugin-jsx-a11y` for frontend, and `prettier-plugin-tailwindcss` when using Tailwind.

## 3. ESLint rules

### 3.1 Responsibilities: ESLint and TypeScript

ESLint and the TypeScript compiler are separate checks with separate configuration. Do not expect one to do the other's job.

| Concern | Owner | Configured in |
|---|---|---|
| Type errors, `strict`, `noUncheckedIndexedAccess`, module resolution | TypeScript compiler (`tsc --noEmit`) | `tsconfig.json` |
| Code-quality and correctness rules (unused vars, `any`, promises, imports) | ESLint with `typescript-eslint` | `eslint.config.mjs` |
| Rules that need type information (`no-floating-promises`, `no-misused-promises`) | ESLint with typed linting (`recommendedTypeChecked` / `strictTypeChecked`) | `eslint.config.mjs` with `parserOptions.projectService` |
| Formatting | Prettier | `.prettierrc` |

- MUST set `"strict": true` in `tsconfig.json` and run `tsc --noEmit` in CI (see `engineering/01-coding-standards.md` §2). ESLint does not report type errors.
- MUST lint TypeScript with `typescript-eslint` (at least its `recommended` config).
- SHOULD enable typed linting (`recommendedTypeChecked` or stricter) for application code. It is slower; if hook time becomes a problem, run typed rules in CI only and keep the `pre-commit` hook fast.

### 3.2 ESLint configuration rules

- MUST use one ESLint config per package (or a shared config in a monorepo root).
- MUST use **flat config** (`eslint.config.mjs`) for new projects. ESLint 9 uses flat config by default; a legacy `.eslintrc*` setup is acceptable only in an existing project with a planned migration.
- MUST NOT disable `no-console` globally in production apps without a narrow rule; allow `console` only in scripts/tests if documented.
- MUST NOT commit with ESLint **errors**; warnings SHOULD be zero for new code.
- Rule suppressions MUST be line- or block-scoped with a comment explaining why.
- Frontend (Next.js): extend **`eslint-config-next`** or the Next.js ESLint setup for the installed version.
- Backend (NestJS): use TypeScript ESLint recommended rules; align import order with Prettier or `eslint-plugin-import`.

### 3.3 Recommended baseline (adjust per project)

- `@typescript-eslint/no-unused-vars` (error; allow `_` prefix ignore pattern)
- `@typescript-eslint/no-explicit-any` (error or warn per team; handbook prefers error for new code)
- `@typescript-eslint/consistent-type-imports` (use `import type` where applicable)
- `no-debugger` (error)
- `eqeqeq` (`always`, except `null`)
- `@typescript-eslint/no-floating-promises` (error; requires typed linting)

Minimal flat config for a TypeScript package (check the installed `typescript-eslint` and framework docs for the current export names):

```js
// eslint.config.mjs
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  { ignores: ["dist/", ".next/", "coverage/"] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },
  prettier, // last: turns off rules that conflict with Prettier
);
```

## 4. Prettier rules

- MUST add **Prettier** and format all supported source files (`.ts`, `.tsx`, `.js`, `.json`, `.md` as agreed).
- MUST commit **`.prettierrc`** (or `prettier` key in `package.json`) and **`.prettierignore`**.
- SHOULD use defaults unless the project documents overrides. Common intentional overrides:

```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

- Formatting debates belong in config, not in code review. If Prettier formats it, accept it.
- MUST run Prettier through **`lint-staged`** on commit (or `eslint --fix` where eslint-plugin-prettier is **not** used—prefer **eslint-config-prettier** + separate Prettier run).

## 5. Husky and lint-staged (pre-commit)

Before any commit is created locally, **`pre-commit`** MUST run at minimum:

1. **lint-staged**: ESLint (with fix where safe) and Prettier on staged files.
2. Optional: relevant **typecheck** or **unit tests** if fast enough (under about 60 seconds); slower suites belong in CI only. `tsc` checks the whole project, not single files, so do not pass staged file names to it.

**`commit-msg`** MUST run **commitlint** and **reject** commits that do not match the agreed format.

### Install pattern (reference)

```bash
npm install -D eslint prettier eslint-config-prettier husky lint-staged \
  @commitlint/cli @commitlint/config-conventional
npx husky init
```

### `package.json` scripts (example)

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "tsc --noEmit",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": [
      "eslint --fix --max-warnings=0",
      "prettier --write"
    ],
    "*.{json,md,yml,yaml}": [
      "prettier --write"
    ]
  }
}
```

Monorepos SHOULD scope `lint-staged` per workspace or use tools that run tasks only in changed packages.

### Husky hooks (example, Husky 9+)

`npx husky init` creates `.husky/pre-commit` and adds `"prepare": "husky"`. Hook files are plain shell scripts that Git runs with `sh`; Husky 9 does not need a shebang or the old `. "$(dirname -- "$0")/_/husky.sh"` line. That line is deprecated in Husky 9 and will fail in Husky 10, so remove it when upgrading.

`.husky/pre-commit`:

```sh
npx lint-staged
```

`.husky/commit-msg`:

```sh
npx --no -- commitlint --edit "$1"
```

Rules:

- MUST commit the **`.husky/`** directory and enable hooks via `"prepare": "husky"` so `npm install` registers hooks. Do not use the Husky 4–8 forms (`husky install`, a `husky` key in `package.json`).
- Hooks are a convenience, not a control: anyone can skip them. CI (§7) is the enforcement point.
- MUST NOT use `--no-verify` / skip hooks except for documented emergencies; emergencies MUST be rare and followed by a fix commit.
- Hook failures MUST block the commit; developers fix issues before retrying.

## 6. Git commit message guidelines

Projects MUST use **Conventional Commits** enforced by **commitlint**.

### Format

```text
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

| Part | Rules |
|---|---|
| **type** | Required. Lowercase. See allowed types below. |
| **scope** | Optional but recommended: module or area (`auth`, `users`, `frontend`, `api`). |
| **subject** | Required. Imperative mood, lowercase start, no trailing period. Aim for a header of 72 characters or fewer; commitlint rejects headers over 100. |
| **body** | Optional. Wrap ~72 characters; explain **what** and **why**, not implementation trivia. |
| **footer** | Optional. `BREAKING CHANGE:`, `Refs: TICKET-123`. |

### Allowed types

| Type | Use |
|---|---|
| `feat` | New feature or user-visible behavior |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change (rare if Prettier runs on commit) |
| `refactor` | Code change without fix or feature |
| `perf` | Performance improvement |
| `test` | Tests only |
| `build` | Build system, dependencies |
| `ci` | CI configuration |
| `chore` | Maintenance, tooling, non-src tasks |
| `revert` | Revert a previous commit |

### Subject rules (commitlint)

What the example config in this section enforces, and what remains a convention for review:

| Rule | Enforced by commitlint | How |
|---|---|---|
| Type present, lowercase, from the allowed list | Yes | `type-empty`, `type-case`, `type-enum` |
| Subject not empty | Yes | `subject-empty` |
| Subject does not end with `.` | Yes | `subject-full-stop` |
| Subject does not start with a capital letter | Yes | `subject-case` from `@commitlint/config-conventional` (unchanged by the config below) rejects sentence case, start case, Pascal case and upper case: `Add user`, `Add User`, `ADD USER` and `API key rotation` all fail. It allows capitals later in the subject, so `add API key rotation` passes |
| Header at most 100 characters | Yes | `header-max-length` |
| Header of 72 characters or fewer | No (SHOULD) | Reviewer judgment |
| Imperative mood, meaningful subject | No (SHOULD) | Reviewer judgment; no linter rule detects it |

- MUST NOT be empty.
- MUST NOT end with `.`
- MUST start with a lowercase letter. Acronyms and proper names later in the subject keep their case (`add API key rotation`).
- SHOULD be imperative: "add user invitation" not "added user invitation".
- MUST NOT exceed 100 characters for the whole header.

Do not override `subject-case` with `[2, "always", "lower-case"]`: that requires the whole subject to be lowercase and rejects acronyms such as `add API key rotation`. The behavior above was checked with commitlint 19.8.

### Examples — valid

```text
feat(auth): add refresh token rotation
```

```text
fix(api): return 404 when user is outside tenant scope
```

```text
docs(readme): document local database setup
```

```text
test(billing): cover idempotent payment webhook

Refs: PROJ-184
```

```text
feat(users)!: require email verification on signup

BREAKING CHANGE: POST /api/v1/users no longer returns an active session before verification.
```

### Examples — invalid (hooks MUST reject)

```text
fixed stuff
```
*(missing type and scope convention)*

```text
Feat: Add User
```
*(type must be lowercase; subject must start lowercase)*

```text
feat: Added user.
```
*(subject must start lowercase and must not end with a full stop)*

```text
WIP
```
*(not conventional)*

### `commitlint.config.mjs` (example)

Use the `.mjs` extension so `export default` works whether or not `package.json` sets `"type": "module"`. In a CommonJS package, `commitlint.config.js` with `export default` fails to load.

```js
// commitlint.config.mjs
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "header-max-length": [2, "always", 100],
  },
};
```

## 7. CI alignment

The same commands hooks rely on MUST run in CI, for example:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
```

CI SHOULD also validate commit messages on the pull request (for example `npx commitlint --from origin/main --to HEAD`) or the squash-merge title, because local hooks can be skipped.

If local hooks and CI diverge, developers lose trust in hooks. Keep versions of ESLint, Prettier and shared configs **identical** between local and CI.

## 8. Monorepo notes

- MAY use a **single Husky** install at the repository root.
- `lint-staged` SHOULD target only changed packages when possible.
- Each package MAY have its own `eslint.config` and `tsconfig`; root scripts orchestrate `npm run lint -w frontend` etc.
- Commit scope SHOULD identify the package: `feat(frontend): ...`, `fix(api): ...`.

## 9. Checklist

- [ ] ESLint and Prettier configs are committed; `eslint-config-prettier` avoids rule fights.
- [ ] `prepare` script runs Husky; `.husky/pre-commit` runs `lint-staged`.
- [ ] `.husky/commit-msg` runs commitlint; hook files have no deprecated `husky.sh` line.
- [ ] `tsconfig.json` sets `strict`; CI runs `tsc --noEmit` separately from ESLint.
- [ ] Commitlint config matches the documented rules (§6 table); `subject-case` is left at the conventional preset's setting.
- [ ] Conventional Commits documented; team has valid/invalid examples.
- [ ] CI runs lint, format check, and typecheck.
- [ ] Developers know not to bypass hooks without escalation.