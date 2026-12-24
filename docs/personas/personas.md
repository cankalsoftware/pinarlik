# Detailed Persona Dossiers (`pinarlik.com`)

> **Last Verified**: 2026-12-18  
> **Companion Index**: [README.md](./README.md)

---

## P-01 — Retail Direct Family Buyer (*Perakende Aile Alıcısı*) (`Core Primary End-User`)
- **Context & Environment**: Health-conscious families and home buyers across Türkiye looking for genuine Denizli/Tavas village produce directly from the grower instead of imported or shelf-aged supermarket goods. Primarily browses on smartphone or desktop during evening/weekend shopping.
- **Jobs-to-be-Done (Goals)**:
  - Verify product origin, walnut variety (`Chetner` / `Chandler`, `ince kabuklu`, `içi bembeyaz`), natural sun-drying of plums (`güneşte kurutulmuş erik`), and raw honey authenticity (`hakiki yayla & çam petek balı`).
  - Inspect harvest season photos (`@pinarlik_dogal_gida_urunleri`), packaging options (`500 gr`, `1 Kg`, `5 Kg`), and natural storage tips before ordering.
  - Place an order quickly by tapping direct call or WhatsApp (`0532 373 96 05`).
- **Pain Points & Constraints**: Distrust of middlemen/blended harvests; confused by technical English jargon or unclear online pricing; needs straightforward Turkish product details and instant human contact.
- **Primary Channels & Touchpoints**: `/` (Homepage flagship cards), `/urunler` (`ProductsCatalogClient` & `ProductDetailModal`), `/galeri`, `/zaman-cizelgesi`, `/hakkimizda`, phone `tel:05323739605`, WhatsApp pre-filled product messages.
- **Traced Epics, Stories & ADRs**: `EPIC-01`, `EPIC-03`, `US-101`, `US-102`, `US-103`, `US-190`, `US-301`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `U1` (`01-c4-system-context.mmd`), `ACT_BUYER` (`04-uml-use-case.mmd`), `LANE_BUYER` (`11-bpmn-swimlane.mmd`), `TB0 -> TB1` (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: No shopping cart, online checkout, credit card payment, customer account login, or static numeric TRY retail prices (`ADR-0002`).

---

## P-02 — Wholesale Commercial Buyer (*Toptan Alıcı — Pastane, Restoran & Market*) (`High-Value / Commercial User`)
- **Context & Environment**: Bakery, patisserie, restaurant, café, or specialty grocery procurement buyers sourcing consistent bulk quantities (`5 Kg`, `10 Kg`, `25 Kg` sacks/cases) of shelled walnuts, butterfly kernels (`kelebek iç ceviz`), dried plums, or raw honey with seasonal price quotes and countrywide shipping.
- **Jobs-to-be-Done (Goals)**:
  - Confirm bulk packaging tiers, harvest freshness (`Eylül - Ekim`, year-round stock), and kernel quality.
  - Send structured bulk quote inquiries through `/iletisim` (`POST /api/contact`) with product interest and phone/email details, or call/WhatsApp directly for same-day volume pricing.
- **Pain Points & Constraints**: Needs reliable lead delivery (zero silent lost inquiries — `503` direct-call fallback if SMTP is unavailable); dislikes consumer-only checkout flows that hide bulk negotiation.
- **Primary Channels & Touchpoints**: `/urunler#kabuklu-ceviz`, `/urunler#kelebek-ic-ceviz`, `/iletisim` (`ContactForm` -> `POST /api/contact`), Phone / WhatsApp (`0532 373 96 05`).
- **Traced Epics, Stories & ADRs**: `EPIC-01`, `EPIC-03`, `US-102`, `US-301`, `US-302`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `U2` (`01-c4-system-context.mmd`), `ACT_BUYER` (`04-uml-use-case.mmd`), `LANE_BUYER` (`11-bpmn-swimlane.mmd`), `TB0 -> TB2` transient non-logged SMTP PII (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: Never stored in a CRM database (`zero-DB`), never shown `B2B` English acronym in public Turkish copy (`Üreticiden Satıcıya` only), and no online escrow/invoicing portal (`ADR-0002`, `ADR-0003`).

---

## P-03 — CevizIQ Prospective Grower & Trader (*Ceviz Yetiştiricisi & Ceviz Toptancısı*) (`Secondary / Next-Horizon User`)
- **Context & Environment**: Walnut growers (from beginners to experienced orchard managers working with `Chandler`, `Hartley`, `Tulare`, `Serr`) and walnut traders evaluating the **CevizIQ** mobile application showcase (`/CevizIQ`) ahead of its public Google Play / App Store release.
- **Jobs-to-be-Done (Goals)**:
  - Understand quickly via `#kimler-icin` and the 4-step workflow whether CevizIQ fits their experience level, offline orchard reality, and optional sensor usage.
  - Inspect screenshots of AI camera canopy/ground counting, 12-month care calendar, and direct producer-to-buyer marketplace.
  - Join the pre-release Google Play notification list via `CevizIQWaitlistModal` (`POST /api/contact` with `submissionType: "ceviziq-waitlist"`).
- **Pain Points & Constraints**: Must not be misled into thinking store downloads are live before release (`US-205` explicit development notice); intimidated by developer jargon (`IoT`, `SQLite`, `YZ`, `AR`, `offline-first`).
- **Primary Channels & Touchpoints**: `/CevizIQ` (including legacy 308 redirects `/ceviziq`, `/walnutiq`, `/walnutIQ`), `CevizIQShowcase`, `CevizIQFaqAndCta`, `CevizIQWaitlistModal`, WhatsApp early-access chat.
- **Traced Epics, Stories & ADRs**: `EPIC-02`, `US-201`, `US-202`, `US-205`, `US-290` (`Next`), `ADR-0001`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `U3` (`01-c4-system-context.mmd`), `ACT_CIQ` (`04-uml-use-case.mmd`), `LANE_BUYER` (`11-bpmn-swimlane.mmd`), `TB0 -> TB2` (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: Always branded **CevizIQ** (never `WalnutIQ` in public copy); no interactive onboarding quiz, no fake Google Play/App Store links before launch (`US-290`), and zero links to any internal/private web portal (`ADR-0003`).

---

## P-04 — Mobile-Only Rural & Older-Adult Visitor (*Kırsal & Mobil Öncelikli Ziyaretçi*) (`Accessibility / Low-Connectivity Edge User`)
- **Context & Environment**: Rural orchard growers, village producers, and older family buyers visiting from low-bandwidth rural mobile networks or small smartphone viewports in bright outdoor sunlight, often preferring voice call or WhatsApp over long multi-field web forms.
- **Jobs-to-be-Done (Goals)**:
  - Reach a working phone or WhatsApp button within one tap on every page without hunting through menus.
  - Read large, high-contrast Turkish labels, navigate keyboard/screen-reader-accessible dialogs (`Escape` key, `role="dialog"`, focusable cards), and load crisp static pages quickly without heavy JS bloat.
- **Pain Points & Constraints**: Small tap targets, slow mobile connections, unclosed modals without keyboard support, or confusing mixed-language UI labels break trust and conversion.
- **Primary Channels & Touchpoints**: Persistent mobile `FloatingCallBar`, header/footer `tel:05323739605` & WhatsApp buttons, `ProductDetailModal`, `CevizIQWaitlistModal`, accessible `<button>` / keyboard-navigable `GalleryClient` & `InstagramFeed` cards.
- **Traced Epics, Stories & ADRs**: `EPIC-01`, `EPIC-02`, `EPIC-03`, `US-101`, `US-102`, `US-202`, `US-301`, `US-590`, `ADR-0002`.
- **Diagram Actor Role**: Shared mobile access across `U1`–`U3` (`01-c4-system-context.mmd`), `DEVICE: Visitor Browser` (`09-uml-deployment.mmd`), `LANE_BUYER` (`11-bpmn-swimlane.mmd`).
- **Negative Scope / Guardrails**: Zero English parenthetical translations or developer acronyms in UI copy; zero multi-page checkout hurdles blocking direct phone conversion.

---

## P-05 — Pınarlık Farm Owner & Sales Responder (*Bahçe Sahibi & Sipariş Hattı Sorumlusu*) (`Internal Business Operator`)
- **Context & Environment**: Farm proprietor and operator in Pınarlık Mahallesi (Denizli / Tavas) managing seasonal harvest stock, fielding direct phone calls and WhatsApp inquiries (`0532 373 96 05`), receiving `/iletisim` & CevizIQ waitlist emails (`bilgi@pinarlik.com`), and posting orchard photos to `@pinarlik_dogal_gida_urunleri`.
- **Jobs-to-be-Done (Goals)**:
  - Receive every customer inquiry and CevizIQ waitlist request reliably in `bilgi@pinarlik.com` with clickable `tel:` / reply-to metadata and clear Turkish context.
  - Publish orchard harvest updates on Instagram once and have the storefront gallery sync automatically via Meta Graph API (`US-190`) without manual image re-uploads, while staying online via static fallback if tokens expire.
  - Avoid fake leads from spam bots or silent dropped inquiries when SMTP is misconfigured.
- **Pain Points & Constraints**: Cannot monitor admin web panels daily or maintain complex databases; seasonal prices change by caliber and harvest volume, requiring direct phone/WhatsApp quoting.
- **Primary Channels & Touchpoints**: Phone/WhatsApp (`0532 373 96 05`), SMTP Inbox (`bilgi@pinarlik.com`), Meta Business / Instagram Professional account (`@pinarlik_dogal_gida_urunleri`).
- **Traced Epics, Stories & ADRs**: `EPIC-01`, `EPIC-03`, `US-190`, `US-301`, `US-302`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `EXT_WA` / `EXT_SMTP` / `EXT_IG` targets (`01-c4-system-context.mmd`), `LANE_OPS` (`11-bpmn-swimlane.mmd`), `TB2` / `TB3` external target & asset owner (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: No runtime admin CMS dashboard (`Won't Have`); Instagram webhooks intentionally disabled (pull-only `15m` server cache with `Authorization: Bearer` header).

---

## P-06 — Handover Engineer & Vercel CI/CD Maintainer (`Internal Technical Maintainer`)
- **Context & Environment**: Next developer, book reader, or AI coding agent onboarding onto `pinarlik.com`, responsible for updating catalog items (`add-or-update-product` skill), rotating Vercel secrets (`SMTP_*`, `INDEXNOW_ADMIN_TOKEN`, `INSTAGRAM_ACCESS_TOKEN`), maintaining SEO/GEO parity, and shipping zero-regression Vercel deployments.
- **Jobs-to-be-Done (Goals)**:
  - Onboard rapidly using `AGENTS.md`, `.agents/rules/`, `docs/adrs/`, `docs/epic/`, `docs/personas/`, `docs/architecture/`, and the 4 boundary `EGM.md` files without duplicating architecture layers.
  - Run deterministic quality gates before every push: `pnpm run arch:check`, `pnpm run lint`, `pnpm test`, and `pnpm run build` (plus Vercel production `postbuild` running `scripts/submit-indexnow.mjs`).
  - Keep `.env.local` out of git, verify `.env.example` completeness, and respect all ADR invariants (`src/proxy.ts` for redirects, no `redirects()` in `next.config.ts`).
- **Pain Points & Constraints**: Accidental AI drift (breaking layered MVC imports, introducing `Product` schema without price triggering Google Search Console errors, leaking `.env` secrets or internal private portal links, or editing stale `docs/`).
- **Primary Channels & Touchpoints**: Git / Vercel CI, `AGENTS.md`, `scripts/.dependency-cruiser.mjs`, `tests/*.test.ts`, `scripts/submit-indexnow.mjs`, `POST /api/indexnow` (`x-indexnow-token`).
- **Traced Epics, Stories & ADRs**: `EPIC-04`, `EPIC-05`, `US-403`, `US-501`, `US-502`, `US-503`, `US-590`, `ADR-0001`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `U5` Site Maintainer & Vercel CI (`01-c4-system-context.mmd`), `ACT_ADMIN` (`04-uml-use-case.mmd`), `VERCEL_NODE` (`09-uml-deployment.mmd`), `TB3` Secret/Admin Boundary (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: No `redirects()` in `next.config.ts` (`ADR-0001`), no overlapping fitness/spec frameworks (`dependency-cruiser` alone; no Spec Kit / OpenSpec bloat), and never commit live secrets or private URLs (`ADR-0003`).

---

## P-07 — Search Engine & AI Answer Engine Crawler (*Googlebot, Bing / IndexNow & LLM Crawlers*) (`Automated Ecosystem / Discovery Actor`)
- **Context & Environment**: Automated web crawlers, structured-data validators (Google Search Console, Bingbot / IndexNow), and AI answer engines (ChatGPT, Gemini, Perplexity, Claude) parsing `pinarlik.com` metadata, XML sitemaps, `llms*.txt`, and JSON-LD without executing authenticated flows.
- **Jobs-to-be-Done (Goals)**:
  - Discover all 7 canonical public pages cleanly via `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, and Vercel `postbuild` IndexNow pings (`api.indexnow.org`).
  - Parse valid Schema.org graphs (`Organization`, `AgriculturalBusiness`, `WebSite`, `ItemList`/`ListItem`, `SoftwareApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`) with zero Search Console critical errors and unified `https://www.pinarlik.com/` canonical URLs.
- **Pain Points & Constraints**: Broken canonical trailing slashes, bare `Product` / price-less `Offer` JSON-LD causing critical Search Console Merchant Listing errors, polluted sitemaps exposing operator tools, or missing `#kimler-icin` FAQ entries in `FAQPage` JSON-LD.
- **Primary Channels & Touchpoints**: `GET /sitemap.xml`, `GET /robots.txt`, `GET /llms.txt`, `GET /llms-full.txt`, `GET /<INDEXNOW_KEY>.txt`, `GET /api/indexnow` metadata, HTML `<head>` & `<script type="application/ld+json">`.
- **Traced Epics, Stories & ADRs**: `EPIC-04`, `US-401`, `US-402`, `US-403`, `ADR-0001`, `ADR-0002`, `ADR-0003`.
- **Diagram Actor Role**: `U4` Search & AI Crawlers (`01-c4-system-context.mmd`), `ACT_BOT` (`04-uml-use-case.mmd`), `TB4` Zero-PII GEO & AI Discovery Gate (`12-dfd-level-0-and-1.mmd`), `catalog-ai-feed.odcs.yaml`.
- **Negative Scope / Guardrails**: Strictly read-only zero-PII discovery; no fixed retail TRY prices in structured feeds; no operator-only `/indexnow` route in `sitemap.xml`; HTTP/apex hostnames 308-redirected cleanly to `https://www.pinarlik.com/`.

---

## P-08 — Spam Bot, Endpoint Abuser & Out-of-Scope Demand (*Adversarial / Anti-Persona*) (`Adversarial / Misuse`)
- **Context & Environment**: Automated contact-form spam scripts, header-injection (`CRLF`/`HTML`) attackers, high-rate endpoint flooders, SSRF/host-spoofing probes against `/api/indexnow`, and off-scope requests attempting to treat `pinarlik.com` as an e-commerce checkout or private management portal.
- **Jobs-to-be-Done (Adversarial Objectives / Misuse Vectors)**:
  - Flood `POST /api/contact` or `POST /api/indexnow` (`>5 req/10m` or `>10 req/15m`) to trigger SMTP quota exhaustion or noisy logs.
  - Bypass client UI to submit sub-2-second bots, fill hidden honeypot fields, inject HTML/CR-LF headers into inquiry emails, or push unauthorized external URLs into IndexNow (`https://www.pinarlik.com.evil.tld`).
  - Access client-side private portal links or expose `INDEXNOW_ADMIN_TOKEN` / `INSTAGRAM_ACCESS_TOKEN` / `SMTP_PASS` via error messages.
- **System Defenses & Constraints**:
  - `src/proxy.ts` + `rateLimit.ts` bounded buckets (`MAX_BUCKETS = 2000`, HTTP `429` + `Retry-After`).
  - `contactService.ts`: populated `website` honeypot -> silent HTTP `200` absorb with **zero** SMTP send and **zero** PII logs; `< 2000ms` `formLoadedAt` -> HTTP `400`; `escapeHtml` + `sanitizeHeaderValue`; fail-closed `503` if SMTP unset.
  - `indexnowService.ts`: constant-time SHA-256 `verifyIndexNowAdminToken` (`401`/`503` fail-closed) + strict `URL.origin` verification (`resolveIndexNowUrls`).
  - `next.config.ts`: strict production CSP (no `'unsafe-eval'`) and OWASP security headers.
- **Primary Channels & Touchpoints**: `src/proxy.ts`, `POST /api/contact`, `POST /api/indexnow`, `next.config.ts` headers.
- **Traced Epics, Stories & ADRs**: `EPIC-05`, `US-501`, `US-502`, `US-503`, `US-403`, `ADR-0001`, `ADR-0003`.
- **Diagram Actor Role**: `FENCE` (`01-c4-system-context.mmd`), blocked by `UC-06` (`04-uml-use-case.mmd`), `S_REJ` (`11-bpmn-swimlane.mmd`), untrusted `TB0 -> TB1` rejections (`12-dfd-level-0-and-1.mmd`).
- **Negative Scope / Guardrails**: Zero token leakage, zero stack trace exposure (`500`), zero query-string token forwarding (`instagramService.ts` uses `Bearer` header only), and zero unapproved features outside the Phase 1 Negative Scope Fence.
