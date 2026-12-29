# Interests module

The "Beyond code" section: a painted folding screen (byobu) with one interest on each panel.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shape of an interest |
| `components/Interests.tsx` | The panels, which widen under the mouse |
| `components/PanelScene.tsx` | The painting on each panel |

## Content

Edit `src/content/interests.ts`. Only confirmed interests, and no claims about them. `scene` chooses the painting. The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

The browser tests in `tests/e2e/` cover this section.
