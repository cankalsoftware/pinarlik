/**
 * Content: First-party dual-mode analytics collector accepting stateless all-visitor aggregate counts and consented per-tab movement flows.
 * Functions: POST(req)
 */
import { NextRequest, NextResponse } from "next/server";
import {
  checkAnalyticsBurstLimit,
  isAnalyticsOriginAllowed,
  isBotUserAgent,
  MAX_ANALYTICS_BODY_BYTES,
  validateCollectPayload,
} from "@/lib/analyticsService";
import { createSupabaseAdminClient } from "@/lib/supabaseServer";

function emptyResponse(status = 204) {
  return new NextResponse(null, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    if (process.env.ANALYTICS_ENABLED === "false") {
      return emptyResponse(204);
    }

    if (!isAnalyticsOriginAllowed(req.headers.get("origin"))) {
      return emptyResponse(403);
    }

    const ua = req.headers.get("user-agent") || "";
    if (isBotUserAgent(ua)) {
      return emptyResponse(204);
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_ANALYTICS_BODY_BYTES) {
      return emptyResponse(413);
    }

    const rawText = await req.text();
    if (!rawText || Buffer.byteLength(rawText, "utf8") > MAX_ANALYTICS_BODY_BYTES) {
      return emptyResponse(400);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return emptyResponse(400);
    }

    const validation = validateCollectPayload(parsed);
    if (validation.kind === "skip") {
      return emptyResponse(204);
    }
    if (validation.kind === "error") {
      return emptyResponse(validation.status);
    }

    const payload = validation.payload;

    if (payload.mode === "aggregate") {
      const aggKey = `agg:${payload.sectionName}:${payload.eventName}:${payload.elementId}`;
      if (checkAnalyticsBurstLimit(aggKey, 300)) {
        return emptyResponse(429);
      }
    } else if (checkAnalyticsBurstLimit(`flow:${payload.flowId}`, 60)) {
      return emptyResponse(429);
    }

    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      return emptyResponse(204);
    }

    const incrementAggregate = async () => {
      try {
        await supabase.rpc("increment_daily_element_count", {
          p_section_name: payload.sectionName,
          p_page_path: payload.pagePath,
          p_event_name: payload.eventName,
          p_element_id: payload.elementId,
          p_element_label: payload.elementLabel,
        });
      } catch {
        // Non-fatal if analytics_daily_element_counts SQL migration has not been executed yet
      }
    };

    if (payload.mode === "aggregate") {
      await incrementAggregate();
      return emptyResponse(204);
    }

    await Promise.all([
      payload.skipAggregate ? Promise.resolve() : incrementAggregate(),
      supabase.from("analytics_events").insert({
        flow_id: payload.flowId,
        step_index: payload.stepIndex,
        page_path: payload.pagePath,
        event_name: payload.eventName,
        section_name: payload.sectionName,
        element_id: payload.elementId,
        element_label: payload.elementLabel || null,
        prev_event_name: payload.prevEventName,
        prev_element_id: payload.prevElementId,
        referrer_domain: payload.referrerDomain,
        device_class: payload.deviceClass,
      }),
    ]);

    return emptyResponse(204);
  } catch {
    return emptyResponse(204);
  }
}
