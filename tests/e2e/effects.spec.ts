import { expect, test } from "@playwright/test";
import { countDoodlePixels } from "./helpers";

test.describe("the loader", () => {
  test("shows real progress, then opens the page", async ({ page }) => {
    let release = () => {};
    const isReleased = new Promise<void>((resolve) => (release = resolve));
    await page.route(/aryan-hero/, async (route) => {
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
    await page.route(/aryan-hero/, (route) => route.abort());
    await page.goto("/");

    await expect(page.getByRole("progressbar")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#main img").first()).toHaveCSS("visibility", "hidden");
  });

  test("opens after its time limit when a picture never arrives", async ({ page }) => {
    await page.route(/aryan-hero/, () => {});
    await page.goto("/", { waitUntil: "commit" });

    await expect(page.getByRole("progressbar")).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveCount(0, { timeout: 10_000 });
  });

  test("opens when the site's own code never loads", async ({ page }) => {
    await page.route(/\.js(\?|$)/, (route) => route.abort());
    await page.goto("/", { waitUntil: "commit" });

    await expect(page.locator(".loader")).toBeHidden({ timeout: 15_000 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("does not return when moving around the site", async ({ page }) => {
    await page.goto("/");
    const loader = page.getByRole("progressbar");
    await expect(loader).toHaveCount(0);
    // Records whether the loader ever comes back, however short.
    await page.evaluate(() => {
      new MutationObserver(() => (document.title = "loader came back")).observe(
        document.documentElement,
        { attributeFilter: ["data-loading"] },
      );
    });

    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Projects" })
      .click();
    await page.getByRole("link", { name: "See Drive2Deliver" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Drive2Deliver" })).toBeVisible();
    await expect(page).not.toHaveTitle("loader came back");
  });
});

test.describe("the neon doodle", () => {
  test("follows the mouse, fades away and lets clicks through", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".loader")).toBeHidden();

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
