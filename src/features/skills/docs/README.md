# Skills module

Six groups of skills as plain text, with a wheel beside them on large screens.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shapes of the content |
| `components/Skills.tsx` | The section |
| `components/SkillsExplorer.tsx` | The list, the chosen group and the project filter |
| `components/SkillWheel.tsx` | The family crest: one petal for each group. Decoration, the list has the same text |

## Content

Edit `src/content/skills.ts`. Give a tool that is still being learned `isLearning: true` and list it in `learning.ts` too: a test compares them. The wheel has room for about 12 names in a group. The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

`SkillsExplorer.test.tsx`, `src/content/content.test.ts` and the browser tests.
