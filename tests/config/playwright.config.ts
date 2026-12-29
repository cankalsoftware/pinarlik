/**
 * Content: Playwright E2E, HTTP/proxy integration, responsive snapshot, and axe-core accessibility runner config.
 * Functions: None (default-exported Playwright config)
 */
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "../e2e",
  outputDir: "../../docs/test-results",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ["html", { open: "never", outputFolder: "../../docs/playwright-report" }],
    ["list"],
  ],
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "pnpm exec next start -H 127.0.0.1 -p 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
