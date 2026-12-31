/**
 * Content: Unit tests for dual-mode first-party analytics validation, zero-IP burst limiting, private path exclusion, and summary aggregation.
 * Functions: None (node:test suite)
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  buildAnalyticsSummary,
  checkAnalyticsBurstLimit,
  clearAnalyticsBurstBuckets,
  isAnalyticsOriginAllowed,
  isBotUserAgent,
  sanitizeAnalyticsPath,
  validateCollectPayload,
} from "@/lib/analyticsService";

test("sanitizeAnalyticsPath strips queries/hashes and blocks /admin routes", () => {
  assert.equal(sanitizeAnalyticsPath("/urunler/?foo=bar#top"), "/urunler");
  assert.equal(sanitizeAnalyticsPath("/"), "/");
  assert.equal(sanitizeAnalyticsPath("/admin"), null);
  assert.equal(sanitizeAnalyticsPath("/admin/analytics"), null);
  assert.equal(sanitizeAnalyticsPath("not-a-path"), null);
});

test("isBotUserAgent and isAnalyticsOriginAllowed filter crawlers and foreign origins", () => {
  assert.equal(isBotUserAgent("Googlebot/2.1"), true);
  assert.equal(isBotUserAgent("curl/8.0"), true);
  assert.equal(isBotUserAgent("Mozilla/5.0 Chrome/130"), false);

  assert.equal(isAnalyticsOriginAllowed(null), true);
  assert.equal(isAnalyticsOriginAllowed("https://www.pinarlik.com"), true);
  assert.equal(isAnalyticsOriginAllowed("https://pinarlik.com"), true);
  assert.equal(isAnalyticsOriginAllowed("http://localhost:3000"), true);
  assert.equal(isAnalyticsOriginAllowed("https://evil.example.com"), false);
});

test("validateCollectPayload supports cookieless aggregate mode and consented UUID flow mode", () => {
  // Aggregate mode requires no flow_id, no storage, no IP/PII
  const agg = validateCollectPayload({
    mode: "aggregate",
    page_path: "/urunler?ref=test",
    event_name: "cta_click",
    section_name: "urunler",
    element_id: "cta_whatsapp",
    element_label: "WhatsApp",
  });
  assert.equal(agg.kind, "ok");
  if (agg.kind === "ok") {
    assert.equal(agg.payload.mode, "aggregate");
    assert.equal(agg.payload.pagePath, "/urunler");
  }

  // Consented mode rejects invalid UUID flow_id
  const badFlow = validateCollectPayload({
    mode: "consented",
    flow_id: "not-a-uuid",
    page_path: "/",
    event_name: "button_click",
  });
  assert.deepEqual(badFlow, { kind: "error", status: 400 });

  // Consented mode accepts valid UUID flow_id + skip_aggregate
  const goodFlow = validateCollectPayload({
    mode: "consented",
    skip_aggregate: true,
    flow_id: "11111111-2222-4333-8444-555555555555",
    step_index: 3,
    page_path: "/CevizIQ",
    event_name: "page_view",
    section_name: "ceviziq",
    element_id: "page_load_after_consent",
    device_class: "mobile",
    referrer_domain: "https://www.google.com/search?q=ceviz",
  });
  assert.equal(goodFlow.kind, "ok");
  if (goodFlow.kind === "ok" && goodFlow.payload.mode === "consented") {
    assert.equal(goodFlow.payload.skipAggregate, true);
    assert.equal(goodFlow.payload.stepIndex, 3);
    assert.equal(goodFlow.payload.deviceClass, "mobile");
    assert.equal(goodFlow.payload.referrerDomain, "www.google.com");
  }

  // Admin routes are silently skipped
  assert.deepEqual(
    validateCollectPayload({
      mode: "aggregate",
      page_path: "/admin/analytics",
      event_name: "button_click",
    }),
    { kind: "skip" }
  );
});

test("checkAnalyticsBurstLimit enforces bounded zero-IP window limits", () => {
  clearAnalyticsBurstBuckets();
  const t0 = 1_000_000;
  assert.equal(checkAnalyticsBurstLimit("agg:home:cta_click:call", 2, t0), false);
  assert.equal(checkAnalyticsBurstLimit("agg:home:cta_click:call", 2, t0 + 100), false);
  assert.equal(checkAnalyticsBurstLimit("agg:home:cta_click:call", 2, t0 + 200), true);
  assert.equal(checkAnalyticsBurstLimit("agg:home:cta_click:call", 2, t0 + 61_000), false);
});

test("buildAnalyticsSummary combines 100% cookieless totals with consented movement transitions", () => {
  const summary = buildAnalyticsSummary({
    fromDate: "2026-12-30",
    toDate: "2026-12-31",
    range: "custom",
    sectionFilter: "all",
    journeyFrom: "all",
    adminEmail: "bilgi@pinarlik.com",
    elementCountsTableReady: true,
    dailyElementCounts: [
      {
        event_date: "2026-12-30",
        section_name: "home",
        page_path: "/",
        event_name: "page_view",
        element_id: "page_load",
        element_label: "/",
        total_count: 10,
      },
      {
        event_date: "2026-12-30",
        section_name: "home",
        page_path: "/",
        event_name: "cta_click",
        element_id: "cta_whatsapp",
        element_label: "WhatsApp",
        total_count: 4,
      },
      {
        event_date: "2026-12-31",
        section_name: "iletisim",
        page_path: "/iletisim",
        event_name: "form_submitted",
        element_id: "contact_form_submitted",
        element_label: "Doğal Kabuklu Ceviz",
        total_count: 1,
      },
    ],
    events: [
      {
        event_date: "2026-12-30",
        flow_id: "11111111-2222-4333-8444-555555555555",
        step_index: 1,
        page_path: "/",
        event_name: "page_view",
        section_name: "home",
        element_id: "page_load",
        element_label: "/",
        prev_event_name: null,
        prev_element_id: null,
        device_class: "mobile",
        referrer_domain: "google.com",
      },
      {
        event_date: "2026-12-30",
        flow_id: "11111111-2222-4333-8444-555555555555",
        step_index: 2,
        page_path: "/",
        event_name: "cta_click",
        section_name: "home",
        element_id: "cta_whatsapp",
        element_label: "WhatsApp",
        prev_event_name: "page_view",
        prev_element_id: "page_load",
        device_class: "mobile",
        referrer_domain: "google.com",
      },
    ],
    nowIso: "2026-12-31T12:00:00.000Z",
  });

  assert.equal(summary.kpis.totalAllVisitorPageViews, 10);
  assert.equal(summary.kpis.totalAllVisitorClicks, 5);
  assert.equal(summary.kpis.totalAllVisitorCtaClicks, 4);
  assert.equal(summary.kpis.contactConversions, 1);
  assert.equal(summary.kpis.uniqueFlows, 1);
  assert.equal(summary.elementLeaderboard[0]?.elementId, "cta_whatsapp");
  assert.equal(summary.elementLeaderboard[0]?.sharePct, 80);
  assert.equal(summary.nextClickTransitions.length, 1);
  assert.equal(summary.nextClickTransitions[0]?.fromElement, "page_load");
  assert.equal(summary.nextClickTransitions[0]?.toElement, "cta_whatsapp");
});
