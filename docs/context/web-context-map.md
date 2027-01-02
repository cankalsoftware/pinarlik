# Web Context Map (`pinarlik.com` — Tier 2 Lightweight)

One-page map of how AI context, rules, durable prompts, and privacy guardrails fit together in **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`). Exact per-file measurements live in [context-budget.md](./context-budget.md).

---

## 1. Static Rule Footprint & Architecture Anchors
- **Always-Loaded Static Floor (`2027-01-02`):** **`177` lines / `18,174` chars / `4,544` est. tokens** across `AGENTS.md` + 5 files under `.agents/rules/` (`6` active entries in `lessons-learned.md`; `0` pruned).
- **Budget Ceiling:** `<= 250` lines / `<= 6,500` est. tokens `[ESTIMATE / ASSUMPTION — NOT SIMULATED]`.
- **Core Architectural Decision:** [ADR-0002](../adrs/0002-layered-mvc-services-and-single-source-constants.md) governs layered MVC boundaries, pure `src/data/*`, thin API handlers, and single-source contact constants (`src/data/site.ts`). Paired with [ADR-0001](../adrs/0001-proxy-redirects-and-api-rate-limiting.md) (`src/proxy.ts` redirects & rate limiting) and [ADR-0003](../adrs/0003-public-api-security-and-public-repo-safety.md) (fail-closed APIs & public-repo safety).
- **PR-Review Model Alignment:** `.pr_agent.toml` and `.github/workflows/pr-review.yml` target `gemini/gemini-4-neon` (`reasoning_effort = "high"`, fallback `gemini/gemini-4-hydrogen`); banned deprecated model ID `gemini-4-argon` is blocked by `pnpm run audit:prompts`.

## 2. MCP & Repository Hygiene
- **Zero Committed `.agents/mcp_config.json`:** Explicitly forbidden by `AGENTS.md`, ignored in `.gitignore`, and enforced on every PR by Check 5 of [`scripts/audit-prompt-assets.mjs`](../../scripts/audit-prompt-assets.mjs) (`git ls-files`).
- **CI Integration:** `pnpm run audit:prompts` runs automatically inside `.github/workflows/code-health.yml` alongside `pnpm run arch:check`, `pnpm run lint`, `pnpm test`, and `pnpm run build`.

## 3. Privacy & Zero-Cookie PECR-Safe Default Posture
- **Default Visitor State (No Consent / Rejected):** Zero non-essential cookies and zero browser tracking storage. `pinarlik_region` (`tr` | `uk`) is a strictly functional edge-header region indicator (`src/lib/region.ts`, `src/proxy.ts`), Google AdSense is strictly opt-in (disabled when unset), and first-party click telemetry defaults to cookieless daily integer aggregates only ([telemetry-schema.md](../operations/telemetry-schema.md)).
- **Human Legal / ICO Verification Flag:** Confirm UK `PECR` / `UK GDPR` cookie-exemption posture and any UK Information Commissioner's Office (ICO) guidance updates *(and TR `KVKK` disclosures)* with qualified legal counsel rather than relying on static dates or memory.

## 4. Durable Structured-Output Prompts (`docs/prompts/`)
- **[seo-meta-brief.prompt.md](../prompts/seo-meta-brief.prompt.md)** ([fixture](../prompts/fixtures/sample-seo-meta-brief.json)): Generates candidate SEO, AEO, and GEO metadata (`title`, `meta_description`, `faq_candidates`) using a **flat JSON Schema** (`additionalProperties: false`) strictly from public orchard product facts and **zero customer enquiry PII**. Because provider constrained decoding ignores `minLength` and `maxLength`, length constraints are enforced in application code via `validateSeoMetaCandidate()` inside [`scripts/audit-prompt-assets.mjs`](../../scripts/audit-prompt-assets.mjs) (`title` `10..60`, `meta_description` `50..160`, `faq_candidates` `1..5` items).
- **[product-catalog-copy.prompt.md](../prompts/product-catalog-copy.prompt.md)** ([fixture](../prompts/fixtures/sample-walnut-product.json)): Plain-Turkish catalog copy drafting prompt grounded in `src/data/products.ts` and `.agents/rules/brand-and-copy.md` (zero fixed numeric prices, zero banned jargon).

## 5. Explicitly `N/A` Prompt & ML Scope
- **Multi-stage ML/vision prompts:** `N/A — pinarlik.com ships no ML or computer-vision inference runtime.`
- **Complex few-shot / RAG agent pipelines:** `N/A — static-first storefront with no runtime LLM chatbot, vector store, or multi-step agent workflow.`
