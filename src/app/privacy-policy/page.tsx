/**
 * Content: English UK GDPR and PECR Privacy & Cookie Policy page disclosing transient SMTP inquiry handling, Consent Mode v2 analytics, inactive/opt-in AdSense note, Instagram links, and ICO rights.
 * Functions: PrivacyPolicyUkPage()
 */
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Cookie,
  FileText,
  Users,
  Globe,
} from "lucide-react";
import { CookiePreferencesButton } from "@/components/CookieConsentBanner";
import { INSTAGRAM_PROFILE_URL } from "@/data/instagram";
import { SITE_CONTACT } from "@/data/site";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/privacy-policy",
  title: "Privacy & Cookie Policy (UK GDPR & PECR)",
  description:
    "Pınarlık Doğal Gıda Ürünleri UK GDPR and PECR privacy notice covering contact form handling, Consent Mode v2 analytics preferences, opt-in advertising status, and ICO data protection rights.",
  keywords: [
    "pinarlik privacy policy",
    "pinarlik cookie policy",
    "UK GDPR privacy notice",
    "PECR cookies",
  ],
});

const sectionCardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid var(--border-light)",
  borderRadius: "16px",
  padding: "28px",
  boxShadow: "0 4px 16px rgba(27, 67, 50, 0.05)",
};

