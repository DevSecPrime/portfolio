# About module

The introduction, on light paper with wave edges.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | The fields of the content |
| `components/About.tsx` | Text, drawing and short facts |
| `components/InkedText.tsx` | The opening paragraph, whose words darken while scrolling |
| `components/HiddenSystem.tsx` | The drawing: a small app above the water, the system below it |
| `components/WaveEdge.tsx` | The wave at the top and bottom of the paper. Decoration only |

## Content

Edit `src/content/about.ts`. `systemLayers` are the layers under the water. Name only things the owner really builds. This section has no picture of
the owner on purpose.

## Tests

The browser tests in `tests/e2e/` cover this section.
