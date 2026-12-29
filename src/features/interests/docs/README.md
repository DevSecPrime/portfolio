# Interests module

The "Beyond code" section: personal interests as one page of a manga.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `components/Interests.tsx` | The section, and the shape and color of each panel |
| `components/InterestArt.tsx` | One original drawing per interest, found by its name |

## Content

Edit `src/content/interests.ts`. Add only interests the owner has confirmed. A new or renamed interest shows a star until it gets
its own drawing in `InterestArt.tsx`.

## Tests

The browser tests in `tests/e2e/` cover this section.
