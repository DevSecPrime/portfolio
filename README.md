# Portfolio

A personal portfolio website built with Next.js, React, TypeScript and Tailwind CSS.

**Status:** basic structure only. The pages hold placeholder text.

## Local setup

1. Install Node.js 26.
2. Run `npm ci`.
3. Run `npm run dev` and open http://localhost:3000.

Before the first browser test, run `npx playwright install chromium --only-shell`. All commands are listed in
[AGENTS.md](AGENTS.md#commands).

| Environment variable | Needed | Purpose |
|---|---|---|
| `SITE_URL` | On the live site only | Public address. Without it, search engines are told not to list the site |

## Where to change things

| Change | Place |
|---|---|
| Name, description, menu | `src/content/site.ts` |
| Projects | `src/content/projects.ts` |
| Work experience | `src/content/experience.ts` |

## Documentation

| Document | Purpose |
|---|---|
| [docs/requirements.md](docs/requirements.md) | Requirements and open questions |
| [docs/architecture.md](docs/architecture.md) | Current architecture |
| [docs/adr/](docs/adr/) | Technical decisions (ADRs) |
| [GLOSSARY.md](GLOSSARY.md) | Project terms |
| [AGENTS.md](AGENTS.md) | Development workflow and rules, for people and AI agents |
| [docs/ai/AI-TOOLS-COMPATIBILITY.md](docs/ai/AI-TOOLS-COMPATIBILITY.md) | Supported AI coding tools and how to add one |
| [.agents/skills/](.agents/skills/README.md) | Approved agent skills, and how to install them |
| [development-guidelines/](development-guidelines/README.md) | Shared engineering handbook. Do not edit |
