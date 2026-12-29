# Drift Report — `2026-12-29`

Generated via `/egm-drift-report` comparing `EGM.md` boundary contracts, Stage 4 architecture artifacts, and Stage 8 security docs against current shipped code in `pinarlik`. Only discrepancies are listed.

---

## `EGM.md`

- `next.config.ts` entry lists `images.unsplash.com` in `images.remotePatterns`, but `images.unsplash.com` was removed from `next.config.ts` (`img-src` and `remotePatterns`).
- `next.config.ts` entry omits `poweredByHeader: false`.
- `src/proxy.ts` entry omits non-PII TR/UK privacy-region detection (`x-vercel-ip-country` / `cf-ipcountry` -> `pinarlik_region` cookie via `src/lib/region.ts`) and the expanded matcher covering page routes.
- `src/lib` summary omits `src/lib/region.ts`.
- `Global Side Effects` lists Google AdSense (`adsbygoogle.js`) as an unconditional outbound integration; in `src/app/layout.tsx` and `src/lib/seo.ts`, AdSense is now strictly opt-in behind a valid `NEXT_PUBLIC_ADSENSE_PUB_ID`.
- `Global Side Effects` omits the Google Consent Mode v2 default-`denied` initialization and client-side `CookieConsentBanner` state handling.

## `src/app/api/EGM.md`

- `POST /api/contact` omits the explicit `16 KB` body-size cap returning HTTP `413` prior to `JSON.parse` (`src/app/api/contact/route.ts`).
- `POST /api/indexnow` omits the explicit `32 KB` body-size cap returning HTTP `413` prior to `JSON.parse` (`src/app/api/indexnow/route.ts`).
- `POST /api/indexnow` side effects omit that `console.error` now logs `error.message` only rather than the raw error object.

## `src/components/EGM.md`

- Overview states `18 top-level reusable React UI components`, but `src/components/` now contains **`19`** top-level `.tsx` files (`CookieConsentBanner.tsx` is missing from the overview and interface list).
- `AdSenseBanner` entry documents a hardcoded `data-ad-client="ca-pub-0334661948018289"`; `src/lib/seo.ts` now returns `null` when unset/placeholder, and `AdSenseBanner.tsx` renders `null` and skips `useEffect` when `!ADSENSE_CLIENT_ID`.
- `ContactForm` entry omits `method="post"` on `<form>`.
- `Footer` entry omits the bottom-bar links to `/gizlilik-politikasi` (`Gizlilik & Çerez Politikası (KVKK)`) and `/privacy-policy` (`Privacy Policy (UK)`).
- `Side Effects` states `(no document listeners or localStorage usage in any component)`, which is false: `src/components/CookieConsentBanner.tsx` reads/writes `window.localStorage` (`pinarlik_cookie_consent`) and reads `document.cookie` (`pinarlik_region`), and `src/components/ceviziq/CevizIQWaitlistModal.tsx` reads/writes `window.sessionStorage` (`ceviziq_waitlist_seen`).
- `Invariants` states `All user-facing copy across src/components/ is in Turkish`, which misses the English UK GDPR/PECR view in `src/components/CookieConsentBanner.tsx` when `region === "uk"`.
- `JsonLd` side-effects note mentions raw `dangerouslySetInnerHTML`, without noting `serializeJsonLd()` (`<` -> `\u003c`).

## `src/lib/EGM.md`

- Completely omits `src/lib/region.ts` (`PrivacyRegion`, `REGION_COOKIE_NAME`, `resolvePrivacyRegion`, `readRegionFromCookieString`).
- `SITE_PAGES` entry lists `7` canonical public pages; `src/lib/seo.ts` now registers **`9`** pages (adding `/gizlilik-politikasi` and `/privacy-policy`).
- `SITE_PAGES` note describes `/indexnow` as a `noindex` operator route; the `/indexnow` page was removed and returns HTTP `404`.
- `ADSENSE_CLIENT_ID` is documented as always normalizing to `ca-pub-*`; it is now `string | null` via exported `normalizeAdSenseClientId()` and paired with `ADSENSE_MANAGES_UK_CMP`.
- Missing exported helper `serializeJsonLd(data: unknown): string` in `src/lib/seo.ts`.
- Links to `../types/EGM.md`, which does not exist in `src/types/`.
- `contactService.ts` invariants omit the tightened `EMAIL_PATTERN` rejecting `;`, `<`, `>`, `(`, `)`, `"`, and commas.
- `rateLimit.ts` description omits that `getClientIp()` now prefers platform-verified headers (`x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`) before falling back to `x-forwarded-for`.

## `docs/architecture/diagrams/12-dfd-level-0-and-1.mmd`

- `P2` label (`contactService.ts`) omits the tightened `EMAIL_PATTERN` and `16 KB` body cap (enforced at `P1` route handler).
- `P3` label (`indexnowService.ts`) omits the `32 KB` body cap (enforced at `P1` route handler).
- Process numbering labels drift internally between node IDs and displayed text (`P0` displays `DFD L0 / P1`, `P1` displays `DFD L1 / P2`, `P2` displays `P3`, `P3` displays `P4`, `P4` displays `P5`, `P5` displays `P6`).

## `docs/architecture/contracts/openapi.yaml`

- `POST /api/contact` and `POST /api/indexnow` omit documentation of `X-RateLimit-Remaining` header on `429`? *(No — `429` correctly documents `Retry-After` and `200` documents `X-RateLimit-Remaining`.)*
- `ContactInquiryRequest` / `CevizIQWaitlistRequest` schemas specify `format: email`, which is broader than the tightened runtime `EMAIL_PATTERN` in `src/lib/contactService.ts` (blocking `;`, `<`, `>`, `(`, `)`, `"`, and commas).
- `openapi.yaml` does not specify the exact non-PII `pinarlik_region` cookie set on page routes by `src/proxy.ts` (expected if scoped strictly to `/api/*`, though worth noting for contract completeness).

## `docs/security/licence-ip-register.md`

- References `pnpm licenses list` baseline date `2026-12-28` (`65` runtime + `592` dev packages), which predates the `next@16.5.3`, `nodemailer@10.6.11`, `eslint-config-next@16.5.3`, and `pnpm.overrides` upgrade committed in `806b62f` — re-run `pnpm licenses list` to refresh the recorded package counts and versions.
- Note under `Vercel Hosting Tier` accurately reflects the planned VPS migration; `No drift detected` for restricted-licence (`0`) status pending refreshed lockfile scan.
