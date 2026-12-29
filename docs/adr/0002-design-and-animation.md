# ADR-0002: Design and animation

- Status: Accepted
- Date: 2026-12-28
- Owner: Repository owner

## Context

The site should feel like a premium, anime-inspired experience and still load fast, read well and work for everyone.

## Decision

- **GSAP with ScrollTrigger** for everything tied to scrolling, and `@gsap/react` to clean it up.
- **Lenis** to smooth the mouse wheel. GSAP's clock runs it, so there is one clock. Touch scrolling is untouched.
- **Plain CSS** for the entrance of the opening and of project pages, because it starts with the first paint, and for
  hovers and the project panels that stay in place (`position: sticky`).
- **A small WebGL effect without a library** for the smoke in the opening, on large screens only.
- Rules for when things may move live in `src/lib/motion.ts`. Content is never hidden without JavaScript.
- **Fonts:** Dela Gothic One and Zen Kaku Gothic New (SIL Open Font License), stored in `src/app/fonts/` with only the
  characters the site uses.
- Design values, such as colors and sizes, live in `src/app/globals.css`.

### Changed on 2026-12-29, at the owner's request

- Brighter neon accents, and a different layout for each section.
- A kanji loader and a neon mouse trail. The loader uses per-destination glyphs and real load progress on the first visit;
  it also covers section scrolls and project route changes. The first brief advised against pointer effects; the owner's
  later request replaces that for the trail. The trail is a small 2D canvas that only works while something is visible.
  It never starts on touch devices or with reduced motion, and the normal pointer stays.
- Drawings are original SVG code, so they stay sharp and can be animated line by line.
- No new packages.

### Changed again on 2026-12-29: Japanese redesign

- Replaces the neon look, the WebGL smoke, the kanji loader and the loader between sections. See
  [spec 0002](../specs/0002-japanese-redesign.md).
- **Fonts:** Shippori Mincho B1 for display and Japanese labels replaces Dela Gothic One.
- Endless movement (petals, requests on the system map, water) is plain CSS and only runs on screen.
- Still no new packages, and no WebGL.

## Alternatives

- Three.js and React Three Fiber: a large download for flat, drawn artwork. Can be reconsidered.
- Motion: CSS and GSAP already cover every need.
- PixiJS, Theatre.js, SplitType, Rive and Lottie: no use for them here.
- `next/font/google`: these fonts have thousands of Japanese characters, which adds many font rules to the styles.

## Consequences

- GSAP uses its own free license, which allows commercial use but is not open source.
- Text with characters outside the Latin set falls back to another font until the font files are extended.
