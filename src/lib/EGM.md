# src/lib

## Overview
Site-wide SEO, IndexNow configuration and submission adapter (`indexnowService.ts`), Next.js `Metadata` construction, Schema.org JSON-LD builders, and contact submission/mailer orchestration (`contactService.ts`).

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
- `[contactService.ts:ContactValidationResult]`, `[contactService.ts:ContactEmailMessage]`, `[contactService.ts:ContactMailer]`, `[contactService.ts:ContactSubmissionDeps]`, `[contactService.ts:ContactSubmissionResult]` - Types/interfaces for contact payload validation, rendered emails, injectable mailer adapter, and submission outcomes.
- `[contactService.ts:escapeHtml]` - Escapes HTML special characters (`&`, `<`, `>`, `"`, `'`) before template interpolation.
- `[contactService.ts:sanitizeHeaderValue]` - Strips CR/LF newlines from header values (`subject`, `replyTo`).
- `[contactService.ts:validateContactPayload]` - Validates and trims contact fields, enforces max field lengths, and validates optional email syntax.
- `[contactService.ts:buildContactEmail]` - Builds sanitized plain-text and HTML notification emails for a validated `ContactFormData` payload.
- `[contactService.ts:createSmtpMailerFromEnv]` - Creates a Nodemailer `[contactService.ts:ContactMailer]` from env vars when real non-placeholder SMTP credentials exist.
- `[contactService.ts:processContactSubmission]` - Orchestrates validation, SMTP delivery (or PII-free fallback logging), and structured HTTP status outcomes (`200`, `400`, `500`).
- `[indexnowService.ts:INDEXNOW_ENDPOINT]`, `[indexnowService.ts:INDEXNOW_TIMEOUT_MS]` - Canonical IndexNow API endpoint and 10-second submission timeout constant.
- `[indexnowService.ts:IndexNowFetcher]`, `[indexnowService.ts:IndexNowSubmissionResult]` - Injectable HTTP fetcher type and structured submission response interface.
- `[indexnowService.ts:resolveIndexNowUrls]` - Filters requested URLs to valid `SITE_URL`-prefixed strings, falling back to `INDEXNOW_URLS`.
- `[indexnowService.ts:buildIndexNowMetadata]` - Builds the static IndexNow configuration, sitemap, and `llms*.txt` discovery payload.
- `[indexnowService.ts:submitIndexNowUrls]` - Submits resolved URLs to `INDEXNOW_ENDPOINT` with `AbortSignal.timeout(INDEXNOW_TIMEOUT_MS)`.

## Invariants
- `[seo.ts:toAbsoluteUrl]` - Leaves URLs matching `/^https?:\/\//i` unchanged; prepends `"/"` if absent before prefixing `[seo.ts:SITE_URL]`.
- `[seo.ts:INDEXNOW_URLS]` - Derived directly from `[seo.ts:SITE_PAGES]` so IndexNow URLs stay aligned with defined site pages.
- `[seo.ts:buildPageMetadata]` - Sets `alternates.canonical` to `path ? `${SITE_URL}${path}` : SITE_URL`, appends `| ${SITE_NAME}` in OpenGraph/Twitter titles unless `title` already includes `"Pınarlık"`, and sets `openGraph.locale` to `"tr_TR"`.
- `[seo.ts:buildWebPageJsonLd]` - Sets `inLanguage` to `"tr-TR"` and links `isPartOf` (`${SITE_URL}/#website`) and `about` (`${SITE_URL}/#organization`).
- `[seo.ts:buildProductSchema]` - Anchors `@id` and `offers.url` to `${SITE_URL}/urunler#${product.id}` and requires `[index.ts:Product]` fields.
- `[contactService.ts:validateContactPayload]` - Pure function requiring non-empty trimmed `fullName`, `phone`, and `message`, enforcing per-field max lengths and email syntax when provided, and defaulting empty `productInterest` to `"Genel Bilgi"`.
- `[contactService.ts:buildContactEmail]` - Pure builder that HTML-escapes all user fields, strips non-dialable characters from `tel:` links, and sanitizes header inputs against CRLF injection.
- `[contactService.ts:createSmtpMailerFromEnv]` - Rejects placeholder passwords (`BURAYA_SIFRENIZI_YAZINIZ`, `your_smtp_password_here`), applies `10s`/`15s` SMTP socket timeouts, defaults `CONTACT_RECEIVER_EMAIL` to `SITE_CONTACT.email`, and verifies TLS certificates by default unless `SMTP_TLS_REJECT_UNAUTHORIZED === "false"`.
- `[contactService.ts:processContactSubmission]` - Propagates SMTP delivery failures as HTTP `500` (`ok: false`) instead of silently returning success, and logs only non-PII metadata in fallback mode.
- `[indexnowService.ts:resolveIndexNowUrls]` - Retains only string items starting with `SITE_URL`; falls back to `INDEXNOW_URLS` when input is missing or empty.
- `[indexnowService.ts:submitIndexNowUrls]` - Applies `AbortSignal.timeout(INDEXNOW_TIMEOUT_MS)` and treats `response.ok`, `200`, or `202` as `success: true`.

## Side Effects
- `[contactService.ts:createSmtpMailerFromEnv]` - Reads `process.env` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_TLS_REJECT_UNAUTHORIZED`, `CONTACT_RECEIVER_EMAIL`).
- `[contactService.ts:processContactSubmission]` - Sends outbound SMTP mail via injected or Nodemailer `ContactMailer`, or logs non-PII fallback/error summaries via `console.info`/`console.error`.
- `[indexnowService.ts:submitIndexNowUrls]` - Issues an outbound `POST` HTTP request to `https://api.indexnow.org/indexnow` with `{ host, key, keyLocation, urlList }`.

## Verification
- Run: `pnpm exec eslint src/lib/seo.ts src/lib/contactService.ts src/lib/indexnowService.ts`
- Run: `pnpm run build`
