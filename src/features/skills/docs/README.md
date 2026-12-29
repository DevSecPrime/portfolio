# Skills module

Home section `/#skills`: an interactive **backend engineering roadmap** with eight expandable levels, branch groupings, and project usage badges sourced from `projects[].skills`.

## Files

| File | Purpose |
|---|---|
| `index.ts` | Public exports |
| `types.ts` | Roadmap and filter types |
| `projectUsage.ts` | Builds skill → project slug map from filters |
| `components/Skills.tsx` | Section shell |
| `components/SkillsRoadmap.tsx` | Roadmap UI, filters, GSAP entrance |
| `components/SkillsMap.tsx` | Legacy flat list (unused on home) |

## Content

Hierarchy: `src/content/skillsRoadmap.ts`. Flat `skillGroups` in `src/content/skills.ts` is derived for tests.

## Tests

`npm test -- src/features/skills`