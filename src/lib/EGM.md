# src/lib

## Overview
Site-wide SEO, IndexNow configuration, Next.js `Metadata` construction, and Schema.org JSON-LD builders for pages, breadcrumbs, FAQs, and products.

## Interface
- `[seo.ts:SITE_URL]` - Canonical site origin constant (`"https://www.pinarlik.com"`).
- `[seo.ts:SITE_NAME]` - Site display name constant (`"Pınarlık Doğal Gıda Ürünleri"`).
- `[seo.ts:INDEXNOW_HOST]` - IndexNow host constant (`"www.pinarlik.com"`).
- `[seo.ts:INDEXNOW_KEY]` - Public IndexNow verification key constant.
- `[seo.ts:INDEXNOW_KEY_LOCATION]` - Full URL to the IndexNow verification `.txt` key file.
- `[seo.ts:SitePageDef]` - Page definition interface for sitemap and IndexNow registration (`path`, `url`, `label`, `changeFrequency`, `priority`).
- `[seo.ts:SITE_PAGES]` - Ordered list of 8 canonical site pages (`""`, `"/urunler"`, `"/CevizIQ"`, `"/hakkimizda"`, `"/zaman-cizelgesi"`, `"/galeri"`, `"/iletisim"`, `"/indexnow"`).
- `[seo.ts:INDEXNOW_URLS]` - URL string array derived from `[seo.ts:SITE_PAGES]`.
- `[seo.ts:toAbsoluteUrl]` - Normalizes a relative path or `http(s)` URL into an absolute URL under `[seo.ts:SITE_URL]`.
- `[seo.ts:PageMetadataOptions]` - Input options interface for `[seo.ts:buildPageMetadata]`.
- `[seo.ts:buildPageMetadata]` - Builds Next.js `Metadata` with canonical URL, `tr_TR` OpenGraph metadata, and `summary_large_image` Twitter card.
- `[seo.ts:buildBreadcrumbJsonLd]` - Builds Schema.org `BreadcrumbList` JSON-LD from `{ name, path }[]`.
- `[seo.ts:buildWebPageJsonLd]` - Builds Schema.org `WebPage` (or `AboutPage`, `CollectionPage`, `ContactPage`, `ImageGallery`) JSON-LD with `SpeakableSpecification`.
- `[seo.ts:buildFaqJsonLd]` - Builds Schema.org `FAQPage` JSON-LD from `{ question, answer }[]`.
- `[seo.ts:buildProductSchema]` - Builds Schema.org `Product` JSON-LD from `[index.ts:Product]` (`../types/EGM.md`) with `TRY` offer details.

## Invariants
- `[seo.ts:toAbsoluteUrl]` - Leaves URLs matching `/^https?:\/\//i` unchanged; prepends `"/"` if absent before prefixing `[seo.ts:SITE_URL]`.
- `[seo.ts:INDEXNOW_URLS]` - Derived directly from `[seo.ts:SITE_PAGES]` so IndexNow URLs stay aligned with defined site pages.
- `[seo.ts:buildPageMetadata]` - Sets `alternates.canonical` to `path ? `${SITE_URL}${path}` : SITE_URL`, appends `| ${SITE_NAME}` in OpenGraph/Twitter titles unless `title` already includes `"Pınarlık"`, and sets `openGraph.locale` to `"tr_TR"`.
- `[seo.ts:buildWebPageJsonLd]` - Sets `inLanguage` to `"tr-TR"` and links `isPartOf` (`${SITE_URL}/#website`) and `about` (`${SITE_URL}/#organization`).
- `[seo.ts:buildProductSchema]` - Anchors `@id` and `offers.url` to `${SITE_URL}/urunler#${product.id}` and requires `[index.ts:Product]` fields.

## Side Effects
- None

## Verification
- Run: `pnpm exec eslint src/lib/seo.ts`
- Run: `pnpm run build`
