import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { countDoodlePixels, scrollThrough } from "./helpers";

const pages = [
  { path: "/", heading: "I build the part of the app you never see." },
  { path: "/contact", heading: "Have a system to build? Let's talk." },
  { path: "/projects/drive2deliver", heading: "Drive2Deliver" },
  { path: "/projects/simo", heading: "SIMO" },
];

const sections = [
  "About me",
  "Experience",
  "Projects",
  "Skills",
  "Services",
  "Still learning",
  // "Beyond code", // section commented out on home page
  "Have a system to build?",
];

for (const { path, heading } of pages) {
  test(`${path} loads without errors and has no accessibility problems`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });

    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(problems).toEqual([]);
  });

  test(`${path} never scrolls sideways`, async ({ page }) => {
    for (const width of [320, 360, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(extra, `at ${width}px`).toBe(0);
    }
  });

  test(`${path} shows no phone number or full date`, async ({ page }) => {
    await page.goto(path);
    const text = await page.evaluate(() => document.body.textContent);

    expect(text).not.toMatch(/\+91|\b\d{10}\b|\b\d{4}-\d{2}-\d{2}\b/);
  });
}

for (const path of ["/missing", "/projects/missing", "/about"]) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
}

test("every section is fully visible after scrolling with animations on", async ({ page }) => {
  await page.goto("/");
  await scrollThrough(page);

  for (const name of sections) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  // Nothing that was hidden for an animation may stay hidden.
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          [...document.querySelectorAll<HTMLElement>("main p, main li, main h3, main dd")].filter(
            (element) =>
              !element.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
          ).length,
      ),
    )
    .toBe(0);
});

test("the menu goes to a section, marks it, and works from a project page", async ({ page }) => {
  await page.goto("/projects/simo");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Skills" })
    .click();

  await expect(page).toHaveURL("/#skills");
  await expect(page.getByRole("heading", { level: 2, name: "Skills" })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Skills", exact: true })).toHaveAttribute(
    "aria-current",
    "location",
  );
});

test("a project opens from the home page and links to the other one", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See Drive2Deliver" }).click();
  await expect(page).toHaveURL("/projects/drive2deliver");

  await page.getByRole("navigation", { name: "Other projects" }).getByRole("link").click();
  await expect(page.getByRole("heading", { level: 1, name: "SIMO" })).toBeInViewport();

  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeInViewport();
});

test("choosing a project highlights its skills in the roadmap with the keyboard", async ({
  page,
}) => {
  await page.goto("/#skills");
  const button = page.getByRole("button", { name: "Used in SIMO" });
  await button.focus();
  await page.keyboard.press("Enter");

  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(
    page
      .locator("#skills")
      .getByRole("button", { name: /NestJS/i })
      .first(),
  ).toBeVisible();
  await page
    .getByRole("button", { name: /NestJS/i })
    .first()
    .click();
  await expect(page.getByText(/used in SIMO/i)).toBeVisible();
});

test("the contact page shows the form without profile links", async ({ page }) => {
  await page.goto("/contact");

  await expect(page.getByRole("button", { name: "Submit message" })).toBeVisible();
  await expect(page.getByRole("link", { name: /GitHub/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /LinkedIn/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /ranaaryan620@gmail.com/i })).toHaveCount(0);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("the menu opens, closes with Escape and goes to a section", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: "Menu" });
    const menu = page.getByRole("dialog", { name: "Menu" });

    await open.click();
    await expect(menu).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();

    await open.click();
    await menu.getByRole("link", { name: "Contact" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL("/contact");
  });
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nothing moves and everything is in its final state", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);

    const running = await page.evaluate(() => document.getAnimations().length);
    expect(running).toBe(0);
    // GSAP writes inline styles while it animates, and the smoke canvas stays transparent.
    await expect(page.locator("main [style*='transform'], main [style*='clip-path']")).toHaveCount(
      0,
    );
    await expect(page.locator("#main canvas")).toHaveCSS("opacity", "0");
    await page.mouse.move(200, 200);
    await page.mouse.move(600, 400, { steps: 10 });
    expect(await countDoodlePixels(page)).toBe(0);
    await expect(page.locator("html.lenis")).toHaveCount(0);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the whole page can still be read", async ({ page }) => {
    await page.goto("/");

    for (const name of sections) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(page.getByText("Mentor junior developers.", { exact: true })).toBeVisible();
  });
});
