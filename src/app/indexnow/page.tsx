import React from "react";
import type { Metadata } from "next";
import IndexNowClient from "@/components/IndexNowClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    path: "/indexnow",
    title: "IndexNow, AEO, GEO & SEO Merkezi",
    description:
      "Pınarlık Doğal Gıda Ürünleri ve CevizIQ sayfalarını IndexNow protokolü üzerinden Bing, Yandex, Seznam ve yapay zeka arama motorlarına anında bildirme merkezi.",
    keywords: [
      "IndexNow",
      "AEO",
      "GEO",
      "llms.txt",
      "Pınarlık SEO",
      "CevizIQ indeksleme",
    ],
  }),
  robots: { index: false, follow: false },
};

export default function IndexNowPage() {
  const webPageSchema = buildWebPageJsonLd({
    path: "/indexnow",
    name: "IndexNow, AEO, GEO & SEO Protokolü | Pınarlık",
    description:
      "Pınarlık web sitesinin tüm sayfalarını arama ve yapay zeka motorlarına anında ileten IndexNow merkezi.",
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "IndexNow & SEO Merkezi", path: "/indexnow" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndexNowClient />
    </>
  );
}
