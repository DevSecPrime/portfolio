# Hero module

The opening of the home page: name, headline, intro, links and the anime picture.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `components/Hero.tsx` | Text, picture and layout. Its entrance is plain CSS, so it starts with the first paint |
| `components/HeroScene.tsx` | Depth: layers marked `data-depth` move with scrolling and with the mouse |
| `components/NeonRing.tsx` | The ring around the sun. It turns only while scrolling, because constant movement costs power. Decoration only |
| `components/FocusLines.tsx` | Manga focus lines behind the figure. Decoration only |
| `components/Smoke.tsx` | Starts, pauses and stops the moving smoke. Large screens only |
| `smokeRenderer.ts` | Draws the smoke with WebGL. Returns null when the browser cannot, and the still smoke stays |

## Content

Edit `src/content/site.ts`. `headlineGlow` is the part of `headline` drawn in neon, and must appear in it. The picture is `public/images/aryan-crossed-arms.webp`.

## Tests

The browser tests in `tests/e2e/` cover this section.
