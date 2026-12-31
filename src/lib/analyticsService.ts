/**
 * Content: Pure server-side validation, zero-IP burst limiting, and aggregation helpers for dual-mode (cookieless aggregate + consented flow) first-party analytics.
 * Functions: isBotUserAgent(ua), isAnalyticsOriginAllowed(origin, siteUrl), sanitizeAnalyticsPath(value),
 *            sanitizeAnalyticsText(value, maxLen), sanitizeReferrerDomain(value), checkAnalyticsBurstLimit(bucketKey, limit, now),
 *            clearAnalyticsBurstBuckets(), validateCollectPayload(raw), getIstanbulDateString(date), resolveDateRange(params, today),
 *            buildAnalyticsSummary(input)
 */
export const ALLOWED_ANALYTICS_EVENTS = new Set([
  "page_view",
  "button_click",
  "cta_click",
  "product_view",
  "tab_switch",
  "ceviziq_action",
  "form_submitted",
]);

export type ValidAnalyticsEventName =
  | "page_view"
  | "button_click"
  | "cta_click"
  | "product_view"
  | "tab_switch"
  | "ceviziq_action"
  | "form_submitted";

export const ALLOWED_DEVICES = new Set(["desktop", "tablet", "mobile"]);
export const MAX_ANALYTICS_BODY_BYTES = 2048;

const DEFAULT_ORIGIN_HOSTS = new Set([
  "pinarlik.com",
  "www.pinarlik.com",
  "localhost",
  "127.0.0.1",
]);

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|go-http-client|axios/i;

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const MAX_BURST_BUCKETS = 5000;
const burstBuckets = new Map<string, { count: number; resetAt: number }>();

export function clearAnalyticsBurstBuckets(): void {
  burstBuckets.clear();
}

export function isBotUserAgent(ua: string): boolean {
  return Boolean(ua && BOT_UA_REGEX.test(ua));
}

