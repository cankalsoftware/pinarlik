# Onboarding & User Training Guide (`pinarlik.com`)

Maintained as **Docs-as-Code** (plain Markdown in Git, reviewed via PR), structured using **Diátaxis**, and continuously updated via **KCS v6** from recurring customer inquiries, farm-owner questions, and incident notes. Digital end-user guides target **WCAG 2.2 Level AA** (note: `docs/testing/` currently verifies `0` critical and `0` serious `@axe-core/playwright` violations across the core storefront routes).

---

## 1. Training Needs Analysis (TNA)

Grounded in [docs/personas/README.md](../../personas/README.md) (`P-01`–`P-06`; automated crawlers `P-07` and anti-persona `P-08` require no training):

| Persona | Daily Task | Digital Comfort / Connectivity / Anxiety | Minimum Effective Format | WCAG 2.2 AA Check |
| :--- | :--- | :--- | :--- | :---: |
| **P-01** Retail Family Buyer | Browse products, verify freshness/no additives, call or message on WhatsApp | General consumer; may shop on mobile; wants clear ordering without online payment risk | Plain-language product cards, homepage Q&A (`FAQSection`), direct Phone/WhatsApp buttons | Verified on core routes (`0` critical/serious axe) |
| **P-02** Wholesale Buyer | Compare bulk packaging options, submit `/iletisim` enquiry | Busy commercial buyer; needs fast confirmation and reliable reply path | Concise `/iletisim` form + clear error/success messages + direct `0532 373 96 05` fallback | Verified on `/iletisim` |
| **P-03** CevizIQ Prospective User | Understand app status and join Google Play waitlist | Field/orchard visitor; wants honesty on development status and privacy | Clear `/CevizIQ` showcase + optional waitlist modal with instant feedback | `Pending` dedicated review on modal states |
| **P-04** Mobile-Only Rural / Older Visitor | Find phone/WhatsApp quickly on small screens with weak signal | Small viewport, potential low vision, outdoor glare, limited bandwidth | Persistent `FloatingCallBar`, large tap targets, high-contrast Turkish labels (`src/app/globals.css`) | Verified on mobile breakpoints (`docs/testing/`) |
| **P-05** Farm Owner & Sales Responder | Respond to phone/WhatsApp/email inquiries, update Instagram posts, review data-privacy requests | Non-developer; works from phone; worried about breaking the website or losing leads | 1-page Turkish quick-start operations note + runbook summary *(no code editing required)* | `Pending` *(see Step 6 recommendation)* |
| **P-06** Handover Engineer / Maintainer | Update products/copy, rotate tokens, run checks, execute rollbacks | Developer familiar with Git, Node.js, and Next.js 16 | Docs-as-Code guides (`AGENTS.md`, `docs/adrs/`, `docs/transition/runbooks/`) | `N/A — internal Markdown` |

---

## 2. Diátaxis Documentation Map

| Quadrant | Purpose | Audience | Repository Location |
| :--- | :--- | :--- | :--- |
| **Tutorials** *(learning-oriented)* | First-run developer setup & local verification walkthrough | **P-06** | Quick-Start below (`pnpm install` -> `arch:check` -> `test` -> `build`) |
| **How-To Guides** *(goal-oriented)* | Add/update catalog products; configure live Instagram feed; run local ZAP scan | **P-06** | [.agents/skills/add-or-update-product/SKILL.md](../../../.agents/skills/add-or-update-product/SKILL.md), [docs/instagram_link_setup.md](../../instagram_link_setup.md), [docs/OWASP-ZAP_Install-run.md](../../OWASP-ZAP_Install-run.md) |
| **Reference** *(information-oriented)* | Canonical routes, scripts, env var **names only**, API contracts, UX tokens, and threat model | **P-06**, **P-05** | [openapi.yaml](../../architecture/contracts/openapi.yaml), [web-tokens.css](../../ux/web-tokens.css), [threat-model.md](../../security/threat-model.md), [EGM.md](../../../EGM.md) |
| **Explanation** *(understanding-oriented)* | Why key boundaries exist (`proxy.ts` rate limits, MVC layers, fail-closed APIs, TR/UK privacy split) | **P-06**, **P-05** | [ADR-0001](../../adrs/0001-proxy-redirects-and-api-rate-limiting.md), [ADR-0002](../../adrs/0002-layered-mvc-services-and-single-source-constants.md), [ADR-0003](../../adrs/0003-public-api-security-and-public-repo-safety.md), [docs/architecture/diagrams/](../../architecture/diagrams/README.md) |

---

## 3. KCS v6 Maintenance Loop (Docs-as-Code)
- When a customer question, SMTP issue, Instagram token issue, or privacy request repeats twice, open a PR updating the relevant Diátaxis doc, runbook, or FAQ entry (`src/data/faq.ts`) rather than leaving the answer inside private WhatsApp or email threads.
- Review documentation updates alongside code changes in the same PR so `EGM.md`, `openapi.yaml`, and `docs/transition/` stay truthful.

---

## 4. Quick-Start Verification Tutorial (`P-06`)

Run from the repository root (Windows PowerShell 5.1 uses `;` instead of `&&`):

```powershell
pnpm install --frozen-lockfile
# Copy .env.example to .env.local and fill required server keys locally (never commit .env.local)
pnpm run arch:check
pnpm run lint
pnpm test
pnpm run build
```

- **Automated IndexNow check (dry-run only):** `pnpm run indexnow:dry-run`
- **All-in-one Stage 7 test report:** `pnpm run test:all` (outputs under gitignored `docs/test-results/`)
- **Where to ask for help:** Farm Owner / Sales (`0532 373 96 05`, `bilgi@pinarlik.com`) or Repository Maintainer (`cankalsoftware.com`).
