# Motion components

Shared animation and loading behaviour for the site. The rules are in
[docs/architecture.md](../../../../docs/architecture.md#animation).

| File | Purpose |
|---|---|
| [`SiteLoader.tsx`](../SiteLoader.tsx) | The brush circle on the first visit. Its waiting rules are in `src/lib/pageLoading.ts`, its styles in `globals.css` |
| [`SmoothScroll.tsx`](../SmoothScroll.tsx) | Smooth wheel, and the way to a section after a click |
| [`sectionLink.ts`](../sectionLink.ts) | Decides which clicks lead to a section of the current page |
| [`Reveal.tsx`](../Reveal.tsx) | Brings content in when it is scrolled into view |
| [`PlayInView.tsx`](../PlayInView.tsx) | Runs endless CSS animations only while they are on screen |
| [`ScrollProgress.tsx`](../ScrollProgress.tsx) | The progress line at the top of the screen |
| [`InkDoodle.tsx`](../InkDoodle.tsx), [`doodleTrail.ts`](../doodleTrail.ts) | The mouse trail: a brush stroke, thick when slow and thin when fast, with a few petals and brush circles |

The brush circle itself is [`src/components/art/Enso.tsx`](../../art/Enso.tsx).
