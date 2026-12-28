# Architecture

A static website. Every page is built in advance, so there is no backend and no database.

## Current state

| Area | State |
|---|---|
| Frontend | Next.js App Router. See [ADR 0001](adr/0001-frontend-stack.md) |
| Design and animation | Tailwind CSS, GSAP and Lenis. See [ADR 0002](adr/0002-design-and-animation.md) |
| Backend, database, external services | None |
| CI | GitHub Actions, `.github/workflows/ci.yml` |
| Hosting | Not decided |

## How a page gets its content

```text
src/content  ->  src/features/<name>  ->  src/app  ->  visitor
(text, data)     (loads and displays)     (page)
```

- `src/app/page.tsx` joins the sections and gives each one its content.
- Only `src/features/projects/services/projectService.ts` knows where projects are stored. Moving them to a CMS or
  database should mainly affect that file.
- Shared components and helpers must not import from `src/features/`.
- Components run on the server unless they move or respond to the visitor. Those are kept small.

## Pages

| Address | Shows |
|---|---|
| `/` | All sections. Menu links point to a section, such as `/#projects` |
| `/projects/<slug>` | One project |

## Animation

- Use the helpers in `src/components/motion/` first. Import GSAP only from `src/lib/motion.ts`.
- Wrap every animation in `gsap.matchMedia()` with one of the shared rules, so reduced motion is respected.
- Never hide content in the HTML or CSS for an animation. Hide it from the animation itself.

## Adding a section

1. Create `src/features/<name>/` with an `index.ts` and a `docs/README.md`.
2. Put its text in `src/content/<name>.ts`.
3. Build it on `Section` from `src/components/ui/` and add it to `src/app/page.tsx`.
4. Add it to the menu in `src/content/site.ts` if visitors should jump to it.

## Pictures

Originals stay in `/assets/`, which Git ignores. Put small WebP copies in `public/images/`.
