import type { Page } from "@playwright/test";

/** Scrolls through the whole page, so everything that appears on scroll has been triggered. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

/** How many pixels of the neon pointer trail are visible right now. */
export async function countDoodlePixels(page: Page): Promise<number> {
  return page.getByTestId("neon-doodle").evaluate((canvas: HTMLCanvasElement) => {
    const { data } = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);
    return data.filter((value, index) => index % 4 === 3 && value > 0).length;
  });
}
