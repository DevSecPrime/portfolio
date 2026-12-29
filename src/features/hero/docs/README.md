# Hero module

The opening of the home page: a red sun, one oversized word, the portrait, the headline and short facts.

## Files

| File | Purpose |
|---|---|
| `index.ts` | What other code may import from this module |
| `components/Hero.tsx` | Layout and order of the entrance, which is plain CSS and runs from back to front |
| `components/HeroScene.tsx` | Depth: the layers move with scrolling and a little with the mouse |
| `components/HeroWord.tsx` | The large word |
| `components/ScriptToggle.tsx` | The button that changes the script of the word. It has a fixed place |
| `components/Petals.tsx` | The falling petals. Decoration only |
| `components/ScrollHint.tsx` | The thread that leads down to About. Large screens only |

## Content

Edit `site`, `heroWord` and `heroFacts` in `src/content/site.ts`. The picture is `public/images/aryan-hero.webp`. Sizes use the height of the section (`cqh`), so the layout also fits low screens. A new Japanese word needs its characters in `src/app/fonts/`.

## Tests

The browser tests in `tests/e2e/` cover this section.
