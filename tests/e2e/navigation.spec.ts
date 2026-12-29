import { expect, test, type Page } from "@playwright/test";
import { navigation, site } from "../../src/content/site";

const HEADER_HEIGHT = 64;

const getTop = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((section) => Math.round(section.getBoundingClientRect().top));

/** The section starts right under the header. The last one may stop lower, at the end of the page. */
async function expectAtSection(page: Page, id: string) {
  await expect
    .poll(
      async () => {
        const top = await getTop(page, id);
        const isAtEnd = await page.evaluate(
          () => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight,
        );
        return Math.abs(top - HEADER_HEIGHT) <= 2 || (isAtEnd && top > HEADER_HEIGHT);
      },
      // Generous, because a busy test machine draws the scroll slowly.
      { timeout: 15_000 },
    )
    .toBe(true);
}

test("every menu link scrolls smoothly to its section and marks it", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("navigation", { name: "Main" });

  for (const item of navigation) {
    const link = menu.getByRole("link", { name: item.label });

    if ("href" in item) {
      await link.click();
      await expect(page).toHaveURL(item.href);
      await expect(
        page.getByRole("heading", { level: 1, name: /Have a system to build/ }),
      ).toBeVisible();
      await page.goto("/");
      continue;
    }

    const { sectionId } = item;
    const start = await page.evaluate(() => scrollY);
    await page.evaluate(() => {
      const steps: number[] = [];
      Object.assign(window, { steps });
      addEventListener("scroll", () => steps.push(scrollY));
    });
    await link.click();
    await expect(page.getByRole("progressbar")).toHaveCount(0, { timeout: 15_000 });
    await expectAtSection(page, sectionId);

    const steps = await page.evaluate(() => (window as unknown as { steps: number[] }).steps);
    expect(steps.filter((y) => y > start).length, item.label).toBeGreaterThan(5);
    await expect(page).toHaveURL(`/#${sectionId}`);
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(menu.locator("[aria-current]")).toHaveCount(1);
    await expect(page.locator(`#${sectionId}`)).toBeFocused();
  }
});

test("back and forward return to the earlier places", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("navigation", { name: "Main" });
  await menu.getByRole("link", { name: "Projects" }).click();
  await expectAtSection(page, "projects");
  await menu.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/contact");

  await page.goBack();
  await expect(page).toHaveURL("/#projects");
  await expectAtSection(page, "projects");
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goForward();
  await expectAtSection(page, "projects");
});

test("a section address opens at that section", async ({ page }) => {
  await page.goto("/#skills");
  await expectAtSection(page, "skills");
});

test("the site name goes back to the top", async ({ page }) => {
  await page.goto("/#skills");
  await page
    .getByRole("banner")
    .getByRole("link", { name: `${site.name}, home` })
    .click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page).toHaveURL("/");
});

test("the visitor can stop a running scroll with the wheel", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Skills" })
    .click();
  await page.waitForTimeout(200);
  await page.mouse.wheel(0, -200);
  await page.waitForTimeout(2000);
  expect(await getTop(page, "skills")).toBeGreaterThan(HEADER_HEIGHT + 100);
});

test("the menu link of a section from a project page lands under the header", async ({ page }) => {
  await page.goto("/projects/simo");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Projects" })
    .click();
  await expectAtSection(page, "projects");
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("every menu link closes the menu and goes to its section", async ({ page }) => {
    await page.goto("/");
    for (const item of navigation) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page.getByRole("dialog").getByRole("link", { name: item.label }).click();
      await expect(page.getByRole("dialog")).toBeHidden();
      if ("href" in item) {
        await expect(page).toHaveURL(item.href);
        await page.goto("/");
        continue;
      }
      await expectAtSection(page, item.sectionId);
    }
  });
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("a menu link goes to its section at once", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Skills" })
      .click();
    await page.waitForTimeout(100);
    expect(Math.abs((await getTop(page, "skills")) - HEADER_HEIGHT)).toBeLessThanOrEqual(2);
  });
});
