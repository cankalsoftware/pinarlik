# src/lib

## Overview
Site-wide SEO, IndexNow configuration and admin-gated submission adapter (`indexnowService.ts`), Next.js `Metadata` construction, Schema.org JSON-LD builders, in-memory rate limiter (`rateLimit.ts`), contact validation/mailer orchestration (`contactService.ts`), and cached Meta/Instagram Graph API feed adapter (`instagramService.ts`).

## Interface
- `[seo.ts:SITE_URL]` - Env-overridable canonical site origin (`NEXT_PUBLIC_SITE_URL`, defaulting to `"https://www.pinarlik.com"`).
- `[seo.ts:SITE_NAME]` - Site display name constant (`"Pınarlık Doğal Gıda Ürünleri"`).
- `[seo.ts:INDEXNOW_HOST]` - IndexNow host derived from `[seo.ts:SITE_URL]`.
- `[seo.ts:INDEXNOW_KEY]` - Public IndexNow verification key (env-overridable via `INDEXNOW_KEY`).
- `[seo.ts:INDEXNOW_KEY_LOCATION]` - Full URL to the IndexNow verification `.txt` key file.
- `[seo.ts:GA_MEASUREMENT_ID]`, `[seo.ts:ADSENSE_CLIENT_ID]` - Sanitized public Google Analytics and AdSense client IDs sourced from `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_ADSENSE_PUB_ID` (normalizing `pub-*` -> `ca-pub-*`).
- `[seo.ts:SitePageDef]` - Page definition interface for sitemap and IndexNow registration (`path`, `url`, `label`, `changeFrequency`, `priority`).
- `[seo.ts:SITE_PAGES]` - Ordered list of 7 canonical public site pages (`""`, `"/urunler"`, `"/CevizIQ"`, `"/hakkimizda"`, `"/zaman-cizelgesi"`, `"/galeri"`, `"/iletisim"`). `"/indexnow"` is intentionally excluded as a `noindex` operator route.
- `[seo.ts:INDEXNOW_URLS]` - URL string array derived from `[seo.ts:SITE_PAGES]`.
- `[seo.ts:toAbsoluteUrl]` - Normalizes a relative path or `http(s)` URL into an absolute URL under `[seo.ts:SITE_URL]`.
- `[seo.ts:PageMetadataOptions]` - Input options interface for `[seo.ts:buildPageMetadata]`.
- `[seo.ts:buildPageMetadata]` - Builds Next.js `Metadata` with canonical URL, `tr_TR` OpenGraph metadata, and `summary_large_image` Twitter card.
- `[seo.ts:buildBreadcrumbJsonLd]` - Builds Schema.org `BreadcrumbList` JSON-LD from `{ name, path }[]`.
- `[seo.ts:buildWebPageJsonLd]` - Builds Schema.org `WebPage` (or `AboutPage`, `CollectionPage`, `ContactPage`, `ImageGallery`) JSON-LD with `SpeakableSpecification`.
- `[seo.ts:buildFaqJsonLd]` - Builds Schema.org `FAQPage` JSON-LD from `{ question, answer }[]`.
- `[seo.ts:buildCatalogItemListJsonLd]` - Builds Schema.org `ItemList` JSON-LD using `ListItem` entries from `[index.ts:Product]` (`../types/EGM.md`) without price-less `Offer` or bare `Product` nodes.
- `[contactService.ts:ContactSubmissionType]`, `[contactService.ts:ContactValidationResult]`, `[contactService.ts:ContactEmailMessage]`, `[contactService.ts:ContactMailer]`, `[contactService.ts:ContactSubmissionDeps]`, `[contactService.ts:ContactSubmissionResult]` - Types/interfaces for contact & `ceviziq-waitlist` payload validation, rendered emails, injectable mailer adapter, and submission outcomes (`200`, `400`, `500`, `503`).
- `[contactService.ts:escapeHtml]` - Escapes HTML special characters (`&`, `<`, `>`, `"`, `'`) before template interpolation.
- `[contactService.ts:sanitizeHeaderValue]` - Strips CR/LF newlines from header values (`subject`, `replyTo`).
- `[contactService.ts:validateContactPayload]` - Validates and trims both `"contact"` and `"ceviziq-waitlist"` submissions, enforces max field lengths, and validates email syntax.
- `[contactService.ts:buildContactEmail]` - Builds sanitized plain-text and HTML notification emails for a validated `ContactFormData` payload (skipping `tel:` links when phone is omitted).
- `[contactService.ts:createSmtpMailerFromEnv]` - Creates a Nodemailer `[contactService.ts:ContactMailer]` from env vars when real non-placeholder SMTP credentials exist.
- `[contactService.ts:MIN_HUMAN_SUBMIT_MS]`, `[contactService.ts:ContactBotSignal]`, `[contactService.ts:checkContactBotSignals]` - Honeypot (`website`) and render-to-submit timing (`>= 2000ms` via `formLoadedAt`) bot-filtering helper.
- `[contactService.ts:processContactSubmission]` - Orchestrates bot checks, validation, strict SMTP delivery (`503` when unconfigured), and structured HTTP status outcomes (`200`, `400`, `500`, `503`).
- `[indexnowService.ts:INDEXNOW_ENDPOINT]`, `[indexnowService.ts:INDEXNOW_TIMEOUT_MS]` - Canonical IndexNow API endpoint and 10-second submission timeout constant.
- `[indexnowService.ts:IndexNowAuthResult]`, `[indexnowService.ts:IndexNowFetcher]`, `[indexnowService.ts:IndexNowSubmissionResult]` - Admin token auth result, injectable HTTP fetcher type, and structured submission response interface.
- `[indexnowService.ts:verifyIndexNowAdminToken]` - Fail-closed constant-time SHA-256 verification of `INDEXNOW_ADMIN_TOKEN` via `x-indexnow-token` or `Authorization: Bearer` header.
- `[indexnowService.ts:resolveIndexNowUrls]` - Filters requested URLs to exact `new URL(SITE_URL).origin` matches via `URL` parsing, falling back to `INDEXNOW_URLS`.
- `[indexnowService.ts:buildIndexNowMetadata]` - Builds the static IndexNow configuration, sitemap, and `llms*.txt` discovery payload.
- `[indexnowService.ts:submitIndexNowUrls]` - Submits resolved URLs to `INDEXNOW_ENDPOINT` with `AbortSignal.timeout(INDEXNOW_TIMEOUT_MS)`.
- `[rateLimit.ts:RateLimitOptions]`, `[rateLimit.ts:RateLimitResult]`, `[rateLimit.ts:getClientIp]`, `[rateLimit.ts:checkRateLimit]` - Bounded (`MAX_BUCKETS = 2000`) fixed-window in-memory rate limiter and proxy/forwarding IP extractor.
- `[instagramService.ts:INSTAGRAM_GRAPH_API_VERSION]`, `[instagramService.ts:INSTAGRAM_CACHE_TTL_MS]`, `[instagramService.ts:INSTAGRAM_REFRESH_COOLDOWN_MS]`, `[instagramService.ts:INSTAGRAM_FETCH_TIMEOUT_MS]` - Graph API version (`v22.0`), 15-min cache TTL, 60-sec manual refresh cooldown, and `10s` timeout constants.
- `[instagramService.ts:InstagramFeedSource]`, `[instagramService.ts:EnrichedInstagramPost]`, `[instagramService.ts:InstagramFeedResponse]`, `[instagramService.ts:InstagramFetcher]`, `[instagramService.ts:InstagramFeedOptions]` - Types for live/fallback Instagram responses and injectable HTTP fetchers.
- `[instagramService.ts:clearInstagramFeedCache]`, `[instagramService.ts:extractHashtags]`, `[instagramService.ts:formatTurkishPostDate]`, `[instagramService.ts:mapGraphMediaToPost]`, `[instagramService.ts:fetchLiveInstagramPosts]`, `[instagramService.ts:getInstagramFeed]` - Account resolution (`EAA...` & `IG...`), media mapping, caching, and safe fallback helpers.

