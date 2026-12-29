# Contact module

Visitors open **`/contact`** for the full form. The home page ends with a short teaser that links there.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `types.ts` | Form value and error types |
| `services/contactFormValidation.ts` | Client validation and limits |
| `services/contactFormSubmit.ts` | Submit entry point (API hook in phase 2) |
| `components/ContactPage.tsx` | Contact route layout: header, form, aside |
| `components/ContactScene.tsx` | Ambient grid/orbs and intro motion on `/contact` |
| `components/ContactForm.tsx` | Form UI, validation display, success state |
| `components/ContactAside.tsx` | Legacy aside (portrait and links); not mounted while the route is form-only |
| `components/ContactTeaser.tsx` | Home page closing section |
| `components/RestingLine.tsx` | Energy line decoration (legacy; unused on `/contact`) |

## Content and navigation

- Email and profile URLs: `src/content/site.ts`
- Menu **Contact** uses `href: "/contact"` in `navigation`

## Phase 2 (backend)

Replace the body of `submitContactForm` with a `fetch` call to your API. Keep returning `ContactSubmitResult` so the form UI stays the same. Add server-side validation and spam protection there.

## Responsive behaviour

- **Contact form:** one column below `md`; two columns for name and email from `md` up. Inputs use `text-base` to avoid iOS zoom on focus. Submit is full width on small screens.
- **Contact route:** lighter ambient effects and hidden decorative kanji below `sm`. Meta chips stack vertically on phones.

## Tests

Run `npm test -- src/features/contact`. Browser tests include horizontal overflow checks at 320px and up.