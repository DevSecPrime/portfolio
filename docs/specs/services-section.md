# Services home section

> **Replaced** on 2026-12-29 by [spec 0002](0002-japanese-redesign.md). Kept for history.

**Status:** Approved (placement after Skills; in main nav before Contact).  
**Track:** Standard.

## Goal

Show six client-facing software development services with titles, value-focused descriptions, capability tags, neon/anime-aligned visuals, and lightweight GSAP entrance + CSS hover motion.

## Placement

`/#services` on the home page after **Skills**, before **Learning**. Navigation order matches scroll order.

## Data

`src/content/services.ts`: six items with `id`, `title`, `summary`, `capabilities[]`, `layout` span hint for bento grid.

## UI

- `Services` server section via shared `Section` (`accent: energy`, mark `業`).
- `ServiceGrid` client: asymmetric 12-column bento, inline SVG icons (no new dependencies/images).
- Animations: `useGSAP` + `ScrollTrigger` stagger on `data-service`; `MOTION_MOUSE` optional lift; `prefers-reduced-motion` respected via `MOTION_ALLOWED`.

## Integration

- `loaderGlyphs.services` → `業`
- `navigation` + `homeSectionIds` via `site.ts`
- Tests: content snapshot guard, service count unit test, e2e nav + heading

## Out of scope

- Pricing, booking, backend lead forms, separate `/services` route.