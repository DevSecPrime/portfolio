# Portfolio

The portfolio of Aryan Rana, Backend Software Engineer. Built with Next.js, React, TypeScript, Tailwind CSS and GSAP.

**Status:** all sections are built with real content. Not published yet. Open points are in
[docs/requirements.md](docs/requirements.md#open-questions).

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
| Name, Japanese name in the footer, headline, large word, intro, links, menu, section headings | `src/content/site.ts` |
| About text | `src/content/about.ts` |
| Work experience and education | `src/content/experience.ts` |
| Projects | `src/content/projects.ts` |
| Skills | `src/content/skills.ts` |
| Work process | `src/content/process.ts` |
| Services and their pages | `src/content/services.ts` |
| Learning topics | `src/content/learning.ts` |
| Interests | `src/content/interests.ts` |
| Colors, fonts and sizes | `src/app/globals.css` |
| Loader and its time limits | `src/components/motion/SiteLoader.tsx`, `src/lib/pageLoading.ts` |
| Mouse trail | `src/components/motion/InkDoodle.tsx`, `doodleTrail.ts` |
| Pictures | `public/images/` |

### Add the resume

1. Make a PDF **without** a phone number and date of birth.
2. Save it as `public/aryan-rana-resume.pdf`.
3. Set `resumeUrl` in `src/content/site.ts` to `"/aryan-rana-resume.pdf"`. The download link then appears.

## Modules

| Module | Shows | Documentation |
|---|---|---|
| Hero | The opening | [README](src/features/hero/docs/README.md) |
| About | Introduction and short facts | [README](src/features/about/docs/README.md) |
| Services | Six services, and a "Learn more" page for each | [README](src/features/services/docs/README.md) |
| Experience | Work and education timeline | [README](src/features/experience/docs/README.md) |
| Projects | Project showcase and one page per project | [README](src/features/projects/docs/README.md) |
| Skills | Six groups of skills and a wheel that shows them | [README](src/features/skills/docs/README.md) |
| Process | The eight steps from idea to running system | [README](src/features/process/docs/README.md) |
| Learning | Topics being learned or explored | [README](src/features/learning/docs/README.md) |
| Interests | The "Beyond code" section | [README](src/features/interests/docs/README.md) |
| Contact | Email, GitHub, LinkedIn and the resume when there is one | [README](src/features/contact/docs/README.md) |

## Documentation

| Document | Purpose |
|---|---|
| [docs/requirements.md](docs/requirements.md) | Requirements and open questions |
| [docs/architecture.md](docs/architecture.md) | Current architecture |
| [docs/specs/](docs/specs/) | Approved feature specifications |
| [docs/adr/](docs/adr/) | Technical decisions (ADRs) |
| [GLOSSARY.md](GLOSSARY.md) | Project terms |
| [AGENTS.md](AGENTS.md) | Development workflow and rules, for people and AI agents |
| [docs/ai/AI-TOOLS-COMPATIBILITY.md](docs/ai/AI-TOOLS-COMPATIBILITY.md) | Supported AI coding tools and how to add one |
| [.agents/skills/](.agents/skills/README.md) | Approved agent skills, and how to install them |
| [development-guidelines/](development-guidelines/README.md) | Shared engineering handbook. Do not edit |
