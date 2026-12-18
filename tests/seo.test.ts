import assert from "node:assert/strict";
import test from "node:test";
import { PRODUCTS } from "@/data/products";
import {
  SITE_PAGES,
  SITE_URL,
  buildCatalogItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

test("buildPageMetadata aligns homepage canonical trailing slash with SITE_PAGES", () => {
  const homeMeta = buildPageMetadata({
    path: "",
    title: "Ana Sayfa",
    description: "Deneme açıklaması",
  });
  assert.equal(homeMeta.alternates?.canonical, SITE_PAGES[0].url);
  assert.equal(homeMeta.alternates?.canonical, `${SITE_URL}/`);
  assert.equal(homeMeta.openGraph?.url, `${SITE_URL}/`);

  const productsMeta = buildPageMetadata({
    path: "/urunler",
    title: "Ürünlerimiz",
    description: "Ürünler açıklaması",
  });
  assert.equal(productsMeta.alternates?.canonical, `${SITE_URL}/urunler`);
});

test("buildCatalogItemListJsonLd emits clean ListItem schema without bare Product or price-less Offer", () => {
  const schema = buildCatalogItemListJsonLd(PRODUCTS, "Pınarlık Kataloğu");
  assert.equal(schema["@type"], "ItemList");
  assert.equal(schema.numberOfItems, PRODUCTS.length);
  assert.equal(schema.itemListElement.length, PRODUCTS.length);

  for (const [idx, item] of schema.itemListElement.entries()) {
    assert.equal(item["@type"], "ListItem");
    assert.equal(item.position, idx + 1);
    assert.ok(item.url.startsWith(`${SITE_URL}/urunler#`));
    assert.ok(item.image.every((img) => img.startsWith(`${SITE_URL}/images/`)));
  }

  const serialized = JSON.stringify(schema);
  assert.equal(serialized.includes('"@type":"Product"'), false);
  assert.equal(serialized.includes('"@type":"Offer"'), false);
});
