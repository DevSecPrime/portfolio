# Frontend 02. Folder Structure

> **Status:** Standard · **Applies to:** Frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/01-nextjs-architecture.md`, `frontend/03-component-guidelines.md`

## 1. Recommended structure

Use this as a starting point, not a requirement to create every folder on day one.

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/             # Marketing, landing, legal—see 06-public-pages-seo-geo-aeo.md
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   ├── api/                 # Only if Next.js owns an HTTP route
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/                  # Generic design-system primitives
│   │   ├── common/              # App-wide composed components
│   │   └── layout/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── schemas/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   └── users/
│   ├── lib/
│   ├── services/
│   ├── hooks/
│   ├── stores/
│   ├── providers/
│   ├── types/
│   ├── constants/
│   └── utils/
├── tests/
├── .env.example
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 2. Ownership rules

| Location | Owns | Must not contain |
|---|---|---|
| `app/` | Route files, layouts, route-level composition | Large domain workflows |
| `components/ui/` | Generic reusable UI primitives | Product-specific business rules |
| `components/common/` | Shared application-level UI | Feature-private implementation |
| `features/<name>/` | Feature UI, hooks, schemas and feature types | Unrelated features |
| `services/` | Shared API clients and service adapters | React rendering |
| `lib/` | Library setup and low-level integrations | Business workflows |
| `stores/` | Global client state only | Duplicated server cache |
| `providers/` | App-level context providers | Feature page content |
| `utils/` | Small pure helpers | Stateful services or domain orchestration |
| `types/` | Truly shared types | Types used by only one feature |

## 3. Feature-first rule

- Feature-specific code MUST live in its feature folder.
- A feature MUST expose only intentional public exports through its `index.ts` or documented entry point.
- Other features MUST NOT import private internal paths from a feature.
- Promote code to a shared folder only when it is genuinely shared or is a stable platform capability.
- Do not create empty folders in anticipation of hypothetical requirements.

## 4. Route organization

Example:

```text
src/app/
├── (public)/
│   ├── page.tsx
│   └── pricing/page.tsx
├── (auth)/
│   ├── login/page.tsx
│   └── register/page.tsx
└── (dashboard)/
    ├── layout.tsx
    ├── dashboard/page.tsx
    └── users/
        ├── page.tsx
        └── [userId]/page.tsx
```

Route groups organize code; they do not add URL segments. Avoid duplicate route paths across groups.

## 5. Import rules

- Use the configured TypeScript path alias consistently (for example `@/`).
- Avoid long relative import chains.
- Do not create circular imports.
- Do not import private files from another feature.
- Keep dependency direction clear: shared UI/utilities should not depend on feature modules.

## 6. Naming

- React components: `PascalCase.tsx`.
- Hooks: `useSomething.ts`.
- Utilities: `camelCase.ts`.
- Tests: `*.test.ts` or `*.spec.ts`.
- Route files: follow Next.js conventions (`page.tsx`, `layout.tsx`, etc.).
- Feature folders: lowercase, usually singular or domain-consistent naming.

## 7. When to split a feature

Split a feature into subdomains only when it has meaningful independent responsibilities, workflows or ownership. Do not add layers such as `repositories`, `facades` or `adapters` without a real need.

## 8. Structure review checklist

- [ ] Route files are thin and compose feature components.
- [ ] Feature code is grouped by business capability.
- [ ] Shared folders contain genuinely shared code.
- [ ] No cross-feature private imports.
- [ ] No circular dependencies.
- [ ] Names and aliases are consistent.
- [ ] No unused or speculative folders.
