# Spec 0001: Portfolio site

- Status: Approved by the owner on 2026-12-28
- Look and section order replaced by [spec 0002](0002-japanese-redesign.md). The content rules still apply
- Source: `prompts/PORTFOLIO_REQUIREMENTS.md`, the owner's resume and the owner's answers

## Problem

Clients, companies and recruiters need to see quickly who Aryan Rana is, what they have built and how to reach them.
The site had only placeholder text.

## Solution

One long home page that tells the story in sections, plus one page per project. The look is inspired by Japanese prints
and anime title cards. Professional identity comes first, then the story, then animation.

## Acceptance criteria

1. The home page shows the opening, About, Experience with education, Projects, Skills, Still learning, Beyond code and
   Contact.
2. Each project has its own page with the product, the contribution, what it had to handle, features, technologies and a
   simplified system drawing.
3. All facts come from the resume or from the owner. Nothing is invented.
4. No phone number, date of birth or office address is published.
5. The resume link appears only when there is a public copy.
6. The site works from 320 px wide, with a keyboard, and without JavaScript.
7. Visitors who ask for reduced motion see finished pictures and no movement.
8. No WCAG 2.2 AA problems are found by the automatic checks.
9. The main content appears within 2.5 seconds and the layout does not jump.

## Architecture changes

New feature modules: `hero`, `about`, `skills`, `learning`, `interests` and `contact`. The former pages `/about`,
`/experience`, `/projects` and `/contact` became sections. See [ADR 0002](../adr/0002-design-and-animation.md).
There are no database, API or permission changes.

## Privacy

Original pictures and the full resume stay in `/assets/`, which Git ignores. Only small copies are in `public/images/`.

## Tests

Unit tests cover the content rules, the project lookup, the skills highlight and the resume link. Browser tests cover
every page, the menus, phones, reduced motion, no JavaScript, sideways scrolling, accessibility and privacy.

## Out of scope

Contact form, blog, content management system, analytics, sound and hosting.

## Open questions

See [requirements](../requirements.md#open-questions).

## Changes after approval

- 2026-12-29: visual refresh requested by the owner. See [ADR 0002](../adr/0002-design-and-animation.md).
- 2026-12-29: kanji loader on first paint and on section or project navigation, with glyphs in `src/content/loader.ts`.
