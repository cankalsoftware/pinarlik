/**
 * Content: Launches Lighthouse CI (`lhci autorun`) using Playwright's bundled Chromium executable so no global Chrome is required.
 * Functions: runLighthouse()
 */
import { spawnSync } from "node:child_process";
import { chromium } from "@playwright/test";

function runLighthouse() {
  const chromePath = chromium.executablePath();
  console.log(`[lighthouse] Using Chromium executable: ${chromePath}`);

  const result = spawnSync(
    "pnpm",
    ["exec", "lhci", "autorun", "--config=tests/config/lighthouserc.cjs"],
    {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      CHROME_PATH: chromePath,
    },
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

runLighthouse();
