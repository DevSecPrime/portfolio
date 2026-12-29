# Experience module

A timeline of the owner's work and education. The energy line grows along it and lights a flame at each entry.
On large screens the job title stays in view while its duties scroll past.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | The fields of a job and of an education entry |
| `components/ExperienceTimeline.tsx` | The section and its entries |
| `components/DutyList.tsx` | The kinds of work in one job. Each row catches fire when it is reached |
| `components/FlameNode.tsx` | The flame at each entry. Decoration only |

## Content

Add an entry to `src/content/experience.ts`. Entries appear in the order they are written.

| Field | Meaning |
|---|---|
| `company`, `role`, `location` | Shown as written |
| `period` | Text such as "Jan 2024 – Present" |
| `duties` | What the owner did, grouped by kind of work |

## Tests

The browser tests in `tests/e2e/` cover this section.
