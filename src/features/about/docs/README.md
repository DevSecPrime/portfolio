# About module

Who the owner is and how they work, built around a Japanese saying.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shape of the content |
| `components/About.tsx` | Portrait, saying, statement, approach and facts |
| `components/LitText.tsx` | Lights up a sentence word by word while scrolling |

## Content

Edit `src/content/about.ts`. The heading is in `sectionHeadings` in `src/content/site.ts`. The picture is `public/images/aryan-portrait.webp`.

## Tests

The browser tests in `tests/e2e/` cover this section.