export default function PrivacyPolicyUkPage() {
  const webPageSchema = buildWebPageJsonLd({
    path: "/privacy-policy",
    name: "Privacy & Cookie Policy (UK GDPR & PECR) | Pınarlık Doğal Gıda Ürünleri",
    description:
      "English privacy and cookie notice for UK and EEA visitors under UK GDPR and PECR.",
    mainEntityId: `${SITE_URL}/#organization`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Privacy & Cookie Policy (UK)", path: "/privacy-policy" },
  ]);

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      {/* Header Banner */}
      <section
        style={{
          backgroundColor: "var(--primary-900)",
          color: "#ffffff",
          padding: "56px 0",
        }}
      >
        <div className="container" style={{ maxWidth: "820px", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              backgroundColor: "rgba(216, 243, 220, 0.14)",
              color: "#d8f3dc",
              fontSize: "0.84rem",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            <span>UK GDPR &amp; PECR Privacy Notice</span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
              lineHeight: 1.2,
              marginBottom: "14px",
              color: "#ffffff",
            }}
          >
            Privacy &amp; Cookie Policy
          </h1>
          <p style={{ color: "#e2e8f0", fontSize: "1.02rem", lineHeight: 1.65, marginBottom: "16px" }}>
            Information for United Kingdom and European visitors about how{" "}
            <strong>Pınarlık Doğal Gıda Ürünleri</strong> handles personal data and
            cookies. Last updated: <strong>29 December 2026</strong>.
          </p>
          <Link
            href="/gizlilik-politikasi"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "#faedcd",
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            <Globe size={15} aria-hidden="true" />
            <span>Türkçe KVKK ve Çerez Politikası</span>
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div
          className="container"
          style={{
            maxWidth: "860px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* 1. Data Controller */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Users size={20} aria-hidden="true" />
              <span>1. Data Controller</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "14px" }}>
              The data controller responsible for personal data processed through{" "}
              <strong>www.pinarlik.com</strong> is{" "}
              <strong>Pınarlık Doğal Gıda Ürünleri</strong> (Denizli, Turkey).
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                color: "var(--text-main)",
                fontSize: "0.95rem",
              }}
            >
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MapPin size={16} aria-hidden="true" color="#2d6a4f" />
                <span>{SITE_CONTACT.address.fullDisplay}</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Phone size={16} aria-hidden="true" color="#2d6a4f" />
                <a
                  href={SITE_CONTACT.phoneHref}
                  style={{ color: "var(--primary-800)", fontWeight: 600 }}
                >
                  +90 532 373 96 05
                </a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Mail size={16} aria-hidden="true" color="#2d6a4f" />
                <a
                  href={SITE_CONTACT.emailHref}
                  style={{ color: "var(--primary-800)", fontWeight: 600 }}
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
            </ul>
          </article>

          {/* 2. Contact Form & Waitlist Data */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FileText size={20} aria-hidden="true" />
              <span>2. How We Process Inquiry Data</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              This website has no user accounts, login system, or customer database.
              When you submit the{" "}
              <Link
                href="/iletisim"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                contact form
              </Link>{" "}
              or the{" "}
              <Link
                href="/CevizIQ"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                CevizIQ
              </Link>{" "}
              notification waitlist, your name, phone number, email address, and
              message are forwarded transiently over an encrypted email connection
              solely to respond to your request. We do not store inquiry details in a
              website database or write them into server error logs.
            </p>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              Your lawful basis under UK GDPR is responding to your explicit request
              / legitimate interest in replying to direct trade or product inquiries.
              We never sell your personal information to third parties.
            </p>
          </article>

          {/* 3. Cookies, Region Detection, Analytics & Advertising */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Cookie size={20} aria-hidden="true" />
              <span>3. Cookies, Analytics &amp; Advertising (UK GDPR &amp; PECR)</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              Under UK GDPR and the Privacy and Electronic Communications Regulations
              (PECR), all non-essential analytics and advertising storage defaults to{" "}
              <strong>denied</strong> until you choose to accept via our cookie
              banner (implemented using Google Consent Mode v2).
            </p>
            <ul
              style={{
                paddingLeft: "20px",
                color: "var(--text-main)",
                lineHeight: 1.75,
                marginBottom: "18px",
              }}
            >
              <li>
                <strong>Essential preference &amp; region cookies:</strong> A
                strictly necessary browser record remembers your cookie choice
                (<code>granted</code> / <code>denied</code>), and a non-tracking{" "}
                <code>pinarlik_region</code> cookie (<code>tr</code> or{" "}
                <code>uk</code>, read from the hosting provider&apos;s country header
                without storing your IP address) ensures we display the right legal
                notice for your region.
              </li>
              <li>
                <strong>Cookieless aggregate button &amp; page counters:</strong>{" "}
                Even without optional consent, we record strictly anonymous daily
                totals (date, section, page path, button ID, and count only) with
                zero cookies, zero browser storage, zero session/flow IDs, and zero
                IP addresses or personal data.
              </li>
              <li>
                <strong>Opt-in movement flow analytics (first-party Supabase):</strong>{" "}
                Only after you click <em>Accept All</em>, ephemeral per-tab{" "}
                <code>sessionStorage</code> keys (
                <code>pinarlik_analytics_flow_id</code>,{" "}
                <code>pinarlik_analytics_step_index</code>, and{" "}
                <code>pinarlik_analytics_last_event</code>) record anonymised
                next-click navigation sequences hosted securely on Supabase (never
                names, emails, or form inputs). Withdrawing consent clears these
                keys immediately.
              </li>
              <li>
                <strong>Google Analytics (GA4):</strong> Runs only in denied/cookieless
                mode by default and collects analytics cookies only after you click{" "}
                <em>Accept All</em>.
              </li>
              <li>
                <strong>Google AdSense (currently inactive):</strong> Advertising
                scripts are currently disabled on the live site. If Google AdSense is
                ever re-enabled in the future, UK and EEA consent will be managed via
                Google&apos;s certified consent platform so there are no conflicting
                popups. You can also manage Google ad controls at{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--primary-800)",
                    textDecoration: "underline",
                    fontWeight: 600,
                  }}
                >
                  Google Ad Settings
                </a>
                .
              </li>
            </ul>
            <CookiePreferencesButton label="Update Cookie Preferences" />
          </article>

          {/* 4. External Links & Instagram */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
              }}
            >
              4. External Links &amp; Instagram Gallery
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              Public gallery posts from our official{" "}
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                Instagram account
              </a>{" "}
              are fetched server-side without embedding third-party tracking widgets.
              When you follow external links (such as Instagram, WhatsApp, or Google
              Maps), those platforms apply their own privacy policies.
            </p>
          </article>

          {/* 5. UK GDPR Rights & ICO */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
              }}
            >
              5. Your Rights Under UK GDPR &amp; Complaints
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              You have the right to request access to, rectification of, or erasure of
              personal data we hold about you, to restrict or object to processing,
              and to withdraw consent for optional cookies at any time using the
              button above. To exercise these rights, contact{" "}
              <a
                href={SITE_CONTACT.emailHref}
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                {SITE_CONTACT.email}
              </a>
              .
            </p>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              If you are located in the United Kingdom and remain dissatisfied with
              our response, you also have the right to lodge a complaint with the{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                Information Commissioner&apos;s Office (ICO)
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
