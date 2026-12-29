# Services module

Home section `/#services`: six client-facing offerings with bento layout, capability tags, SVG icons, and GSAP scroll/hover motion.

## Files

| File | Purpose |
|---|---|
| `index.ts` | Public exports |
| `types.ts` | Re-exports content types |
| `components/Services.tsx` | Section shell and intro |
| `components/ServiceGrid.tsx` | Bento grid, animations |
| `components/ServiceIcons.tsx` | Inline neon line icons per service |

## Content

Copy and capability lists live in `src/content/services.ts`.

## Tests

`npm test -- src/features/services`