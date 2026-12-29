# Process module

The eight steps from an idea to a running system.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shape of a step |
| `components/Process.tsx` | The section |
| `components/ProcessSteps.tsx` | The steps, and the brush circle that is painted while scrolling. A plain list on small screens |

## Content

Edit `src/content/process.ts`. The large numbers go up to eight; more steps need more characters in `NUMERALS` and in the font. The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

The browser tests in `tests/e2e/` cover this section.
