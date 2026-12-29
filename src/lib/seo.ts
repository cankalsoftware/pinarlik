import type { Metadata } from "next";
import type { Product } from "@/types";

const DEFAULT_SITE_URL = "https://www.pinarlik.com";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (!raw) return DEFAULT_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/** Normalize and validate an opt-in Google AdSense publisher ID (returns `null` when unset or placeholder). */
export function normalizeAdSenseClientId(rawValue?: string): string | null {
  const cleaned = rawValue?.trim().replace(/[^A-Za-z0-9_-]/g, "");
  if (!cleaned || !/^(?:ca-)?pub-\d{8,}$/.test(cleaned)) {
    return null;
  }
  return cleaned.startsWith("ca-") ? cleaned : `ca-${cleaned}`;
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Pınarlık Doğal Gıda Ürünleri";
export const INDEXNOW_HOST = new URL(SITE_URL).host;
export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() || "e87b64a1d520421db945952d73d9e8fa";
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    ?.trim()
    .replace(/[^A-Za-z0-9_-]/g, "") || "G-45QQJZLKJ1";
export const ADSENSE_CLIENT_ID: string | null = normalizeAdSenseClientId(
  process.env.NEXT_PUBLIC_ADSENSE_PUB_ID
);
export const ADSENSE_MANAGES_UK_CMP =
  Boolean(ADSENSE_CLIENT_ID) &&
  process.env.NEXT_PUBLIC_ADSENSE_MANAGES_UK_CMP?.trim().toLowerCase() === "true";

export interface SitePageDef {
  path: string;
  url: string;
  label: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}

export const SITE_PAGES: SitePageDef[] = [
  {
    path: "",
    url: `${SITE_URL}/`,
    label: "Ana Sayfa",
    changeFrequency: "daily",
    priority: 1.0,
  },
  {
    path: "/urunler",
    url: `${SITE_URL}/urunler`,
    label: "Ürünlerimiz",
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    path: "/CevizIQ",
    url: `${SITE_URL}/CevizIQ`,
    label: "CevizIQ Mobil Uygulaması",
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    path: "/hakkimizda",
    url: `${SITE_URL}/hakkimizda`,
    label: "Hakkımızda & Bahçemiz",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/zaman-cizelgesi",
    url: `${SITE_URL}/zaman-cizelgesi`,
    label: "Hasat Zaman Çizelgesi",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/galeri",
    url: `${SITE_URL}/galeri`,
    label: "Fotoğraf Galerisi & Instagram",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/iletisim",
    url: `${SITE_URL}/iletisim`,
    label: "İletişim & Sipariş",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/gizlilik-politikasi",
    url: `${SITE_URL}/gizlilik-politikasi`,
    label: "Gizlilik ve Çerez Politikası",
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    path: "/privacy-policy",
    url: `${SITE_URL}/privacy-policy`,
    label: "Privacy & Cookie Policy (UK)",
    changeFrequency: "monthly",
    priority: 0.4,
  },
];

export const INDEXNOW_URLS = SITE_PAGES.map((p) => p.url);

/** Safely serialize JSON-LD payloads for inline script tags by escaping `<`. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export interface PageMetadataOptions {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogType?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  path,
  title,
  description,
  keywords,
  ogImage = "/images/ic_ceviz_kelebek.jpg",
  ogImageAlt = `${SITE_NAME} - Denizli Tavas Pınarlık`,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogType = "website",
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
  const absoluteOgImage = toAbsoluteUrl(ogImage);
  const fullTitle = title.includes("Pınarlık") ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "tr_TR",
      type: ogType,
      images: [
        {
          url: absoluteOgImage,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteOgImage],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}${item.path}` : SITE_URL,
    })),
  };
}

export function buildWebPageJsonLd({
  path,
  name,
  description,
  pageType = "WebPage",
  speakableSelectors = ["h1", ".section-title", ".section-subtitle"],
  mainEntityId,
}: {
  path: string;
  name: string;
  description: string;
  pageType?:
    | "WebPage"
    | "AboutPage"
    | "CollectionPage"
    | "ContactPage"
    | "ImageGallery";
  speakableSelectors?: string[];
  mainEntityId?: string;
}) {
  const url = path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "tr-TR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}

export function buildFaqJsonLd(
  items: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Build a Schema.org ItemList using clean ListItem entries (without price-less
 * Offer or bare Product nodes, since pricing is quoted via phone/WhatsApp).
 */
export function buildCatalogItemListJsonLd(products: Product[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      "@id": `${SITE_URL}/urunler#${product.id}`,
      url: `${SITE_URL}/urunler#${product.id}`,
      name: product.name,
      description: product.fullDescription,
      image: product.images.map(toAbsoluteUrl),
    })),
  };
}
