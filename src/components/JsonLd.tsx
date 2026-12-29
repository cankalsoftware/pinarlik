import React from "react";
import { PRODUCTS } from "@/data/products";
import { INSTAGRAM_PROFILE_URL } from "@/data/instagram";
import { SITE_CONTACT } from "@/data/site";
import { SITE_NAME, SITE_URL, serializeJsonLd, toAbsoluteUrl } from "@/lib/seo";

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
        telephone: SITE_CONTACT.phoneE164,
        email: SITE_CONTACT.email,
        priceRange: "₺₺",
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONTACT.address.streetAddress,
          addressLocality: SITE_CONTACT.address.locality,
          addressRegion: SITE_CONTACT.address.region,
          postalCode: SITE_CONTACT.address.postalCode,
          addressCountry: SITE_CONTACT.address.countryCode,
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
            telephone: SITE_CONTACT.phoneE164,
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
          INSTAGRAM_PROFILE_URL,
        ],
        knowsAbout: [
          "Chetner (Chandler) cinsi ince kabuklu doğal ceviz",
          "El emeği ayıklanmış kelebek iç ceviz",
          "Güneşte kurutulmuş katkısız doğal erik",
          "Doğal ham yayla ve çam petek balı",
          "CevizIQ yapay zeka ceviz sayımı ve bahçe yönetimi uygulaması",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Pınarlık Doğal Gıda Ürünleri Kataloğu",
          itemListElement: PRODUCTS.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            description: product.shortDescription,
            url: `${SITE_URL}/urunler#${product.id}`,
            image: toAbsoluteUrl(product.images[0]),
          })),
        },
        description:
          "Denizli Tavas Pınarlık'tan yeni hasat Chetner cinsi ince kabuklu doğal ceviz, el emeği kelebek iç ceviz, güneşte kurutulmuş doğal erik, ham bal ve CevizIQ akıllı tarım uygulaması.",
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
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(knowledgeGraph) }}
    />
  );
}
