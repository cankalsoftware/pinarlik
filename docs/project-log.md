# Project Ideas, Requests & Decision Log (`pinarlik.com`)

Version-controlled history of key product ideas, architectural decisions, user requests, referrals, and future references for **Pınarlık Doğal Gıda Ürünleri** (`pinarlik.com`).

## Entry Template

```markdown
### YYYY-MM-DD — <Short Title>
- **Type**: Idea | Request | Decision | Referral
- **Status**: Planned | In Progress | Implemented | Reference
- **Summary**: Concise description of the idea, request, or referral.
- **Outcome / Next Step**: What was decided or what remains.
- **Related**: Relevant file paths, routes, or public links.
```

---

## Key Ideas & Backlog

*(No pending backlog items — recent OWASP hardening items moved to Implemented Requests & Decisions below.)*

---

## Implemented Requests & Decisions

### 2026-12-10 — ADRs as Machine-Readable AI Context (`docs/adrs/`)
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Added `docs/adrs/` (`README.md`, `0000-template.md`, `ADR-0001`, `ADR-0002`, `ADR-0003`) with `applies_to` YAML frontmatter and `## Agent Guardrails (Non-Negotiable)` sections, linked them in `AGENTS.md` and `.agents/rules/governance-and-workflow.md`, and updated the global `bootstrap-project-agents` skill (`SKILL.md` + `references/adr-template.md`) so future projects scaffold `docs/adrs/` automatically.
- **Outcome / Next Step**: Future architectural shifts append a new numbered ADR (`000N-*.md`) with `supersedes` rather than overwriting accepted history.
- **Related**: `docs/adrs/README.md`, `docs/adrs/0000-template.md`, `AGENTS.md`, `.agents/rules/governance-and-workflow.md`

### 2026-12-10 — OWASP Security Hardening Follow-Ups
- **Type**: Request
- **Status**: Implemented
- **Summary**: Hardened public API endpoints and HTTP responses: gated `POST /api/indexnow` behind constant-time `INDEXNOW_ADMIN_TOKEN` header verification + UI token prompt (`IndexNowClient`), configured baseline security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) in `next.config.ts`, and added bounded per-IP `POST` rate limiting in `src/proxy.ts` (`src/lib/rateLimit.ts`) plus a `website` honeypot and `formLoadedAt` timing challenge on `/api/contact`.
- **Outcome / Next Step**: Implemented and verified against ESLint, `pnpm run build`, and local HTTP runtime smoke tests; configure `INDEXNOW_ADMIN_TOKEN` in production environment variables before invoking `POST /api/indexnow`.
- **Related**: `next.config.ts`, `src/proxy.ts`, `src/lib/rateLimit.ts`, `src/lib/indexnowService.ts`, `src/lib/contactService.ts`, `src/app/api/indexnow/route.ts`, `src/components/IndexNowClient.tsx`, `src/components/ContactForm.tsx`

### 2026-12-10 — Coding Standards Refactoring ([STD-01]–[STD-06])
- **Type**: Decision
- **Status**: Implemented
- **Summary**: Standardized the codebase against MVC layer separation, SOLID, and DRY across five incremental phases: centralized contact/navigation constants (`src/data/site.ts`), thinned `/api/contact` into `src/lib/contactService.ts` with HTML escaping and header sanitization, extracted `src/lib/indexnowService.ts` and lifted `ProductDetailModal` out of `ProductCard`, unified `/api/instagram` fetching into `src/hooks/useInstagramFeed.ts`, and split `/CevizIQ` data models and section components (`src/data/cevizIQ.ts`, `src/components/ceviziq/`).
- **Outcome / Next Step**: Phases 1–5 committed cleanly (`8781128`, `a45b61c`, `aaa62d5`, `0dc93c4`, `e732990`); Phase 6 ESLint, production build, hygiene scans, HTTP smoke gate, and OWASP review verified.
- **Related**: `docs/update_coding_standards.md`, `src/data/site.ts`, `src/lib/contactService.ts`, `src/lib/indexnowService.ts`, `src/hooks/useInstagramFeed.ts`, `src/data/cevizIQ.ts`, `src/components/ceviziq/`

---

## References & Referrals

- [Architecture Decision Records (ADRs)](./adrs/README.md)
- [MCP Architecture Guide](./mcp-guide.md) & [Example MCP Config](./mcp_config.example.json)
- [Coding Standards Refactoring Plan](./update_coding_standards.md)
- [Antigravity Toolset Guide](./Antigravity_toolset.md)
- [AI Customizations Guide](./ai-customizations-guide.md)
- [AI Tooling Setup](./ai-tooling-setup.md)
