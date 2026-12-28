# ADR-0001: Frontend stack

- Status: Accepted
- Date: 2026-12-28
- Owner: Repository owner

## Context

The portfolio shows the owner's work and experience and helps clients and companies get in touch. It needs fast pages
that search engines can read, and room for later additions such as a blog or a contact form.

## Decision

- Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4, with npm.
- Content lives in the repository. There is no backend or database.
- Vitest and Testing Library for unit tests, Playwright and axe for browser and accessibility tests.
- ESLint, Prettier, Husky, lint-staged and commitlint, as the handbook requires.

## Alternatives

- The handbook's full default, with NestJS and PostgreSQL: not needed while the site only displays content.
- TypeScript 7 and Tailwind releases newer than the Next.js starter uses: TypeScript 7 is not supported by
  `eslint-config-next` and `typescript-eslint` yet.

## Consequences

- Changing content needs a code change and a new deployment.
- ESLint 10 comes from the Next.js starter, but three of its plugins do not list it as supported, so `npm install`
  prints peer dependency warnings. Linting works.
- Next.js writes its own notes into `AGENTS.md` by default. This is turned off in `next.config.ts`, which also turns
  off its upgrade reminders. CI runs `npm audit` instead.
