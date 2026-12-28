import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Your Name" },
  { path: "/about", heading: "About" },
  { path: "/experience", heading: "Experience" },
  { path: "/projects", heading: "Projects" },
  { path: "/contact", heading: "Contact" },
];

for (const { path, heading } of pages) {
  test(`${path} loads and has no accessibility problems`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

for (const path of ["/missing", "/projects/missing"]) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
}

test("the menu opens another page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About" }).click();

  await expect(page).toHaveURL("/about");
  await expect(page.getByRole("heading", { level: 1, name: "About" })).toBeVisible();
});
