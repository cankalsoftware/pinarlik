import React from "react";
import type { Metadata } from "next";
import ProductsCatalogClient from "@/components/ProductsCatalogClient";
import { PRODUCTS } from "@/data/products";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONTACT } from "@/data/site";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildProductSchema,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/urunler",
  title: "Doğal Ceviz, Kelebek İç Ceviz, Kuru Erik & Ham Bal Ürünlerimiz",
  description:
    `Denizli Tavas Pınarlık'tan yeni sezon Chetner (Chandler) ince kabuklu doğal ceviz, ayıklanmış kelebek iç ceviz, güneşte kurutulmuş doğal erik, ham yayla balı ve ev tarhanası. Sipariş: ${SITE_CONTACT.phoneDisplay}.`,
  keywords: [
    "doğal kabuklu ceviz",
    "chetner ceviz",
    "chandler ceviz",
    "kelebek iç ceviz",
    "güneşte kurutulmuş erik",
    "doğal ham bal",
    "köy tarhanası",
    "toptan ceviz fiyatları",
  ],
  ogImage: "/images/chetner_kabuklu_ic_ceviz.jpg",
  ogImageAlt: "Pınarlık Chetner Kabuklu Ceviz ve Ayıklanmış Kelebek İç Ceviz",
});

export default function ProductsPage() {
  const productFaqs = FAQ_ITEMS.filter(
    (item) => item.category === "urunler" || item.category === "kalite"
  );

  const collectionSchema = buildWebPageJsonLd({
    path: "/urunler",
    name: "Pınarlık Doğal Ürünlerimiz | Ceviz, Kuru Erik, Bal & Köy Mahsulleri",
    description:
      "Denizli Pınarlık bahçelerinden doğrudan satışa sunulan kabuklu ceviz, kelebek iç ceviz, güneşte kuru erik, ham bal ve köy kiler ürünleri.",
    pageType: "CollectionPage",
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Ürünlerimiz", path: "/urunler" },
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pınarlık Doğal Gıda Ürünleri Kataloğu",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: buildProductSchema(product),
    })),
  };

  const faqSchema = buildFaqJsonLd(productFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ProductsCatalogClient />
    </>
  );
}
