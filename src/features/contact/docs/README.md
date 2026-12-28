# Contact module

The closing section: email, GitHub, LinkedIn and, when there is a public copy, the resume.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `components/Contact.tsx` | Links and picture |
| `components/RestingLine.tsx` | The energy line, ending under the email address |

## Content

Edit `src/content/site.ts`. The resume link stays hidden while `resumeUrl` is `null`. The picture is `public/images/aryan-navy-jacket.webp`.

## Tests

Run `npm test -- src/features/contact`.
