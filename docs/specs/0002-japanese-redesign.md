# Spec 0002: Japanese redesign

- Status: Requested by the owner on 2026-12-29, built on branch `redesign`, waiting for the owner's review
- Source: `prompts/japanese-anime-developer-portfolio-master-redesign.md`

## Problem

The neon version was too busy, and the opening and About did not feel professional. The owner only liked the mouse trail.

## Solution

One strong picture on each screen, a lot of calm space, and scenes that answer to scrolling. The theme is the saying
縁の下の力持ち: the unseen strength that holds everything up, which is what a backend does.

| Order | Section | Main idea |
|---|---|---|
| 1 | Opening | Portrait before a red sun and one oversized word |
| 2 | About | Portrait in an arch, the saying, a sentence that lights up |
| 3 | Skills | Plain list, and a family crest that turns to the chosen group |
| 4 | Process | A brush circle painted through eight steps |
| 5 | Projects | Large stacked cards with a drawing of the real system |
| 6 | Experience | A timeline on paper |
| 7 | Learning | A mountain trail with four stations |
| 8 | Beyond code | A painted folding screen with five panels |
| 9 | Contact | A gate in the water before the setting sun |

## Removed

- Services: some offers were not confirmed by the resume.
- The contact form and its page: it showed success but never sent anything. `/contact` now leads to the section.
- The loader between sections: it hid the page for about three seconds on each click, and could stay stuck.

## Acceptance criteria

1. All nine sections are in the order above, and every fact comes from the owner.
2. Everything can be read without JavaScript and with reduced motion.
3. No sideways scrolling from 320 to 1920 px, no console errors, no automatic accessibility findings.
4. The loader shows real progress, only on the first visit, and always opens.
5. Every menu link, also from a project page, lands at the start of its section.

The browser tests in `tests/e2e/` cover these points.