## Invariants
- `[seo.ts:toAbsoluteUrl]` - Leaves URLs matching `/^https?:\/\//i` unchanged; prepends `"/"` if absent before prefixing `[seo.ts:SITE_URL]`.
- `[seo.ts:INDEXNOW_URLS]` - Derived directly from `[seo.ts:SITE_PAGES]` so IndexNow URLs stay aligned with defined site pages.
- `[seo.ts:buildPageMetadata]` - Sets `alternates.canonical` to `path ? `${SITE_URL}${path}` : `${SITE_URL}/``, appends `| ${SITE_NAME}` in OpenGraph/Twitter titles unless `title` already includes `"Pınarlık"`, and sets `openGraph.locale` to `"tr_TR"`.
- `[seo.ts:buildWebPageJsonLd]` - Sets `inLanguage` to `"tr-TR"` and links `isPartOf` (`${SITE_URL}/#website`) and `about` (`${SITE_URL}/#organization`).
- `[seo.ts:buildCatalogItemListJsonLd]` - Anchors each `ListItem` `@id` and `url` to `${SITE_URL}/urunler#${product.id}` using `[index.ts:Product]` fields and excludes `@type: "Product"` / price-less `@type: "Offer"`.
- `[contactService.ts:validateContactPayload]` - Pure function supporting `"contact"` (requires `fullName`, `phone`, `message`, defaults `productInterest` to `"Genel Bilgi"`) and `"ceviziq-waitlist"` (requires valid `email`, fills safe waitlist defaults), while enforcing per-field max lengths.
- `[contactService.ts:buildContactEmail]` - Pure builder that HTML-escapes all user fields, emits `tel:` links only when dialable digits exist, and sanitizes header inputs against CRLF injection.
- `[contactService.ts:createSmtpMailerFromEnv]` - Rejects placeholder passwords (`BURAYA_SIFRENIZI_YAZINIZ`, `your_smtp_password_here`), applies `10s`/`15s` SMTP socket timeouts, defaults `CONTACT_RECEIVER_EMAIL` to `SITE_CONTACT.email`, and verifies TLS certificates by default unless `SMTP_TLS_REJECT_UNAUTHORIZED === "false"`.
- `[contactService.ts:processContactSubmission]` - Silently absorbs populated honeypot submissions (`deliveredVia: "honeypot"`, HTTP `200`, zero SMTP/PII logs), rejects too-fast submissions (`< 2000ms`, HTTP `400`), fails closed with HTTP `503` when SMTP credentials are absent/placeholder (no silent `200` fallback), and propagates SMTP delivery failures as HTTP `500` (`ok: false`).
- `[indexnowService.ts:verifyIndexNowAdminToken]` - Fails closed (`503`) if `INDEXNOW_ADMIN_TOKEN` is unset, and returns `401` on missing or mismatched tokens using SHA-256 + `timingSafeEqual`.
- `[indexnowService.ts:resolveIndexNowUrls]` - Retains only valid URLs whose `new URL(item).origin` equals `new URL(SITE_URL).origin`; falls back to `INDEXNOW_URLS` when input is missing or empty.
- `[indexnowService.ts:submitIndexNowUrls]` - Applies `AbortSignal.timeout(INDEXNOW_TIMEOUT_MS)` and treats `response.ok`, `200`, or `202` as `success: true`.
- `[rateLimit.ts:checkRateLimit]` - Enforces per-key request limits within `windowMs` and evicts expired/oldest buckets once `MAX_BUCKETS` (`2000`) is reached.
- `[instagramService.ts:fetchLiveInstagramPosts]` - Always passes tokens via `Authorization: Bearer` headers (never query params), skips items without valid `https://` image thumbnails (preventing raw `.mp4` `<Image>` URLs), and supports `INSTAGRAM_ACCOUNT_ID`, `me/accounts`, `me/assigned_instagram_accounts`, and `graph.instagram.com/me/media`.
- `[instagramService.ts:getInstagramFeed]` - Serves cached live results inside `INSTAGRAM_CACHE_TTL_MS` (respecting `INSTAGRAM_REFRESH_COOLDOWN_MS` on `forceRefresh`) and falls back seamlessly to `INSTAGRAM_POSTS` (`source: "fallback"`) when unconfigured or on API errors without leaking tokens.

