<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Pınarlık Workspace Guidelines (`pinarlik.com`)

- **Project**: Pınarlık Doğal Gıda Ürünleri website (`Next.js 16` App Router, TypeScript, `pnpm`) including the **CevizIQ** mobile application showcase (`/CevizIQ`).
- **Route Redirects**: Handle case normalization and legacy redirects in `src/proxy.ts` (Next.js 16 proxy convention), never in `next.config.ts`.
- **Verification**:
  - Run targeted ESLint on modified files (`pnpm exec eslint <file1> <file2> ...`) and `pnpm run build` after edits.
  - If an App Router directory/route was renamed or removed, clear `.next` before running `pnpm run build` so stale `.next/dev/types/validator.ts` references do not fail TypeScript checks.
  - On Windows PowerShell 5.1, chain commands with `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };` instead of `&&`.
- **Modular Rules & Workflows**:
  - Brand, private-portal, and Turkish copy constraints: `.agents/rules/brand-and-copy.md`
  - SEO, JSON-LD, IndexNow, and `llms*.txt` sync rules: `.agents/rules/seo-and-geo.md`
  - Agile/XP quality & DevSecOps (secrets, dependencies, OWASP gate): `.agents/rules/quality-and-security.md`
  - Directory ownership map & EGM/project-log maintenance: `.agents/rules/governance-and-workflow.md`
  - Architecture Decision Records (machine-readable agent guardrails): `docs/adrs/README.md`
  - Living project lessons learned: `.agents/rules/lessons-learned.md`
  - Repeatable domain workflows live in `.agents/skills/` (`add-or-update-product`); use global `github-deploy-summary` for commit/PR drafts.

## Stage 8 Security & Compliance Guardrails (Mandatory)
- NEVER read, print, paste, or commit `.env*`, `*.pem`, `*.keystore`, `*.jks`, or `google-services.json` (reinforce via IDE `/permissions` explicit Deny rules on `read_file`, since terminal sandboxing alone does not block built-in file readers).
- NEVER use mutable tags (`@v0`, `@main`, `:latest`) in GitHub Actions or Dockerfiles; pin full 40-char commit SHAs and image digests.
- NEVER claim a dataset is "anonymised" without verifying EXIF/GPS stripping and absence of reversible linkage keys (`DPA 2018 s. 171`).
- NEVER add or upgrade dependencies carrying `AGPL-3.0`, `GPL-*`, `SSPL`, or `BSL` licences without recording a human decision in `docs/security/licence-ip-register.md` (or `docs/project-log.md`).
- NEVER cite legal statutes, regulatory dates, or fine ceilings from memory; flag for human legal/ICO verification.
- Zero `.agents/mcp_config.json` committed to this repository.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
