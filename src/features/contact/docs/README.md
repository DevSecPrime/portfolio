# Contact module

The end of the page: email, GitHub, LinkedIn, and the resume when there is a file.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `components/Contact.tsx` | Text and links |
| `components/GateScene.tsx` | The gate, the setting sun and the water. Decoration only |

## Content

The links are in `src/content/site.ts`. The resume link shows when `resumeUrl` is set. There is no form, because the site has no server that could send a message. The heading is in `sectionHeadings` in `src/content/site.ts`.

## Tests

`Contact.test.tsx` and the browser tests.
