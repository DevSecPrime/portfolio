# Motion components

Shared animation and loading behaviour for the site.

## Loader

| File | Purpose |
|---|---|
| [`loader/SiteLoader.tsx`](../loader/SiteLoader.tsx) | Initial cover and shared overlay |
| [`loader/NavigationLoader.tsx`](../loader/NavigationLoader.tsx) | Loader when the pathname changes |
| [`loader/loaderController.ts`](../loader/loaderController.ts) | One active transition at a time |
| [`loader/LoaderOverlay.tsx`](../loader/LoaderOverlay.tsx) | Japanese kanji fill UI |
| [`loader/parseSiteLink.ts`](../loader/parseSiteLink.ts) | Which links start a loader |
| [`../../lib/pageLoading.ts`](../../lib/pageLoading.ts) | Real progress for fonts and images |
| [`../../content/loader.ts`](../../content/loader.ts) | Glyph per destination |

Glyphs and timeouts are listed in the root [README](../../../../README.md). The [neon doodle](../NeonDoodle.tsx) is separate and unchanged.

## Other

| File | Purpose |
|---|---|
| [`SmoothScroll.tsx`](../SmoothScroll.tsx) | Lenis, section links, navigation loader on hash links |
| [`Reveal.tsx`](../Reveal.tsx) | Scroll-triggered reveals |
| [`ScrollProgress.tsx`](../ScrollProgress.tsx) | Progress line under the header |
| [`NeonDoodle.tsx`](../NeonDoodle.tsx) | Mouse trail |