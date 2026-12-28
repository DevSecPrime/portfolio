import { defineConfig, devices } from "@playwright/test";

// Not 3000, so the tests never reuse a development server by accident.
const port = 3100;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  use: { baseURL: `http://localhost:${port}`, trace: "on-first-retry" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Tests the production build: run `npm run build` first.
  webServer: { command: `npm run start -- --port ${port}`, port },
});