export function isAnalyticsOriginAllowed(
  origin: string | null,
  siteUrl: string = process.env.NEXT_PUBLIC_SITE_URL || ""
): boolean {
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    if (DEFAULT_ORIGIN_HOSTS.has(host)) return true;
    if (siteUrl) {
      const configuredHost = new URL(siteUrl).hostname.toLowerCase();
      if (host === configuredHost) return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function sanitizeAnalyticsText(
  value: unknown,
  maxLen: number
): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

export function sanitizeAnalyticsPath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const withoutQuery = value.split("?")[0]?.split("#")[0]?.trim() || "";
  if (!withoutQuery.startsWith("/")) return null;
  const normalized =
    withoutQuery.length > 1 ? withoutQuery.replace(/\/+$/, "") : "/";
  if (normalized.length > 160) return null;
  if (normalized === "/admin" || normalized.startsWith("/admin/")) {
    return null;
  }
  return normalized;
}

export function sanitizeReferrerDomain(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return null;
  if (trimmed === "direct") return "direct";
  try {
    const host = trimmed.includes("://")
      ? new URL(trimmed).hostname.toLowerCase()
      : trimmed.split("/")[0]?.split(":")[0] || "";
    return host ? host.slice(0, 100) : null;
  } catch {
    return null;
  }
}

/**
 * Zero-IP bounded in-memory burst rate limiter:
 * - aggregate mode: keyed by (section, event, element), max 300 / min
 * - consented mode: keyed by ephemeral per-tab flow_id, max 60 / min
 */
export function checkAnalyticsBurstLimit(
  bucketKey: string,
  limit = 60,
  now: number = Date.now()
): boolean {
  if (burstBuckets.size > MAX_BURST_BUCKETS) {
    for (const [key, bucket] of burstBuckets.entries()) {
      if (now > bucket.resetAt) burstBuckets.delete(key);
    }
    if (burstBuckets.size > MAX_BURST_BUCKETS) {
      const oldestKey = burstBuckets.keys().next().value;
      if (oldestKey) burstBuckets.delete(oldestKey);
    }
  }

  const current = burstBuckets.get(bucketKey);
  if (!current || now > current.resetAt) {
    burstBuckets.set(bucketKey, { count: 1, resetAt: now + 60_000 });
    return false;
  }

  current.count += 1;
  return current.count > limit;
}

export interface ValidAggregatePayload {
  mode: "aggregate";
  pagePath: string;
  eventName: ValidAnalyticsEventName;
  sectionName: string;
  elementId: string;
  elementLabel: string;
}

export interface ValidConsentedPayload {
  mode: "consented";
  skipAggregate: boolean;
  flowId: string;
  stepIndex: number;
  pagePath: string;
  eventName: ValidAnalyticsEventName;
  sectionName: string;
  elementId: string;
  elementLabel: string;
  prevEventName: string | null;
  prevElementId: string | null;
  referrerDomain: string | null;
  deviceClass: "desktop" | "tablet" | "mobile" | null;
}

export type ValidateCollectResult =
  | { kind: "skip" }
  | { kind: "error"; status: 400 }
  | { kind: "ok"; payload: ValidAggregatePayload | ValidConsentedPayload };

export function validateCollectPayload(raw: unknown): ValidateCollectResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { kind: "error", status: 400 };
  }

  const body = raw as Record<string, unknown>;
  const pagePath = sanitizeAnalyticsPath(body.page_path);
  if (!pagePath) {
    return { kind: "skip" };
  }

  const eventName =
    typeof body.event_name === "string" ? body.event_name.trim() : "";
  if (!ALLOWED_ANALYTICS_EVENTS.has(eventName)) {
    return { kind: "error", status: 400 };
  }

  const safeEvent = eventName as ValidAnalyticsEventName;
  const sectionName = sanitizeAnalyticsText(body.section_name, 64) || "other";
  const elementId = sanitizeAnalyticsText(body.element_id, 80) || safeEvent;
  const elementLabel = sanitizeAnalyticsText(body.element_label, 80) || "";

  if (body.mode === "aggregate") {
    return {
      kind: "ok",
      payload: {
        mode: "aggregate",
        pagePath,
        eventName: safeEvent,
        sectionName,
        elementId,
        elementLabel,
      },
    };
  }

  const flowId = typeof body.flow_id === "string" ? body.flow_id.trim() : "";
  if (!UUID_REGEX.test(flowId)) {
    return { kind: "error", status: 400 };
  }

  const stepIndexRaw = Number(body.step_index);
  const stepIndex =
    Number.isInteger(stepIndexRaw) && stepIndexRaw >= 1 && stepIndexRaw <= 1000
      ? stepIndexRaw
      : 1;

  const deviceRaw =
    typeof body.device_class === "string"
      ? body.device_class.trim().toLowerCase()
      : null;
  const deviceClass =
    deviceRaw && ALLOWED_DEVICES.has(deviceRaw)
      ? (deviceRaw as "desktop" | "tablet" | "mobile")
      : null;

  return {
    kind: "ok",
    payload: {
      mode: "consented",
      skipAggregate: body.skip_aggregate === true,
      flowId,
      stepIndex,
      pagePath,
      eventName: safeEvent,
      sectionName,
      elementId,
      elementLabel,
      prevEventName: sanitizeAnalyticsText(body.prev_event_name, 40),
      prevElementId: sanitizeAnalyticsText(body.prev_element_id, 80),
      referrerDomain: sanitizeReferrerDomain(body.referrer_domain),
      deviceClass,
    },
  };
}

export function getIstanbulDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

