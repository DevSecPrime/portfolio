# Services module

What clients can hire the owner for: a section on the home page, and a "Learn more" page for each service at
`/services/<slug>`.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shape of a service |
| `components/Services.tsx` | The section with one card for each service |
| `components/ServiceDetail.tsx` | The page of one service |
| `components/Noren.tsx` | The shop curtain with its sign. It parts under the mouse. Decoration only |

The page itself is `src/app/services/[slug]/page.tsx`. It joins the service with the projects that prove it.

## Content

Edit `src/content/services.ts`. A new service gets its card and page by itself.

- Offer only work that the owner has really done, and name the project in `proof`.
- `tools` must be in `src/content/skills.ts` or in a project, and may not be marked as still being learned.
- The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

`src/content/content.test.ts` checks tools and projects. The browser tests in `tests/e2e/` open every page.
