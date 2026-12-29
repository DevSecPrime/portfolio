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
| `/services/<slug>` | One service |
| `/contact` | Redirects to `/#contact` (`next.config.ts`) |

## Animation

- Use the helpers in `src/components/motion/` first. Import GSAP only from `src/lib/motion.ts`.
- Wrap every animation in `gsap.matchMedia()` with one of the shared rules, so reduced motion is respected.
- Never hide content in the HTML or CSS for an animation. Hide it from the animation itself.
- Put endless CSS animations inside `PlayInView`, so they only run while they are on screen.
- Stages that stay in place use CSS `position: sticky`, not ScrollTrigger pinning, so section positions never change.
- Do not use ScrollTrigger's `once`. The reason is in `src/lib/motion.ts`.

## Moving to a section

`SmoothScroll` is the only code that moves the scroll position. It handles clicks on links to a section of the current
page, updates the address and moves the keyboard focus. Touch devices and reduced motion use the browser's own scrolling
or a direct jump. The header floats over the page, so a section starts at the very top of the screen and leaves room for
the header with its own padding. The wheel always stops a running scroll.

## Loader

1. A small script in the page head sets `data-loading` on `<html>`, before the first paint. Without JavaScript there is
   no loader.
2. `src/lib/pageLoading.ts` waits for the fonts and the pictures in `main` that are not lazy, and reports the real share.
3. A failed file counts as finished. After 4 seconds the page opens anyway. If the site's code never loads, the script
   from step 1 opens it after 7 seconds.
4. `SiteLoader` paints a brush circle with that share. It only runs on the first visit to a page, never when moving
   around the site.

## Adding a section

1. Create `src/features/<name>/` with an `index.ts` and a `docs/README.md`.
2. Put its text in `src/content/<name>.ts`.
3. Build it on `Section` from `src/components/ui/` and add it to `src/app/page.tsx`.
4. Add its heading to `sectionHeadings` in `src/content/site.ts`, and to the menu there if visitors should jump to it.

## Pictures

Originals stay in `/assets/`, which Git ignores. Put small WebP copies in `public/images/`.
