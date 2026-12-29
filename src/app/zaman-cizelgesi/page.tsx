import React from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import GrowthTimeline from "@/components/GrowthTimeline";
import { FARM_TIMELINE } from "@/data/timeline";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/data/site";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/zaman-cizelgesi",
  title: "Hasat Zaman Çizelgesi & Bahçe Gelişimi",
  description:
    "Pınarlık bahçelerimizin 12 aylık doğal üretim takvimi: İlkbahar uyanışından güneşte erik kurutmaya, Eylül-Ekim ceviz hasadından kelebek ayıklama ve kış budamasına uzanan süreç.",
  keywords: [
    "ceviz hasat zamanı",
    "erik kurutma dönemi",
    "pınarlık bahçe takvimi",
    "denizli ceviz hasadı ne zaman",
    "doğal tarım zaman çizelgesi",
  ],
  ogImage: "/images/ceviz_l.jpg",
  ogImageAlt: "Pınarlık Bahçesi Yıllık Hasat ve Gelişim Zaman Çizelgesi",
});

export default function TimelinePage() {
  const webPageSchema = buildWebPageJsonLd({
    path: "/zaman-cizelgesi",
    name: "Bahçemizin Hasat & Gelişim Zaman Çizelgesi | Pınarlık",
    description:
      "Denizli Pınarlık ceviz ve meyve bahçelerinin ilkbahardan kış budamasına 6 dönemlik yıllık doğal üretim takvimi.",
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Zaman Çizelgesi", path: "/zaman-cizelgesi" },
  ]);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Pınarlık Bahçesi Yıllık Ceviz ve Meyve Üretim Takvimi",
    description:
      "İlkbahar uyanışından sonbahar ceviz hasadına ve kış budamasına kadar Pınarlık doğal üretim aşamaları.",
    step: FARM_TIMELINE.map((milestone, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `${milestone.period} — ${milestone.title}`,
      text: milestone.description,
      ...(milestone.image ? { image: toAbsoluteUrl(milestone.image) } : {}),
    })),
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToSchema) }}
      />

      {/* Header Banner */}
      <section style={{
        backgroundColor: "var(--primary-900)",
        color: "#ffffff",
        padding: "60px 0",
        position: "relative"
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <div className="badge badge-gold" style={{ marginBottom: "14px" }}>
            <Calendar size={14} />
            <span>Doğanın Takvimi</span>
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "14px" }}>
            Bahçemizin Hasat &amp; Gelişim Zaman Çizelgesi
          </h1>
          <p className="section-subtitle" style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Ağaçlarımızın bahar aylarında çiçeklenmesinden yaz güneşinde erik kurutmaya, sonbahar ceviz hasadından kış dinlenmesine kadar tüm süreçlerimiz.
          </p>
        </div>
      </section>

      {/* Main Timeline Component */}
      <GrowthTimeline />

      {/* Action CTA */}
      <section style={{ backgroundColor: "#ffffff", padding: "60px 0" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "700px" }}>
          <h3 style={{ fontSize: "1.8rem", color: "var(--primary-900)", marginBottom: "14px" }}>
            Yeni Sezon Mahsullerimizden Ayırtın
          </h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "28px" }}>
            Hasat dönemlerinde en taze ceviz ve güneşte kurutulmuş erik mahsulünü ilk alanlardan olmak için bizimle doğrudan iletişime geçebilirsiniz.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a href={SITE_CONTACT.phoneHref} className="btn btn-primary" style={{ padding: "14px 30px" }}>
              <Phone size={18} />
              <span>{SITE_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl("Merhaba, yeni sezon hasat tarihleri ve sipariş hakkında bilgi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ padding: "14px 30px" }}
            >
              <MessageCircle size={18} />
              <span>WhatsApp Sipariş</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
