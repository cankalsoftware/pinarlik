# src/lib

## Overview
Site-wide SEO/JSON-LD builders (`seo.ts`), TR/UK privacy-region detection (`region.ts`), admin-gated IndexNow service (`indexnowService.ts`), bounded in-memory rate limiter (`rateLimit.ts`), contact validation/SMTP adapter (`contactService.ts`), and cached Meta/Instagram Graph API adapter (`instagramService.ts`).

## Interface
- `[region.ts:PrivacyRegion]`, `[region.ts:REGION_COOKIE_NAME]`, `[region.ts:resolvePrivacyRegion]`, `[region.ts:readRegionFromCookieString]` - Pure privacy-region helper mapping `x-vercel-ip-country` / `cf-ipcountry` (`GB`, `UK`, EEA/CH -> `"uk"`, `TR`/other -> `"tr"`), honoring `?region=uk|tr` overrides, and parsing `pinarlik_region`.
- `[seo.ts:SITE_URL]`, `[seo.ts:SITE_NAME]`, `[seo.ts:INDEXNOW_HOST]`, `[seo.ts:INDEXNOW_KEY]`, `[seo.ts:INDEXNOW_KEY_LOCATION]`, `[seo.ts:GA_MEASUREMENT_ID]` - Canonical site, IndexNow, and sanitized GA4 constants.
- `[seo.ts:normalizeAdSenseClientId]`, `[seo.ts:ADSENSE_CLIENT_ID]`, `[seo.ts:ADSENSE_MANAGES_UK_CMP]` - Opt-in AdSense publisher ID validator (`string | null`, rejecting empty/placeholder values) and future UK/EEA AdSense CMP handoff flag (`NEXT_PUBLIC_ADSENSE_MANAGES_UK_CMP=true`).
- `[seo.ts:SitePageDef]`, `[seo.ts:SITE_PAGES]`, `[seo.ts:INDEXNOW_URLS]` - **9** canonical public site pages (`""`, `"/urunler"`, `"/CevizIQ"`, `"/hakkimizda"`, `"/zaman-cizelgesi"`, `"/galeri"`, `"/iletisim"`, `"/gizlilik-politikasi"`, `"/privacy-policy"`). The former `/indexnow` web page was removed (`404`).
- `[seo.ts:serializeJsonLd]` - Escapes `<` to `\u003c` inside JSON-LD script payloads to prevent inline `<script>` breakout.
- `[seo.ts:toAbsoluteUrl]`, `[seo.ts:PageMetadataOptions]`, `[seo.ts:buildPageMetadata]`, `[seo.ts:buildBreadcrumbJsonLd]`, `[seo.ts:buildWebPageJsonLd]`, `[seo.ts:buildFaqJsonLd]`, `[seo.ts:buildCatalogItemListJsonLd]` - Metadata and Schema.org JSON-LD builders typed against `src/types/index.ts`.
- `[contactService.ts:escapeHtml]`, `[contactService.ts:sanitizeHeaderValue]`, `[contactService.ts:redactPiiFromErrorMessage]`, `[contactService.ts:validateContactPayload]`, `[contactService.ts:buildContactEmail]`, `[contactService.ts:createSmtpMailerFromEnv]`, `[contactService.ts:MIN_HUMAN_SUBMIT_MS]`, `[contactService.ts:checkContactBotSignals]`, `[contactService.ts:processContactSubmission]` - Validation (tightened `EMAIL_PATTERN` blocking `;`, `<`, `>`, `(`, `)`, `"`, and commas), HTML/CRLF escaping, honeypot + optional `>=2000ms` timing checks, strict SMTP TLS (`rejectUnauthorized: true`, `secure: smtpPort === 465`, `requireTLS: smtpPort !== 465`, `503` when unconfigured), and PII-redacted error logging.
- `[indexnowService.ts:INDEXNOW_ENDPOINT]`, `[indexnowService.ts:INDEXNOW_TIMEOUT_MS]`, `[indexnowService.ts:MAX_INDEXNOW_URLS]`, `[indexnowService.ts:verifyIndexNowAdminToken]`, `[indexnowService.ts:resolveIndexNowUrls]`, `[indexnowService.ts:buildIndexNowMetadata]`, `[indexnowService.ts:submitIndexNowUrls]` - Constant-time SHA-256 admin auth (`503`/`401`), exact `URL.origin` filtering deduplicated and capped at **`50`** URLs, and `10s` timed submission.
- `[rateLimit.ts:RateLimitOptions]`, `[rateLimit.ts:RateLimitResult]`, `[rateLimit.ts:getClientIp]`, `[rateLimit.ts:checkRateLimit]` - Bounded (`MAX_BUCKETS = 2000`) fixed-window in-memory rate limiter (`getClientIp` prefers `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip` before `x-forwarded-for`).
- `[instagramService.ts:INSTAGRAM_GRAPH_API_VERSION]`, `[instagramService.ts:INSTAGRAM_CACHE_TTL_MS]`, `[instagramService.ts:INSTAGRAM_FAILURE_BACKOFF_MS]`, `[instagramService.ts:INSTAGRAM_FETCH_TIMEOUT_MS]`, `[instagramService.ts:clearInstagramFeedCache]`, `[instagramService.ts:extractHashtags]`, `[instagramService.ts:formatTurkishPostDate]`, `[instagramService.ts:mapGraphMediaToPost]`, `[instagramService.ts:fetchLiveInstagramPosts]`, `[instagramService.ts:getInstagramFeed]` - Account resolution (`EAA...` & `IG...`), Instagram-host permalink validation (`isInstagramPermalinkUrl`), strict `15m` cache TTL + `60s` failure backoff, and curated fallback.
- `[supabaseServer.ts:getSupabaseUrl]`, `[supabaseServer.ts:getSupabaseAnonKey]`, `[supabaseServer.ts:getSupabaseServiceKey]`, `[supabaseServer.ts:isAdminEmailAllowed]`, `[supabaseServer.ts:createSupabaseAdminClient]`, `[supabaseServer.ts:createSupabaseAuthServerClient]`, `[supabaseServer.ts:getAuthenticatedAdmin]` - Server-only Supabase Auth & service-role client factories with fail-closed `ADMIN_ALLOWED_EMAILS` allowlist and `aal2` TOTP MFA check.
- `[analyticsService.ts:validateCollectPayload]`, `[analyticsService.ts:buildAnalyticsSummary]`, `[analyticsService.ts:checkAnalyticsBurstLimit]`, `[analyticsService.ts:sanitizeAnalyticsPath]`, `[analyticsService.ts:isBotUserAgent]`, `[analyticsService.ts:isAnalyticsOriginAllowed]`, `[analyticsService.ts:resolveDateRange]` - Pure validation, zero-IP burst limiting, `/admin` path blocking, and dual-mode (`aggregate` + `consented`) summary aggregation in `Europe/Istanbul` timezone.
- `[analytics.ts:trackEvent]`, `[analytics.ts:hasAnalyticsConsent]`, `[analytics.ts:clearAnalyticsFlowState]`, `[analytics.ts:resolveSectionName]`, `[analytics.ts:isPrivatePath]` - Client-side dual-mode tracker (without consent: cookieless daily aggregate totals only; with consent: per-tab `sessionStorage` flow + GA4 mirroring).

