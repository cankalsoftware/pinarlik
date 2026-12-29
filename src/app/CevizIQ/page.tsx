import React from "react";
import type { Metadata } from "next";
import { Smartphone } from "lucide-react";
import CevizIQShowcase from "@/components/CevizIQShowcase";
import CevizIQHero from "@/components/ceviziq/CevizIQHero";
import CevizIQFeaturesSection from "@/components/ceviziq/CevizIQFeaturesSection";
import CevizIQAudiencesSection from "@/components/ceviziq/CevizIQAudiencesSection";
import CevizIQFaqAndCta from "@/components/ceviziq/CevizIQFaqAndCta";
import CevizIQWaitlistModal from "@/components/ceviziq/CevizIQWaitlistModal";
import {
  CEVIZIQ_FAQ,
  CEVIZIQ_FEATURES,
  CEVIZIQ_SCREENS,
  CEVIZIQ_WHO_IS_IT_FOR_FAQ,
  CEVIZIQ_WORKFLOW_STEPS,
} from "@/data/cevizIQ";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/CevizIQ",
  title: "CevizIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
  description:
    "Pınarlık tarafından ceviz üreticileri ve toptancılar için geliştirilen CevizIQ mobil uygulaması: Yapay zeka kamera ile ağaç ve yer cevizi sayımı, 12 aylık bakım takvimi, akıllı bahçe sensörleri, %100 çevrimdışı çalışma ve üreticiden satıcıya ceviz pazaryeri.",
  keywords: [
    "CevizIQ",
    "ceviz sayım uygulaması",
    "yapay zeka ceviz verim tahmini",
    "ceviz bahçesi bakım takvimi",
    "akıllı tarım sensörü",
    "ceviz pazaryeri",
    "Chandler ceviz bakımı",
    "Pınarlık mobil uygulama",
  ],
  ogImage: "/images/ceviziq/gui-bahce-ozet.png",
  ogImageWidth: 860,
  ogImageHeight: 1780,
  ogImageAlt: "CevizIQ Mobil Uygulama Bahçe Özeti Ekranı",
});

export default function CevizIQPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/CevizIQ#software`,
    name: "CevizIQ: Ceviz Bakımı ve Yapay Zeka Sayımı",
    operatingSystem: "Android, iOS",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Tarım ve Bahçe Yönetimi",
    inLanguage: "tr-TR",
    url: `${SITE_URL}/CevizIQ`,
    description:
      "Ceviz üreticileri için yapay zeka kamera sayımı, hasat yer cevizi tarayıcı, 12 aylık bakım takvimi, akıllı sensör takibi ve üreticiden satıcıya ceviz pazaryeri uygulaması.",
    featureList: CEVIZIQ_FEATURES.map((f) => f.title),
    screenshot: CEVIZIQ_SCREENS.map((s) => toAbsoluteUrl(s.image)),
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
  };

  const webPageSchema = buildWebPageJsonLd({
    path: "/CevizIQ",
    name: "CevizIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
    description:
      "Android ve iOS için geliştirilen CevizIQ ceviz bahçesi yönetim ve yapay zeka verim sayım uygulaması tanıtım sayfası.",
    mainEntityId: `${SITE_URL}/CevizIQ#software`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "CevizIQ Mobil Uygulaması", path: "/CevizIQ" },
  ]);

  const faqSchema = buildFaqJsonLd([
    CEVIZIQ_WHO_IS_IT_FOR_FAQ,
    ...CEVIZIQ_FAQ.map((item) => ({ question: item.q, answer: item.a })),
  ]);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Bahçede 4 Adımda CevizIQ Nasıl Kullanılır?",
    description:
      "Parsel kurulumundan günlük bakım takibine, yapay zeka kamera sayımından üreticiden satıcıya ticarete CevizIQ kullanım adımları.",
    step: CEVIZIQ_WORKFLOW_STEPS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.description,
    })),
  };

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(softwareSchema) }}
      />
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToSchema) }}
      />

      <CevizIQHero />

      {/* 2. Interactive Turkish GUI Showcase */}
      <section
        id="arayuz-galerisi"
        className="section-padding"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge badge-primary">
              <Smartphone size={14} />
              <span>Uygulama Detayları</span>
            </div>
            <h2 className="section-title">
              Güneş Işığında Okunabilen Akıllı Ceviz Bahçesi Deneyimi
            </h2>
            <p className="section-subtitle">
              Açık Ceviz Yeşili tasarım diliyle saha koşullarında göz yormayan
              CevizIQ ekranlarını aşağıdan sekme seçerek veya görsellere
              tıklayarak yakından inceleyin.
            </p>
          </div>

          <CevizIQShowcase />
        </div>
      </section>

      <CevizIQFeaturesSection />
      <CevizIQAudiencesSection />
      <CevizIQFaqAndCta />
      <CevizIQWaitlistModal />
    </div>
  );
}
