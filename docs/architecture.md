# Architecture

A static website. Every page is built in advance, so there is no backend and no database.

## Current state

| Area | State |
|---|---|
| Frontend | Next.js App Router. See [ADR 0001](adr/0001-frontend-stack.md) |
| Backend, database, external services | None |
| CI | GitHub Actions, `.github/workflows/ci.yml` |
| Hosting | Not decided |

## How a page gets its content

```text
src/content  ->  src/features/<name>  ->  src/app  ->  visitor
(text, data)     (loads and displays)     (page)
```

- Only `src/features/projects/services/projectService.ts` knows where projects are stored. Moving them to a CMS or
  database should mainly affect that file.
- Shared components and helpers must not import from `src/features/`.
- All components run on the server, except `src/app/error.tsx`, which Next.js requires in the browser.

## Adding a section

Create `src/features/<name>/` with an `index.ts`, then a page in `src/app/<name>/`, and add it to the menu in
`src/content/site.ts`. The menu also feeds the sitemap. Create folders only when they are needed.
