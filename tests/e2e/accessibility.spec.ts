/**
 * Content: Automated WCAG 2.0/2.1 A/AA accessibility checks using `@axe-core/playwright` across core routes.
 * Functions: None (Playwright test suite)
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/urunler", "/CevizIQ", "/iletisim", "/gizlilik-politikasi", "/privacy-policy"];

for (const route of ROUTES) {
  test(`axe-core WCAG A/AA check on ${route} has zero critical violations`, async ({
    page,
  }) => {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const critical = results.violations.filter((v) => v.impact === "critical");
    const serious = results.violations.filter((v) => v.impact === "serious");

    if (serious.length > 0) {
      const details = serious.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target.join(" "),
          summary: n.failureSummary?.replace(/\s+/g, " ").trim(),
        })),
      }));
      console.warn(
        `[axe] ${route} serious findings (${serious.length}):`,
        JSON.stringify(details)
      );
    }

    expect(
      critical,
      `Critical WCAG violations on ${route}: ${critical.map((v) => v.id).join(", ")}`
    ).toEqual([]);
    expect(
      serious,
      `Serious WCAG violations on ${route}: ${serious.map((v) => v.id).join(", ")}`
    ).toEqual([]);
  });
}
