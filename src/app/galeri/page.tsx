import React from "react";
import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";
import { STATIC_GALLERY_ITEMS } from "@/data/gallery";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/galeri",
  title: "Fotoğraf Galerisi & Instagram",
  description:
    "Denizli Tavas Pınarlık ceviz bahçelerimizden kelebek iç ceviz kırımına, güneşte erik kurutma sergilerinden yayla arılığına kadar güncel hasat fotoğrafları ve Instagram akışı.",
  keywords: [
    "pınarlık galeri",
    "ceviz hasadı fotoğrafları",
    "kelebek iç ceviz görselleri",
    "güneşte kuru erik sergisi",
    "pinarlik instagram",
  ],
  ogImage: "/images/ceviz_instagram_2025.jpg",
  ogImageAlt: "Pınarlık Bahçesinden ve Hasattan Güncel Kareler",
});

export default function GalleryPage() {
  const galleryPageSchema = buildWebPageJsonLd({
    path: "/galeri",
    name: "Fotoğraf Galerisi & Instagram | Pınarlık Doğal Gıda Ürünleri",
    description:
      "Pınarlık ceviz, kuru erik, yayla balı ve doğal sera üretiminden gerçek bahçe fotoğrafları.",
    pageType: "ImageGallery",
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Fotoğraf Galerisi", path: "/galeri" },
  ]);

  const imageListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pınarlık Bahçe ve Hasat Fotoğrafları",
    itemListElement: STATIC_GALLERY_ITEMS.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "ImageObject",
        name: item.title,
        description: item.description,
        contentUrl: toAbsoluteUrl(item.image),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(galleryPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(imageListSchema) }}
      />
      <GalleryClient />
    </>
  );
}
