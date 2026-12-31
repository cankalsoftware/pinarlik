/**
 * Content: Public-route page-view and delegated button/link click tracker (cookieless aggregate totals without consent; per-tab movement flows + GA4 with consent). Never runs on /admin routes.
 * Functions: PageViewTracker()
 */
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  clearAnalyticsFlowState,
  hasAnalyticsConsent,
  isPrivatePath,
  resolveSectionName,
  trackEvent,
  type AnalyticsEventName,
} from "@/lib/analytics";

function sanitizeLabel(raw: string): string {
  return raw
    .replace(/\+?9?0?\s*5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/g, "[tel]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 64);
}

function deriveClickMetadata(target: HTMLElement): {
  eventName: AnalyticsEventName;
  elementId: string;
  elementLabel: string;
} | null {
  const explicitId = target.dataset.trackId;
  const explicitLabel = target.dataset.trackLabel;
  const explicitEvent = target.dataset.trackEvent as
    | AnalyticsEventName
    | undefined;

  const isAnchor = target.tagName === "A";
  const href = isAnchor ? target.getAttribute("href") || "" : "";

  if (explicitId) {
    return {
      eventName:
        explicitEvent || (isAnchor || href.startsWith("tel:") || href.startsWith("https://wa.me/") ? "cta_click" : "button_click"),
      elementId: explicitId.slice(0, 80),
      elementLabel: sanitizeLabel(explicitLabel || target.getAttribute("aria-label") || target.textContent || explicitId),
    };
  }

  if (isAnchor && href.startsWith("tel:")) {
    return { eventName: "cta_click", elementId: "cta_phone_call", elementLabel: "Telefonla Ara" };
  }
  if (isAnchor && href.includes("wa.me/")) {
    return { eventName: "cta_click", elementId: "cta_whatsapp", elementLabel: "WhatsApp" };
  }
  if (isAnchor && href.startsWith("mailto:")) {
    return { eventName: "cta_click", elementId: "cta_email", elementLabel: "E-Posta" };
  }
  if (isAnchor && href.includes("instagram.com")) {
    return { eventName: "cta_click", elementId: "cta_instagram", elementLabel: "Instagram" };
  }

  const label = sanitizeLabel(
    target.getAttribute("aria-label") || target.textContent || ""
  );
  if (isAnchor && href) {
    const cleanHref = href.split("?")[0]?.split("#")[0] || href;
    const slug = toSlug(cleanHref || label) || "link";
    return {
      eventName: "cta_click",
      elementId: `link_${slug}`.slice(0, 80),
      elementLabel: label || cleanHref.slice(0, 80),
    };
  }

  if (target.tagName === "BUTTON") {
    const slug = toSlug(label) || "button";
    return {
      eventName: "button_click",
      elementId: `btn_${slug}`.slice(0, 80),
      elementLabel: label || "Button",
    };
  }

  return null;
}

export function PageViewTracker() {
  const pathname = usePathname() || "/";
  const lastAggregatePathRef = useRef<string | null>(null);
  const lastConsentedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (isPrivatePath(pathname)) return;
    if (lastAggregatePathRef.current === pathname) return;

    const consented = hasAnalyticsConsent();
    lastAggregatePathRef.current = pathname;
    if (consented) {
      lastConsentedPathRef.current = pathname;
    }

    trackEvent({
      eventName: "page_view",
      pagePath: pathname,
      sectionName: resolveSectionName(pathname),
      elementId: "page_load",
      elementLabel: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    const handleConsentChange = () => {
      const granted = hasAnalyticsConsent();
      if (!granted) {
        clearAnalyticsFlowState();
        lastConsentedPathRef.current = null;
        return;
      }

      const currentPath = window.location.pathname || "/";
      if (isPrivatePath(currentPath)) return;
      if (lastConsentedPathRef.current === currentPath) return;

      lastConsentedPathRef.current = currentPath;
      trackEvent({
        eventName: "page_view",
        pagePath: currentPath,
        sectionName: resolveSectionName(currentPath),
        elementId: "page_load_after_consent",
        elementLabel: currentPath,
        skipAggregate: lastAggregatePathRef.current === currentPath,
      });
    };

    window.addEventListener("pinarlik-consent-change", handleConsentChange);
    return () => {
      window.removeEventListener("pinarlik-consent-change", handleConsentChange);
    };
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const currentPath = window.location.pathname || "/";
      if (isPrivatePath(currentPath)) return;

      const node = event.target as HTMLElement | null;
      const actionable = node?.closest?.("a, button") as HTMLElement | null;
      if (!actionable || actionable.dataset.trackIgnore === "true") return;
      if (actionable.tagName === "BUTTON" && actionable.getAttribute("type") === "submit") {
        // Submit buttons are tracked explicitly on confirmed submission (`form_submitted`)
        return;
      }

      const meta = deriveClickMetadata(actionable);
      if (!meta) return;

      trackEvent({
        eventName: meta.eventName,
        pagePath: currentPath,
        sectionName: resolveSectionName(currentPath),
        elementId: meta.elementId,
        elementLabel: meta.elementLabel,
      });
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, { capture: true });
    };
  }, []);

  return null;
}
