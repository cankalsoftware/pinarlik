# Dead-Infra Audit, ELS / RACI Handoff & Change Adoption (`pinarlik.com`)

## 1. Dead-Infra Check Ledger (Read-Only — Verified `2026-12-30`, Zero Deletions Performed)

| Surface | Item / Path | Classification | Evidence / Note | Recommended Action |
| :--- | :--- | :--- | :--- | :--- |
| **CI Workflows** | `.github/workflows/code-health.yml`, `security.yml`, `pr-review.yml` | `Active` | All `3` workflows SHA-pinned; `pr-review.yml` skips cleanly until `GEMINI_API_KEY` is added | Keep |
| **Stage 9 Example** | `docs/deployment/stage-09-deploy.example.yml` | `Intentional Reference (Keep)` | Stored outside `.github/workflows/` so it does not clash with Vercel Git auto-deploy | Keep as book-companion example |
| **Infra Blueprints** | `infra/reference-coolify/` (`docker-compose.yml`, `coolify.example.env`, `render.example.yaml`) | `Intentional Reference (Keep)` | No live VPS attached; locally validated (`docker compose config --quiet` exit `0`) | Keep as portable blueprint |
| **Optional CI Config** | `sonar-project.properties`, `.pr_agent.toml` | `Intentional Reference (Keep)` | Paired with optional secret-gated SonarCloud / PR-Agent jobs | Keep |
| **Env Keys (`.env.example`)** | All `14/14` keys (`CONTACT_RECEIVER_EMAIL`, `INDEXNOW_ADMIN_TOKEN`, `INDEXNOW_KEY`, `INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_ACCOUNT_ID`, `NEXT_PUBLIC_ADSENSE_MANAGES_UK_CMP`, `NEXT_PUBLIC_ADSENSE_PUB_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, `NEXT_PUBLIC_SITE_URL`, `SMTP_HOST`, `SMTP_PASS`, `SMTP_PORT`, `SMTP_USER`) | `Active` | Every single key matched directly inside `src/` or `scripts/` on `2026-12-30` | Keep (`0` orphans) |
| **Runtime-Only Env Keys** | `DETERMINISM_RUNS`, `INDEXNOW_AUTO_SUBMIT`, `VERCEL`, `VERCEL_ENV` | `Active` | Read by `scripts/run-determinism-loop.mjs` and `scripts/submit-indexnow.mjs` | Keep |
| **Legacy Redirects** | `/ceviziq`, `/walnutiq` (`src/proxy.ts`) | `Active` | Permanent `308` case/alias redirects to `/CevizIQ` | Keep permanently |
| **Hosting Tier** | Vercel Hobby (current dev/testing deployment) | `Candidate for Cleanup` *(post-VPS cutover)* | Non-commercial tier; replace with Vercel Pro or commercial VPS before full commercial GA | Retire only after VPS ELS exits ([cutover-plan.md](./cutover-plan.md)) |

---

## 2. Stakeholder Handoff & RACI Matrix

*(R = Responsible, A = Accountable, C = Consulted, I = Informed)*

| Activity / Artefact | Farm Owner / Sales (`P-05`) | Engineering Maintainer (`P-06`) | Operations / Support (`P-05` / backup) | Legal / Compliance |
| :--- | :---: | :---: | :---: | :---: |
| Release Go / No-Go ([orr-checklist.md](./orr-checklist.md)) | `A` | `R` | `C` | `C` |
| Customer Orders & Phone/WhatsApp (`0532 373 96 05`) | `A` | `I` | `R` | `I` |
| Incident Triage, Rollback & Token Rotation ([runbooks/](./runbooks/01-health-smoke-and-rollback.md)) | `I` | `R` | `A` | `I` |
| Product Content & Seasonal Timing Updates (`add-or-update-product`) | `A` | `R` | `C` | `I` |
| Privacy Policies, Complaints Intake & Hosting ToS | `A` | `C` | `R` | `R` |
| Onboarding & KCS v6 Docs ([onboarding/](./onboarding/README.md)) | `C` | `R` | `R` | `I` |

### Handoff Package Notes
- **Escalation Roster:** Primary business/sales contact: `0532 373 96 05` / `bilgi@pinarlik.com` (`P-05`). Technical maintainer: `cankalsoftware.com` (`P-06`). Backup owner: `Pending Assignment`.
- **Support Triage Macros (Plain Turkish Topics):**
  1. *Perakende sipariş:* confirm cultivar/packaging, confirm shipping city, share current-season price via phone/WhatsApp (never publish fixed retail prices on the site).
  2. *Toptan / ticari talep:* respond to `/iletisim` email, request approximate kg/box volume and delivery timing.
  3. *CevizIQ bekleme listesi:* acknowledge waitlist registration clearly, state app is under development (no launch date promised).
  4. *Kişisel veri / çerez talebi (KVKK / UK GDPR):* route directly to `bilgi@pinarlik.com` owner for manual review & response.
- **Known Limitations:**
  - Stateless storefront: zero online checkout/cart, zero user accounts, zero website database.
  - `B-02` accepted residual risk: `/api/contact` uses honeypot + optional `formLoadedAt` + in-memory `5/10m` IP rate limit (resets across serverless cold starts; Turnstile/HMAC deferred unless spam spikes).
  - Live preview rollback drill and VPS monitoring alerts remain `Pending`.
- **Data-Protection Complaints Intake:** Accessible contact route via `bilgi@pinarlik.com` linked from `/gizlilik-politikasi` (TR `KVKK`) and `/privacy-policy` (UK `UK GDPR` with ICO link). *Flag statutory acknowledgement and response deadlines (e.g., UK DUAA / ICO / KVKK) for qualified human legal verification — do not rely on memory.*

---

## 3. Organisational Change Management & Human Resistance Mitigation

| Model | Focus Area | Concrete Action for `pinarlik.com` |
| :--- | :--- | :--- |
| **Prosci ADKAR** | Individual adoption (`Awareness`, `Desire`, `Knowledge`, `Ability`, `Reinforcement`) | Keep Farm Owner (`P-05`) aligned in plain Turkish before any UI or form change (*Awareness/Desire*); provide a 1-page operations card (*Knowledge/Ability*); confirm zero lost inquiries after each release (*Reinforcement*). |
| **Kotter's 8-Step Process** | Organisational momentum & iterative accelerators | Ship small, verified increments via Vercel preview URLs so stakeholders see quick wins (`928 ms` LCP, clear WhatsApp CTA, TR/UK privacy banners) without overwhelming changes. |
| **William Bridges' Transition Model** | Internal transition (`Endings`, `Neutral Zone`, `New Beginnings`) | Preserve familiar phone/WhatsApp ordering (`0532 373 96 05`) alongside `/iletisim` so neither buyers nor operators face a jarring cutoff; maintain instant rollback (`vercel promote`) and human-in-the-loop review on every release. |
