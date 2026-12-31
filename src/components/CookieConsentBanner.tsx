/**
 * Content: Smart-hybrid fixed-bottom cookie consent banner rendering Turkish KVKK (TR) or English UK GDPR/PECR (UK/EEA) notices wired to Google Consent Mode v2, with automatic UK suppression when AdSense CMP manages consent.
 * Functions: CookieConsentBanner(), CookiePreferencesButton(props), applyConsent(choice)
 */
"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  readRegionFromCookieString,
  resolvePrivacyRegion,
  type PrivacyRegion,
} from "@/lib/region";
import { clearAnalyticsFlowState } from "@/lib/analytics";
import { ADSENSE_CLIENT_ID, ADSENSE_MANAGES_UK_CMP } from "@/lib/seo";

const STORAGE_KEY = "pinarlik_cookie_consent";
const CONSENT_EVENT = "pinarlik-consent-change";

export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): ConsentChoice | "unset" {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === "granted" || val === "denied") {
      return val;
    }
  } catch {
    // Ignore storage access failures in restricted browser contexts.
  }
  return "unset";
}

function getConsentServerSnapshot(): ConsentChoice | "unset" | "ssr" {
  return "ssr";
}

function getRegionSnapshot(): PrivacyRegion {
  try {
    const params = new URLSearchParams(window.location.search);
    const override = params.get("region");
    if (override) {
      return resolvePrivacyRegion(null, override);
    }
    const fromCookie = readRegionFromCookieString(document.cookie);
    if (fromCookie) {
      return fromCookie;
    }
  } catch {
    // Fallback cleanly to default region.
  }
  return "tr";
}

function getRegionServerSnapshot(): PrivacyRegion | "ssr" {
  return "ssr";
}

/** Persist the visitor's cookie preference and push an update to Google Consent Mode v2. */
export function applyConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Ignore storage write failures.
  }

  if (choice === "denied") {
    clearAnalyticsFlowState();
  }

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
      analytics_storage: choice,
    });
  }

  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Clear the stored preference so the consent banner opens again for re-selection. */
export function CookiePreferencesButton({
  label = "Çerez Tercihlerimi Güncelle",
}: {
  label?: string;
}) {
  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    clearAnalyticsFlowState();
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleReset}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        borderRadius: "8px",
        border: "1px solid var(--primary-800)",
        backgroundColor: "var(--primary-800)",
        color: "#ffffff",
        fontSize: "0.9rem",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      <ShieldCheck size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

/** Compact fixed-position cookie consent banner adapting between TR (KVKK) and UK/EEA (UK GDPR/PECR). */
export default function CookieConsentBanner() {
  const consent = useSyncExternalStore(
    subscribe,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const region = useSyncExternalStore(
    subscribe,
    getRegionSnapshot,
    getRegionServerSnapshot
  );

  if (consent !== "unset" || region === "ssr") {
    return null;
  }

  // Hand UK/EEA consent strictly to Google AdSense's certified CMP when enabled in the future.
  if (region === "uk" && ADSENSE_MANAGES_UK_CMP) {
    return null;
  }

  const isUk = region === "uk";
  const hasAdSense = Boolean(ADSENSE_CLIENT_ID);

  return (
    <div
      role="region"
      aria-label={isUk ? "Cookie Preferences" : "Çerez Tercihleri"}
      className="cookie-consent-banner"
      style={{
        position: "fixed",
        left: "16px",
        right: "16px",
        bottom: "16px",
        zIndex: 1100,
        maxWidth: "720px",
        margin: "0 auto",
        padding: "16px 20px",
        borderRadius: "14px",
        backgroundColor: "#143326",
        color: "#f8fafc",
        border: "1px solid rgba(216, 243, 220, 0.25)",
        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "14px",
      }}
    >
      <div style={{ flex: "1 1 280px", fontSize: "0.86rem", lineHeight: 1.55 }}>
        {isUk ? (
          <>
            <strong style={{ color: "#d8f3dc" }}>Privacy &amp; Cookies (UK GDPR / PECR):</strong>{" "}
            {hasAdSense
              ? "Optional analytics (Google Analytics) and advertising (Google AdSense) cookies stay off until you consent. Read our "
              : "Optional analytics cookies (Google Analytics) stay off until you consent. Read our "}
            <Link
              href="/privacy-policy"
              style={{
                color: "#faedcd",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
                fontWeight: 600,
              }}
            >
              Privacy &amp; Cookie Policy
            </Link>{" "}
            for details.
          </>
        ) : (
          <>
            <strong style={{ color: "#d8f3dc" }}>Gizlilik ve Çerezler (KVKK):</strong>{" "}
            {hasAdSense
              ? "Ziyaretçi istatistikleri (Google Analytics) ve reklam hizmetleri (Google AdSense) yalnızca onayınızla etkinleştirilir. Ayrıntılar için "
              : "Ziyaretçi istatistikleri (Google Analytics) yalnızca onayınızla etkinleştirilir. Ayrıntılar için "}
            <Link
              href="/gizlilik-politikasi"
              style={{
                color: "#faedcd",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
                fontWeight: 600,
              }}
            >
              Gizlilik ve Çerez Politikası
            </Link>{" "}
            sayfamızı inceleyebilirsiniz.
          </>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => applyConsent("denied")}
          style={{
            padding: "9px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(248, 250, 252, 0.45)",
            backgroundColor: "transparent",
            color: "#f8fafc",
            fontSize: "0.84rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {isUk ? "Essential Only" : "Sadece Zorunlu"}
        </button>
        <button
          type="button"
          onClick={() => applyConsent("granted")}
          style={{
            padding: "9px 16px",
            borderRadius: "8px",
            border: "1px solid #d8f3dc",
            backgroundColor: "#d8f3dc",
            color: "#143326",
            fontSize: "0.84rem",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {isUk ? "Accept All" : "Tümünü Kabul Et"}
        </button>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .cookie-consent-banner {
            bottom: 78px !important;
          }
        }
      `}</style>
    </div>
  );
}
