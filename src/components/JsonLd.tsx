import React from "react";
import { PRODUCTS } from "@/data/products";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export default function JsonLd() {
  const knowledgeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "Store", "AgriculturalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: [
          "Pınarlık Ceviz",
          "Pınarlık Doğal Ürünler",
          "Pinarlik Dogal Gida",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo.png`,
        },
        image: [
          `${SITE_URL}/images/ic_ceviz_kelebek.jpg`,
          `${SITE_URL}/images/chetner_kabuklu_ic_ceviz.jpg`,
          `${SITE_URL}/images/kuru_erik_dogal.jpg`,
        ],
        telephone: "+905323739605",
        email: "bilgi@pinarlik.com",
        priceRange: "₺₺",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Pınarlık Mahallesi, Bahçeler Mevkii",
          addressLocality: "Tavas",
          addressRegion: "Denizli",
          postalCode: "20500",
          addressCountry: "TR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 37.5756,
          longitude: 29.0722,
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: "Denizli",
          },
          {
            "@type": "AdministrativeArea",
            name: "Ege Bölgesi",
          },
          {
            "@type": "Country",
            name: "Türkiye",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+905323739605",
            contactType: "sales",
            areaServed: "TR",
            availableLanguage: ["Turkish"],
          },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "21:00",
          },
        ],
        sameAs: [
          "https://www.instagram.com/pinarlik_dogal_gida_urunleri/",
          "https://walnut.pinarlik.com",
        ],
        knowsAbout: [
          "Chetner (Chandler) cinsi ince kabuklu doğal ceviz",
          "El emeği ayıklanmış kelebek iç ceviz",
          "Güneşte kurutulmuş katkısız doğal erik",
          "Doğal ham yayla ve çam petek balı",
          "WalnutIQ yapay zeka ceviz sayımı ve bahçe yönetimi uygulaması",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Pınarlık Doğal Gıda Ürünleri Kataloğu",
          itemListElement: PRODUCTS.map((product) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: product.name,
              url: `${SITE_URL}/urunler#${product.id}`,
            },
          })),
        },
        description:
          "Denizli Tavas Pınarlık'tan yeni hasat Chetner cinsi ince kabuklu doğal ceviz, el emeği kelebek iç ceviz, güneşte kurutulmuş doğal erik, ham bal ve WalnutIQ akıllı tarım uygulaması.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "tr-TR",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeGraph) }}
    />
  );
}
