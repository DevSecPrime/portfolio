/** Longest time the visitor waits. After it the page opens, whatever is still missing. */
export const TIME_LIMIT = 4000;

/**
 * Runs while the browser reads the page, before anything is painted. It marks the page as loading, which shows
 * the loader and holds the opening animation. Without JavaScript there is no mark, so there is no loader either.
 * If the rest of the site's code never arrives, the timer opens the page.
 */
export const LOADING_SCRIPT = `(function(d){d.loading="";setTimeout(function(){delete d.loading},${TIME_LIMIT + 3000})})(document.documentElement.dataset)`;

async function waitForImage(image: HTMLImageElement): Promise<void> {
  try {
    await image.decode();
  } catch {
    // Hidden by the styles, so the visitor sees the artwork around it and not a broken picture.
    image.dataset.failed = "";
  }
}

/**
 * Waits for the things the first screen needs: every font file and every picture that is not lazy.
 * Calls `onProgress` with the real share that has finished, from 0 to 1. A file that fails counts as finished,
 * because the page works without it.
 */
async function waitForMainAssets(onProgress: (share: number) => void): Promise<void> {
  const images = [...document.querySelectorAll<HTMLImageElement>("main img:not([loading=lazy])")];
  const tasks = [...[...document.fonts].map((font) => font.load()), ...images.map(waitForImage)];
  // The page's code is running, so it is the first finished part.
  const total = tasks.length + 1;
  let finished = 1;
  onProgress(finished / total);

  const count = () => onProgress(++finished / total);
  await Promise.race([
    Promise.all(tasks.map((task) => task.then(count, count))),
    new Promise((resolve) => setTimeout(resolve, TIME_LIMIT)),
  ]);
}

/**
 * Waits for the things the first screen needs: every font file and every picture that is not lazy.
 * Calls `onProgress` with the real share that has finished, from 0 to 1. A file that fails counts as finished,
 * because the page works without it.
 */
export async function waitForFirstScreen(onProgress: (share: number) => void): Promise<void> {
  await waitForMainAssets(onProgress);
}

/** Same rules as the first screen, for after a route change when `main` has new content. */
export async function waitForMainScreen(onProgress: (share: number) => void): Promise<void> {
  await waitForMainAssets(onProgress);
}