## Side Effects
- `[contactService.ts:createSmtpMailerFromEnv]` - Reads `process.env` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_TLS_REJECT_UNAUTHORIZED`, `CONTACT_RECEIVER_EMAIL`).
- `[contactService.ts:processContactSubmission]` - Sends outbound SMTP mail via injected or Nodemailer `ContactMailer`, or logs non-PII configuration/error summaries via `console.error`.
- `[indexnowService.ts:verifyIndexNowAdminToken]` - Reads `process.env.INDEXNOW_ADMIN_TOKEN`.
- `[indexnowService.ts:submitIndexNowUrls]` - Issues an outbound `POST` HTTP request to `https://api.indexnow.org/indexnow` with `{ host, key, keyLocation, urlList }`.
- `[rateLimit.ts:checkRateLimit]` - Mutates the process-local in-memory `buckets` `Map`.
- `[instagramService.ts:getInstagramFeed]` - Reads `process.env.INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_ACCOUNT_ID`, and `NEXT_PUBLIC_INSTAGRAM_HANDLE`; calls `graph.facebook.com` / `graph.instagram.com` over HTTPS; updates module-level `feedCache`.

## Verification
- Run: `pnpm exec eslint src/lib/seo.ts src/lib/contactService.ts src/lib/indexnowService.ts src/lib/rateLimit.ts src/lib/instagramService.ts`
- Run: `pnpm run build`