## Invariants
- `seo.ts:INDEXNOW_URLS` derives directly from `SITE_PAGES` (9 routes).
- `seo.ts:normalizeAdSenseClientId` returns `null` for empty or placeholder values so AdSense never loads accidentally.
- `contactService.ts:processContactSubmission` silently absorbs populated honeypots (`200`), rejects `<2000ms` submissions when `formLoadedAt` is supplied (`400`), fails closed on missing SMTP (`503`), always enforces SMTP TLS (`rejectUnauthorized: true`, `secure: smtpPort === 465`, `requireTLS: smtpPort !== 465`), and runs `redactPiiFromErrorMessage` on SMTP error strings before logging.
- `indexnowService.ts:resolveIndexNowUrls` retains only unique valid URLs matching exact `new URL(SITE_URL).origin`, capped at `50` items.
- `instagramService.ts:fetchLiveInstagramPosts` sends tokens solely via `Authorization: Bearer` headers, pins `postUrl` to `instagram.com` HTTPS hosts, skips items without valid HTTPS image thumbnails, enforces a strict `15m` cache TTL with `60s` failure backoff (no refresh bypass), and falls back to `INSTAGRAM_POSTS` on error.

## Side Effects
- Reads server env vars (`SMTP_*`, `INDEXNOW_ADMIN_TOKEN`, `INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_ACCOUNT_ID`, `NEXT_PUBLIC_*`).
- Issues outbound HTTPS/SMTP requests (`contactService.ts`, `indexnowService.ts`, `instagramService.ts`).
- Mutates process-local in-memory `buckets` `Map` (`rateLimit.ts`, storing transient IP strings) and `feedCache` (`instagramService.ts`).

## Verification
- Run: `pnpm exec eslint src/lib/*.ts`
- Run: `pnpm run arch:check`, `pnpm test`, `pnpm run build`
