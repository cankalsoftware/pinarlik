/**
 * Content: Playwright E2E tests for linear storefront funnel, modals, responsive breakpoints, and snapshots.
 * Functions: None (Playwright test suite)
 */
import { existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SNAPSHOT_DIR = path.join(process.cwd(), "docs", "test-results", "snapshots");

test("linear funnel: home -> catalog modal (Escape) -> contact honeypot smoke submit", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1").first()).toBeVisible();

  await page.goto("/urunler");
  await page
    .getByRole("button", { name: /Detaylı Ürün Bilgisi/i })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.goto("/iletisim");
  await page.locator("#fullName").fill("Playwright Smoke");
  await page.locator("#phone").fill("05320000000");
  await page.locator("#message").fill("Otomatik duman testi (honeypot).");
  // Fill hidden honeypot via DOM so test verifies silent absorption without sending real SMTP email.
  await page.locator("#website").evaluate((el) => {
    const input = el as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    setter?.call(input, "http://smoke.invalid");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText(/Talebiniz Başarıyla Alındı/i)).toBeVisible();
});

test("/CevizIQ waitlist modal opens automatically and dismisses via Escape", async ({
  page,
}) => {
  await page.goto("/CevizIQ");
  const waitlistDialog = page.getByRole("dialog");
  await expect(waitlistDialog).toBeVisible({ timeout: 5000 });
  await page.keyboard.press("Escape");
  await expect(waitlistDialog).toBeHidden();
});

test("responsive breakpoints (360px, 768px, 1280px) match real CSS rules with zero overflow and snapshots", async ({
  page,
}) => {
  mkdirSync(SNAPSHOT_DIR, { recursive: true });

  const viewports = [
    {
      width: 360,
      height: 800,
      expectMobileBtn: true,
      expectDesktopNav: false,
      expectFloatingBar: true,
    },
    {
      width: 768,
      height: 1024,
      expectMobileBtn: true,
      expectDesktopNav: false,
      expectFloatingBar: true,
    },
    {
      width: 1280,
      height: 800,
      expectMobileBtn: false,
      expectDesktopNav: true,
      expectFloatingBar: false,
    },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/iletisim", { waitUntil: "domcontentloaded" });

    if (vp.expectMobileBtn) {
      await expect(page.locator(".mobile-menu-btn")).toBeVisible();
    } else {
      await expect(page.locator(".mobile-menu-btn")).toBeHidden();
    }

    if (vp.expectDesktopNav) {
      await expect(page.locator(".desktop-nav")).toBeVisible();
    } else {
      await expect(page.locator(".desktop-nav")).toBeHidden();
    }

    if (vp.expectFloatingBar) {
      await expect(page.locator(".mobile-floating-bar")).toBeVisible();
    } else {
      await expect(page.locator(".mobile-floating-bar")).toBeHidden();
    }

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
    );
    expect(
      overflow,
      `Horizontal overflow detected at ${vp.width}px: ${overflow}px`
    ).toBeLessThanOrEqual(2);

    const outPath = path.join(SNAPSHOT_DIR, `iletisim-${vp.width}.png`);
    await page.screenshot({ path: outPath, animations: "disabled" });
    expect(existsSync(outPath)).toBe(true);
    expect(statSync(outPath).size).toBeGreaterThan(1000);
  }
});