export function addDays(baseDateStr: string, deltaDays: number): string {
  const [y, m, d] = baseDateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function enumerateDates(fromDate: string, toDate: string): string[] {
  const dates: string[] = [];
  let current = fromDate;
  let guard = 0;
  while (current <= toDate && guard < 366) {
    dates.push(current);
    current = addDays(current, 1);
    guard += 1;
  }
  return dates;
}

export function resolveDateRange(
  range: string,
  rawFrom: string,
  rawTo: string,
  today: string = getIstanbulDateString()
): { fromDate: string; toDate: string; range: string } {
  let fromDate = addDays(today, -29);
  let toDate = today;

  if (range === "today") {
    fromDate = today;
  } else if (range === "7d") {
    fromDate = addDays(today, -6);
  } else if (range === "30d") {
    fromDate = addDays(today, -29);
  } else if (range === "90d") {
    fromDate = addDays(today, -89);
  } else if (
    range === "custom" &&
    DATE_REGEX.test(rawFrom) &&
    DATE_REGEX.test(rawTo) &&
    rawFrom <= rawTo
  ) {
    fromDate = rawFrom;
    toDate = rawTo;
  }

  return { fromDate, toDate, range };
}

export interface AnalyticsEventRow {
  event_date: string;
  flow_id: string;
  step_index: number;
  page_path: string;
  event_name: string;
  section_name: string | null;
  element_id: string | null;
  element_label: string | null;
  prev_event_name: string | null;
  prev_element_id: string | null;
  device_class: string | null;
  referrer_domain: string | null;
}

export interface DailyElementCountRow {
  event_date: string;
  section_name: string;
  page_path: string;
  event_name: string;
  element_id: string;
  element_label: string;
  total_count: number;
}

export interface BuildSummaryInput {
  fromDate: string;
  toDate: string;
  range: string;
  sectionFilter: string;
  journeyFrom: string;
  adminEmail: string;
  elementCountsTableReady: boolean;
  dailyElementCounts: DailyElementCountRow[];
  events: AnalyticsEventRow[];
  journeyEvents?: AnalyticsEventRow[];
  nowIso?: string;
}

export function buildAnalyticsSummary(input: BuildSummaryInput) {
  const {
    fromDate,
    toDate,
    range,
    sectionFilter,
    journeyFrom,
    adminEmail,
    elementCountsTableReady,
    dailyElementCounts,
    events,
    journeyEvents = events,
    nowIso = new Date().toISOString(),
  } = input;

  const dateList = enumerateDates(fromDate, toDate);
  const dailyMap = new Map<
    string,
    {
      date: string;
      allVisitorClicks: number;
      allVisitorPageViews: number;
      consentedEvents: number;
      ctaClicks: number;
      conversions: number;
    }
  >();

  for (const d of dateList) {
    dailyMap.set(d, {
      date: d,
      allVisitorClicks: 0,
      allVisitorPageViews: 0,
      consentedEvents: 0,
      ctaClicks: 0,
      conversions: 0,
    });
  }

  const sectionMap = new Map<
    string,
    {
      sectionName: string;
      allVisitorPageViews: number;
      allVisitorCtaClicks: number;
      allVisitorButtonClicks: number;
      consentedPageViews: number;
      ctaClicks: number;
      buttonClicks: number;
      totalInteractions: number;
    }
  >();

  const ensureSection = (name: string) => {
    let entry = sectionMap.get(name);
    if (!entry) {
      entry = {
        sectionName: name,
        allVisitorPageViews: 0,
        allVisitorCtaClicks: 0,
        allVisitorButtonClicks: 0,
        consentedPageViews: 0,
        ctaClicks: 0,
        buttonClicks: 0,
        totalInteractions: 0,
      };
      sectionMap.set(name, entry);
    }
    return entry;
  };

  const availableSectionsSet = new Set<string>();
  const elementMap = new Map<
    string,
    {
      elementId: string;
      elementLabel: string;
      sectionName: string;
      pagePath: string;
      clicks: number;
      days: Set<string>;
    }
  >();

  const conversionMap = new Map<
    string,
    { source: string; prevElement: string | null; count: number }
  >();

  let totalAllVisitorClicks = 0;
  let totalAllVisitorPageViews = 0;
  let totalAllVisitorCtaClicks = 0;
  let allVisitorConversions = 0;

  if (elementCountsTableReady) {
    for (const row of dailyElementCounts) {
      const sName = row.section_name || "other";
      availableSectionsSet.add(sName);
      const sec = ensureSection(sName);
      const day = dailyMap.get(row.event_date);

      if (row.event_name === "page_view") {
        sec.allVisitorPageViews += row.total_count;
        totalAllVisitorPageViews += row.total_count;
        if (day) day.allVisitorPageViews += row.total_count;
      } else {
        totalAllVisitorClicks += row.total_count;
        if (day) day.allVisitorClicks += row.total_count;

        if (row.event_name === "cta_click") {
          sec.allVisitorCtaClicks += row.total_count;
          totalAllVisitorCtaClicks += row.total_count;
          if (day) day.ctaClicks += row.total_count;
        } else if (row.event_name === "form_submitted") {
          allVisitorConversions += row.total_count;
          if (day) day.conversions += row.total_count;
        } else {
          sec.allVisitorButtonClicks += row.total_count;
        }

        const elKey = `${sName}::${row.element_id}`;
        const existing = elementMap.get(elKey);
        if (existing) {
          existing.clicks += row.total_count;
          existing.days.add(row.event_date);
          if (row.element_label) existing.elementLabel = row.element_label;
        } else {
          elementMap.set(elKey, {
            elementId: row.element_id,
            elementLabel: row.element_label || row.element_id,
            sectionName: sName,
            pagePath: row.page_path,
            clicks: row.total_count,
            days: new Set([row.event_date]),
          });
        }
      }
    }
  }

  const flowIds = new Set<string>();
  const deviceCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();

  let totalConsentedCtaClicks = 0;
  let consentedConversions = 0;
  let fallbackElementClicks = 0;

  for (const ev of events) {
    const sName = ev.section_name || "other";
    availableSectionsSet.add(sName);
    flowIds.add(ev.flow_id);

    const day = dailyMap.get(ev.event_date);
    if (day) day.consentedEvents += 1;

    const sec = ensureSection(sName);
    sec.totalInteractions += 1;

    if (ev.device_class) {
      deviceCounts.set(
        ev.device_class,
        (deviceCounts.get(ev.device_class) || 0) + 1
      );
    }
    if (ev.referrer_domain && ev.referrer_domain !== "internal") {
      referrerCounts.set(
        ev.referrer_domain,
        (referrerCounts.get(ev.referrer_domain) || 0) + 1
      );
    }

    if (ev.event_name === "page_view") {
      sec.consentedPageViews += 1;
    } else if (ev.event_name === "cta_click") {
      sec.ctaClicks += 1;
      totalConsentedCtaClicks += 1;
      if (!elementCountsTableReady && day) day.ctaClicks += 1;
    } else if (ev.event_name === "form_submitted") {
      consentedConversions += 1;
      if (!elementCountsTableReady && day) day.conversions += 1;
      const src = ev.element_label || "direct_contact";
      const key = `${src}::${ev.prev_element_id || ""}`;
      const existing = conversionMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        conversionMap.set(key, {
          source: src,
          prevElement: ev.prev_element_id,
          count: 1,
        });
      }
    } else {
      sec.buttonClicks += 1;
    }

    if (!elementCountsTableReady && ev.event_name !== "page_view" && ev.element_id) {
      fallbackElementClicks += 1;
      const elKey = `${sName}::${ev.element_id}`;
      const existing = elementMap.get(elKey);
      if (existing) {
        existing.clicks += 1;
        existing.days.add(ev.event_date);
      } else {
        elementMap.set(elKey, {
          elementId: ev.element_id,
          elementLabel: ev.element_label || ev.element_id,
          sectionName: sName,
          pagePath: ev.page_path,
          clicks: 1,
          days: new Set([ev.event_date]),
        });
      }
    }
  }

  const flows = new Map<string, AnalyticsEventRow[]>();
  for (const ev of journeyEvents) {
    let arr = flows.get(ev.flow_id);
    if (!arr) {
      arr = [];
      flows.set(ev.flow_id, arr);
    }
    arr.push(ev);
  }

  const transitionMap = new Map<
    string,
    {
      fromSection: string;
      fromEvent: string;
      fromElement: string;
      toPage: string;
      toSection: string;
      toEvent: string;
      toElement: string;
      toLabel: string;
      count: number;
    }
  >();

  for (const seq of flows.values()) {
    seq.sort((a, b) => a.step_index - b.step_index);
    for (let i = 0; i < seq.length - 1; i += 1) {
      const curr = seq[i];
      const next = seq[i + 1];
      const currSec = curr.section_name || "other";
      const currEl = curr.element_id || curr.event_name;

      if (
        curr.event_name === "page_view" &&
        next.event_name === "page_view" &&
        curr.page_path === next.page_path
      ) {
        continue;
      }

      if (journeyFrom !== "all" && currSec !== journeyFrom) continue;
      if (journeyFrom === "all" && sectionFilter !== "all" && currSec !== sectionFilter) {
        continue;
      }

      const nextSec = next.section_name || "other";
      const nextEl = next.element_id || next.event_name;
      const tKey = `${currSec}|${currEl}->${nextSec}|${next.event_name}|${nextEl}`;
      const existing = transitionMap.get(tKey);
      if (existing) {
        existing.count += 1;
      } else {
        transitionMap.set(tKey, {
          fromSection: currSec,
          fromEvent: curr.event_name,
          fromElement: currEl,
          toPage: next.page_path,
          toSection: nextSec,
          toEvent: next.event_name,
          toElement: nextEl,
          toLabel: next.element_label || nextEl,
          count: 1,
        });
      }
    }
  }

  const leaderboardDenom = elementCountsTableReady
    ? totalAllVisitorClicks
    : fallbackElementClicks;

  const elementLeaderboard = Array.from(elementMap.values())
    .map((item) => ({
      elementId: item.elementId,
      elementLabel: item.elementLabel,
      sectionName: item.sectionName,
      pagePath: item.pagePath,
      clicks: item.clicks,
      activeDays: item.days.size,
      sharePct:
        leaderboardDenom > 0
          ? Math.round((item.clicks / leaderboardDenom) * 1000) / 10
          : 0,
    }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 50);

  const sectionBreakdown = Array.from(sectionMap.values()).sort(
    (a, b) =>
      b.allVisitorPageViews +
      b.allVisitorButtonClicks +
      b.allVisitorCtaClicks +
      b.totalInteractions -
      (a.allVisitorPageViews +
        a.allVisitorButtonClicks +
        a.allVisitorCtaClicks +
        a.totalInteractions)
  );

  const nextClickTransitions = Array.from(transitionMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 30);

  const conversionAttribution = Array.from(conversionMap.values()).sort(
    (a, b) => b.count - a.count
  );

  const topElement = elementLeaderboard[0] || null;

  return {
    meta: {
      fromDate,
      toDate,
      range,
      sectionFilter,
      journeyFrom,
      adminEmail,
      generatedAt: nowIso,
      truncated: events.length >= 50000 || dailyElementCounts.length >= 50000,
      elementCountsTableReady,
    },
    kpis: {
      totalAllVisitorClicks: elementCountsTableReady
        ? totalAllVisitorClicks
        : fallbackElementClicks,
      totalAllVisitorPageViews,
      totalAllVisitorCtaClicks: elementCountsTableReady
        ? totalAllVisitorCtaClicks
        : totalConsentedCtaClicks,
      totalConsentedEvents: events.length,
      uniqueFlows: flowIds.size,
      contactConversions: elementCountsTableReady
        ? allVisitorConversions
        : consentedConversions,
      consentedConversions,
      topElement: topElement
        ? {
            elementId: topElement.elementId,
            label: topElement.elementLabel,
            clicks: topElement.clicks,
          }
        : null,
    },
    dailySeries: Array.from(dailyMap.values()),
    sectionBreakdown,
    elementLeaderboard,
    nextClickTransitions,
    conversionAttribution,
    devices: Array.from(deviceCounts.entries())
      .map(([device, count]) => ({ device, count }))
      .sort((a, b) => b.count - a.count),
    referrers: Array.from(referrerCounts.entries())
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),
    availableSections: Array.from(availableSectionsSet).sort(),
  };
}
