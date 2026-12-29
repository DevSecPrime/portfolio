import { expect, test } from "@playwright/test";
import { countDoodlePixels } from "./helpers";

test.describe("the loader", () => {
  test("shows real progress, then opens the page", async ({ page }) => {
    let release = () => {};
    const isReleased = new Promise<void>((resolve) => (release = resolve));
    await page.route(/crossed-arms/, async (route) => {
      await isReleased;
      await route.continue();
    });
    await page.goto("/", { waitUntil: "commit" });
    const loader = page.getByRole("progressbar", { name: "Loading the page" });

    await expect(loader).toBeVisible();
    await page.waitForTimeout(1500);
    // The picture is still on its way, so the loader may not say that it has finished.
    const value = Number(await loader.getAttribute("aria-valuenow"));
    expect(value).toBeGreaterThan(0);
    expect(value).toBeLessThan(100);

    release();
    await expect(loader).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute("data-loading");
  });

  test("opens when a picture fails, and hides the broken picture", async ({ page }) => {
    await page.route(/crossed-arms/, (route) => route.abort());
    await page.goto("/");

    await expect(page.getByRole("progressbar")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#main img").first()).toHaveCSS("visibility", "hidden");
  });

  test("opens after its time limit when a picture never arrives", async ({ page }) => {
    await page.route(/crossed-arms/, () => {});
    await page.goto("/", { waitUntil: "commit" });

    await expect(page.getByRole("progressbar")).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveCount(0, { timeout: 10_000 });
  });

  test("opens when the site's own code never loads", async ({ page }) => {
    await page.route(/\.js(\?|$)/, (route) => route.abort());
    await page.goto("/", { waitUntil: "commit" });

    await expect(page.locator(".preloader")).toBeHidden({ timeout: 15_000 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("returns when opening a project page from the home page", async ({ page }) => {
    await page.goto("/");
    const loader = page.getByRole("progressbar");
    await expect(loader).toHaveCount(0);

    await page.getByRole("link", { name: "See SIMO" }).click();
    await expect(loader).toBeVisible({ timeout: 3_000 });
    await expect(page.getByRole("heading", { level: 1, name: "SIMO" })).toBeVisible();
    await expect(loader).toHaveCount(0);
  });

  test("returns when moving between sections in the menu", async ({ page }) => {
    await page.goto("/");
    const loader = page.getByRole("progressbar");
    await expect(loader).toHaveCount(0);

    const menu = page.getByRole("navigation", { name: "Main" });
    await menu.getByRole("link", { name: "Projects" }).click();
    await expect(loader).toBeVisible({ timeout: 3_000 });
    await expect(loader).toHaveCount(0, { timeout: 15_000 });
    await expect(page).toHaveURL("/#projects");
  });
});

test.describe("the neon doodle", () => {
  test("follows the mouse, fades away and lets clicks through", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".preloader")).toHaveCount(0);

    // Repeated, because the trail fades quickly and a slow machine may look too late.
    await expect
      .poll(async () => {
        await page.mouse.move(200, 300);
        await page.mouse.move(700, 420, { steps: 5 });
        return countDoodlePixels(page);
      })
      .toBeGreaterThan(0);
    await expect.poll(() => countDoodlePixels(page)).toBe(0);

    await page.getByRole("link", { name: "See my work" }).click();
    await expect(page).toHaveURL("/#projects");
  });

  test.describe("on a touch device", () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

    test("never starts", async ({ page }) => {
      await page.goto("/");
      await page.mouse.move(100, 300);
      await page.mouse.move(300, 420, { steps: 10 });
      expect(await countDoodlePixels(page)).toBe(0);
    });
  });
});
