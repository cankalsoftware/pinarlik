# Context Budget & Lessons Pruning Log (`pinarlik.com`)

Deterministic baseline tracking the always-loaded static AI context floor (`AGENTS.md` + `.agents/rules/*.md`), prompt-asset inventory, and `lessons-learned.md` pruning cadence. Companion overview: [web-context-map.md](./web-context-map.md).

**Last Measured:** `2027-01-02` (post-edit UTF-8 measurement via Windows PowerShell 5.1)

---

## 1. Always-Loaded Static Context Floor

| File | Lines | Characters | Est. Tokens (`ceil(chars / 4)`) | Role |
| :--- | :---: | :---: | :---: | :--- |
| `AGENTS.md` | `42` | `3,515` | `879` | Workspace entrypoint, Next.js 16 rules & Stage 8 guardrails |
| `.agents/rules/brand-and-copy.md` | `25` | `2,248` | `562` | Brand, Turkish copy constraints & legal carve-out |
| `.agents/rules/governance-and-workflow.md` | `29` | `4,801` | `1,201` | Zero-overlap directory ownership map & maintenance rules |
| `.agents/rules/lessons-learned.md` | `46` | `3,101` | `776` | Living project pitfalls & verified fixes |
| `.agents/rules/quality-and-security.md` | `22` | `3,243` | `811` | Agile/XP quality & DevSecOps guardrails |
| `.agents/rules/seo-and-geo.md` | `13` | `1,266` | `317` | SEO, JSON-LD, IndexNow & `llms*.txt` sync rules |
| **Total Static Floor** | **`177`** | **`18,174`** | **`4,544`** | *(`ceil(18,174 / 4)`; sum of rounded rows = `4,546`)* |

- **Budget Ceiling Target:** `<= 250` lines / `<= 6,500` est. tokens `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`.
- **Headroom:** `73` lines / `1,956` est. tokens remaining (`69.9%` of token budget used).
- **Estimation Note:** Character-based `ceil(chars / 4)` estimate — tokenizer counts vary by model.

---

## 2. `lessons-learned.md` Pruning Audit

| Date | Active Recorded Entries | Stale Entries Pruned | Note |
| :--- | :---: | :---: | :--- |
| `2027-01-02` | **`6`** | **`0`** | All 6 recorded lessons remain active (Next.js 16 `src/proxy.ts`, `.next` route-rename cleanup, React 19 `setState` in `useEffect`, PowerShell 5.1 chaining, AdSense `<script async>`, public-copy hygiene). Template block excluded from count. |

**Pruning Rule:** Archive or remove a lesson only after the underlying pitfall is permanently prevented by a deterministic lint/test/CI check *and* no longer recurs across two consecutive cycles.

---

## 3. Prompt-Asset Inventory & Automated Enforcement

| Asset Path | Role | `review_date` |
| :--- | :--- | :---: |
| [product-catalog-copy.prompt.md](../prompts/product-catalog-copy.prompt.md) | Turkish catalog copy drafting prompt (`gemini-4-neon`) | `2027-07-01` |
| [seo-meta-brief.prompt.md](../prompts/seo-meta-brief.prompt.md) | Flat JSON Schema SEO/AEO/GEO metadata prompt (`gemini-4-neon`) | `2027-07-01` |
| [sample-walnut-product.json](../prompts/fixtures/sample-walnut-product.json) | Sanitized walnut catalog fixture (zero PII/GPS/EXIF) | — |
| [sample-seo-meta-brief.json](../prompts/fixtures/sample-seo-meta-brief.json) | Sanitized `/urunler` SEO metadata fixture (zero PII/GPS/EXIF) | — |

- **Deterministic Audit Gate:** `pnpm run audit:prompts` ([`scripts/audit-prompt-assets.mjs`](../../scripts/audit-prompt-assets.mjs)) — wired in `.github/workflows/code-health.yml` and unit-tested by `tests/auditPromptAssets.test.ts`.
- **Checks Enforced:** (1) valid YAML frontmatter + unexpired `review_date`; (2) zero banned deprecated model ID (`gemini-4-argon`); (3) zero volatile `{{...}}` before `<!-- STATIC PREFIX END -->`; (4) fixture JSON schema + zero GPS/EXIF/email/PII keys/values (plus app-side `validateSeoMetaCandidate()` length checks); (5) zero committed `.agents/mcp_config.json`.
