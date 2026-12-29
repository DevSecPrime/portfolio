# Projects module

The project showcase on the home page, and one page per project at `/projects/<slug>`.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | The fields of a project |
| `services/projectService.ts` | Loads all projects, or one by its slug |
| `components/ProjectShowcase.tsx` | The Projects section of the home page |
| `components/ProjectScene.tsx` | Cuts a project open when it arrives, and keeps it in place briefly on large screens |
| `components/ProjectArt.tsx` | Chooses the drawing of a project by its slug |
| `components/DeliveryArt.tsx`, `components/MentorArt.tsx` | The original drawings for Drive2Deliver and SIMO |
| `components/ProjectDetail.tsx` | The project page |
| `components/SystemDiagram.tsx` | The simplified system drawing |
| `components/TagList.tsx` | The list of technologies |

## Content

Add an entry to `src/content/projects.ts`. Its page and sitemap entry are created at the next build. A drawing is
optional: add it to `ProjectArt.tsx`. Lines with `data-draw` are drawn on arrival, and layers with `data-layer` shift
with the mouse.

| Field | Meaning |
|---|---|
| `slug` | Used in the page address. Must be unique |
| `title`, `category` | Name and kind of product |
| `summary` | Short description, also used by search engines |
| `context` | What the product is and who uses it |
| `contributions` | What the owner did |
| `challenges` | What the system had to handle. Only documented facts |
| `features`, `technologies` | Shown as lists |
| `skills` | Names from `src/content/skills.ts`, highlighted in the Skills section |
| `diagram` | Users, backend parts and connected services |

## Tests

Run `npm test -- src/features/projects`.
