# Project Personas & Audience Registry (`pinarlik.com`)

> **Last Verified**: 2026-12-18  
> **Source of Truth**: Derived from [docs/epic/](../epic/README.md), [docs/adrs/](../adrs/README.md), and [brand-and-copy.md](../../.agents/rules/brand-and-copy.md) — consumed downstream by [docs/architecture/diagrams/](../architecture/diagrams/README.md).

## 1. Executive Persona Roster (`8` Grounded Personas)

| ID | Persona Name | Archetype | Horizon / Priority | Primary Touchpoints | Traced Epics & ADRs |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P-01** | Retail Direct Family Buyer (*Perakende Aile Alıcısı*) | Core Primary End-User | `Must-Have` (`Now`) | `/`, `/urunler`, `/galeri`, `/zaman-cizelgesi`, `0532 373 96 05`, WhatsApp | `EPIC-01`, `EPIC-03`, `US-101`–`103`, `US-301`, `ADR-0002` |
| **P-02** | Wholesale Commercial Buyer (*Toptan Alıcı — Pastane, Restoran & Market*) | High-Value / Commercial User | `Must-Have` (`Now`) | `/urunler`, `/iletisim` (`POST /api/contact`), Phone / WhatsApp | `EPIC-01`, `EPIC-03`, `US-102`, `US-301`, `US-302`, `ADR-0002`–`0003` |
| **P-03** | CevizIQ Prospective Grower & Trader (*Ceviz Yetiştiricisi & Ceviz Toptancısı*) | Secondary / Next-Horizon User | `Should` / `Next` | `/CevizIQ`, `#kimler-icin`, `CevizIQWaitlistModal` (`POST /api/contact`) | `EPIC-02`, `US-201`, `US-202`, `US-205`, `US-290`, `ADR-0001`–`0003` |
| **P-04** | Mobile-Only Rural & Older-Adult Visitor (*Kırsal & Mobil Öncelikli Ziyaretçi*) | Accessibility / Low-Connectivity Edge | `Must-Have` (`Now`) | Mobile `FloatingCallBar`, WhatsApp CTA, high-contrast Turkish UI | `EPIC-01`, `EPIC-02`, `US-101`, `US-202`, `US-301`, `ADR-0002` |
| **P-05** | Pınarlık Farm Owner & Sales Responder (*Bahçe Sahibi & Sipariş Hattı Sorumlusu*) | Internal Business Operator | `Must-Have` (`Now`) | Phone / WhatsApp `0532 373 96 05`, `bilgi@pinarlik.com`, `@pinarlik_dogal_gida_urunleri` | `EPIC-01`, `EPIC-03`, `US-190`, `US-301`, `US-302`, `ADR-0003` |
| **P-06** | Handover Engineer & Vercel CI/CD Maintainer | Internal Technical Maintainer | `Must-Have` (`Now`) | `AGENTS.md`, `docs/`, `scripts/submit-indexnow.mjs`, `pnpm run arch:check`, `pnpm test` | `EPIC-04`, `EPIC-05`, `US-403`, `US-501`–`590`, `ADR-0001`–`0003` |
| **P-07** | Search Engine & AI Answer Engine Crawler (Googlebot / Bing / IndexNow / LLMs) | Automated Ecosystem / Discovery Actor | `Should-Have` (`Now`) | `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, JSON-LD (`ItemList`, `FAQPage`) | `EPIC-04`, `US-401`, `US-402`, `US-403`, `ADR-0001`–`0003` |
| **P-08** | Spam Bot, Endpoint Abuser & Out-of-Scope Demand | Adversarial / Anti-Persona | `Guardrail` (`Won't Have`) | `src/proxy.ts` (`429`), `website` honeypot, `formLoadedAt` (`400`), token gate (`401`/`503`) | `EPIC-05`, `US-501`–`503`, `US-403`, `ADR-0001`, `ADR-0003` |

## 2. 7-Archetype Coverage Check
- [x] Core Primary End-User (**P-01**)
- [x] High-Value / Commercial / Power User (**P-02**)
- [x] Secondary / Adjacent / Next-Horizon User (**P-03**)
- [x] Accessibility / Mobile-Only / Low-Connectivity Edge User (**P-04**)
- [x] Internal Operator & Technical Maintainer (**P-05**, **P-06**)
- [x] Automated Ecosystem / Discovery Actor (**P-07**)
- [x] Adversarial / Misuse / Anti-Persona (**P-08**)

## 3. Stage 4 Architecture Traceability Matrix

| Persona ID | [01-c4-system-context.mmd](../architecture/diagrams/01-c4-system-context.mmd) | [04-uml-use-case.mmd](../architecture/diagrams/04-uml-use-case.mmd) | [11-bpmn-swimlane.mmd](../architecture/diagrams/11-bpmn-swimlane.mmd) | [12-dfd-level-0-and-1.mmd](../architecture/diagrams/12-dfd-level-0-and-1.mmd) |
| :--- | :--- | :--- | :--- | :--- |
| **P-01** | `U1` Retail Direct Buyers | `ACT_BUYER` (`UC-01`, `UC-02`, `UC-03`, `UC-05`) | `LANE_BUYER` | `TB0` Public Input -> `TB1` Edge -> `TB2` SMTP |
| **P-02** | `U2` Wholesale Buyers | `ACT_BUYER` (`UC-01`, `UC-02`, `UC-03`) | `LANE_BUYER` | `TB0` `/iletisim` Form -> `TB2` Transient PII |
| **P-03** | `U3` CevizIQ Prospective Users | `ACT_CIQ` (`UC-04`, `UC-02`) | `LANE_BUYER` | `TB0` Waitlist Form -> `TB2` Transient PII |
| **P-04** | Mobile UI across `U1`/`U3` | Shared mobile `UC-01`, `UC-02`, `UC-04` | `LANE_BUYER` (`tel:` / `wa.me`) | `TB1` Responsive Static UI |
| **P-05** | `EXT_WA` / `EXT_SMTP` Sales Owner | Offline fulfillment via `0532 373 96 05` & SMTP | `LANE_OPS` | `TB2` Encrypted SMTP Target / `TB3` IG Token Owner |
| **P-06** | `U5` Site Maintainer & Vercel CI | `ACT_ADMIN` (`UC-09`) | Release Ops (`postbuild` IndexNow) | `TB3` Admin Token (`SHA-256`) & Build CI |
| **P-07** | `U4` Search & AI Crawlers | `ACT_BOT` (`UC-08`) | Automated Indexing (`N/A` Manual Lane) | `TB4` Zero-PII GEO & AI Discovery Gate |
| **P-08** | `FENCE` Negative Scope Fence | Blocked by `UC-06` (`429` / Honeypot / `2000ms`) | `LANE_SYS` (`S_REJ`) | `TB0 -> TB1` Rejected `429`/`400`/`401` or Absorbed |

## 4. Detailed Dossiers & Downstream Usage
- Inspect full profiles in [personas.md](./personas.md).
- Paired architecture diagrams & contracts: [docs/architecture/diagrams/README.md](../architecture/diagrams/README.md), [docs/architecture/contracts/README.md](../architecture/contracts/README.md), [docs/adrs/README.md](../adrs/README.md), and [docs/epic/README.md](../epic/README.md).
