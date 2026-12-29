# Skills roadmap section

**Track:** Standard.

## Goal

Replace the flat skills list with an 8-level backend engineering roadmap: expandable levels, project usage badges from `projects[].skills` only, GSAP scroll entrance with `SCROLL_TOGGLE`, mobile accordion layout.

## Data

`src/content/skillsRoadmap.ts` — hierarchy. Usage map built server-side from projects.

## UI

`SkillsRoadmap` (client): project filters, level accordions, skill nodes, spine line. `SkillsMap` kept for unit reference but removed from home page.