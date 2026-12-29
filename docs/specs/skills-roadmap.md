# Skills roadmap section

> **Replaced** on 2026-12-29 by [spec 0002](0002-japanese-redesign.md). Kept for history.

**Track:** Standard.

## Goal

Replace the flat skills list with an 8-level backend engineering roadmap: expandable levels, project usage badges from `projects[].skills` only, GSAP scroll entrance with `SCROLL_TOGGLE`, mobile accordion layout.

## Data

`src/content/skillsRoadmap.ts` — hierarchy. Usage map built server-side from projects.

## UI

`SkillsRoadmap` (client): project filters, level accordions, skill nodes, spine line. `SkillsMap` kept for unit reference but removed from home page.