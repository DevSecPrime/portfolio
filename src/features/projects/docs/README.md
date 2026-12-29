# Projects module

The project cards on the home page and one page for each project.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Shape of a project |
| `services/projectService.ts` | The only place that knows where projects are stored |
| `components/ProjectShowcase.tsx` | The section |
| `components/CardStack.tsx` | Lets a card step back while the next one covers it. Large screens only |
| `components/ProjectCard.tsx` | One card |
| `components/ProjectDetail.tsx` | The page of one project |
| `components/SystemMap.tsx` | The drawing of the system, made from `diagram` |
| `components/SystemStack.tsx` | The same as text, for phones and screen readers |
| `components/TagList.tsx` | Technologies as labels |

## Content

Edit `src/content/projects.ts`. A new project gets its page and card by itself. Names in `skills` must match `src/content/skills.ts`. The drawing has room for four names on each side and three in the middle. The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

`ProjectCard.test.tsx`, `projectService.test.ts` and the browser tests.
