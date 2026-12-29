/**
 * Content: Unit tests for TR/UK privacy-region detection, cookie parsing, and opt-in AdSense ID normalization.
 * Functions: None (`node:test` suite)
 */
import assert from "node:assert/strict";
import test from "node:test";
import { readRegionFromCookieString, resolvePrivacyRegion } from "@/lib/region";
import { normalizeAdSenseClientId } from "@/lib/seo";

test("resolvePrivacyRegion maps UK/EEA headers to uk, TR/other to tr, and honors query overrides", () => {
  assert.equal(resolvePrivacyRegion("GB"), "uk");
  assert.equal(resolvePrivacyRegion("de"), "uk");
  assert.equal(resolvePrivacyRegion("FR"), "uk");
  assert.equal(resolvePrivacyRegion("TR"), "tr");
  assert.equal(resolvePrivacyRegion("US"), "tr");
  assert.equal(resolvePrivacyRegion(null), "tr");
  assert.equal(resolvePrivacyRegion(undefined), "tr");

  assert.equal(resolvePrivacyRegion("TR", "uk"), "uk");
  assert.equal(resolvePrivacyRegion("GB", "tr"), "tr");
  assert.equal(resolvePrivacyRegion("TR", "eu"), "uk");
});

test("readRegionFromCookieString extracts valid pinarlik_region cookie values only", () => {
  assert.equal(readRegionFromCookieString("foo=bar; pinarlik_region=uk; baz=1"), "uk");
  assert.equal(readRegionFromCookieString("pinarlik_region=tr"), "tr");
  assert.equal(readRegionFromCookieString("pinarlik_region=invalid"), null);
  assert.equal(readRegionFromCookieString(""), null);
});

test("normalizeAdSenseClientId disables AdSense for empty/placeholder values and normalizes pub- IDs", () => {
  assert.equal(normalizeAdSenseClientId(undefined), null);
  assert.equal(normalizeAdSenseClientId(""), null);
  assert.equal(normalizeAdSenseClientId("   "), null);
  assert.equal(normalizeAdSenseClientId("your_Adsense_ID"), null);
  assert.equal(
    normalizeAdSenseClientId("pub-0334661948018289"),
    "ca-pub-0334661948018289"
  );
  assert.equal(
    normalizeAdSenseClientId("ca-pub-0334661948018289"),
    "ca-pub-0334661948018289"
  );
});
