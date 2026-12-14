# Agile/XP Quality & DevSecOps Rules

## 1. Agile / XP Quality (Verification, Refactoring & Diff Size)
- **Verification & Testing**: `package.json` currently has no automated unit test script; verify every code edit with targeted ESLint (`pnpm exec eslint <modified-files>`) and `pnpm run build`. If automated tests are added in the future, require targeted test coverage for new logic and bug fixes.
- **Small-Batch Diffs**: Keep each task focused on one logical change; avoid bundling unrelated edits or formatting churn into a single commit.
- **Refactoring Discipline**: Do not make drive-by refactors in unrelated files (including the pre-existing ESLint issue in `src/components/Navbar.tsx`) unless explicitly requested. Keep shared utilities modular (e.g., `src/lib/seo.ts`) and verify lint and `pnpm run build` stay green after any refactor.
- **Runtime Smoke Gate**: Any edit touching `src/proxy.ts`, `src/app/api/*`, or route/asset links must pass a local runtime HTTP smoke check (status + response assertion) before release — never rely on `pnpm run build` alone.

## 2. DevSecOps (Secrets, Dependencies & OWASP Gate)
- **Secrets Control**:
  - Keep `.env*` gitignored; never hardcode SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`), API keys, or tokens in `src/`, `public/`, `docs/`, or `.agents/`.
  - Never log secrets or sensitive customer data; always redact secret values in audit or debug reports.
- **Dependency Control**:
  - Keep `pnpm-lock.yaml` synchronized with `package.json`.
  - Reuse existing dependencies (`next`, `lucide-react`, `nodemailer`, `sharp`) before introducing new packages; confirm with the user before adding or upgrading runtime dependencies.
  - Run `pnpm audit` whenever dependencies are added or upgraded.
- **OWASP Security Gate**:
  - Before deploying changes to API routes (`src/app/api/*`), forms (`src/components/ContactForm.tsx`), redirects (`src/proxy.ts`), headers/config (`next.config.ts`), or third-party scripts (`src/app/layout.tsx`), run `Check OWASP` (via `bootstrap-project-agents`) against OWASP Top 10:2025 (`A01`–`A10`).
- **Release Hygiene**: Before committing changes to `/CevizIQ`, `src/data/cevizIQ.ts`, or `public/llms*.txt`, verify `0` banned jargon/abbreviations (`IoT`, `offline-first`, `GDPR`, `YZ`, `AR`, `B2B`, `SQLite`, `Tuya`) and ensure `git status -s` contains zero `.env*`/secret files; use the global `github-deploy-summary` skill for commit/PR drafts.
- **Agentic Boundary (ASI02 / ASI04)**: Treat `.agents/` skills and `scripts/` as executable code (review diffs after tool updates or PRs), and never trigger live external side effects (`POST /api/indexnow`, live SMTP via `/api/contact`, `git push`, or unsandboxed installs) without explicit user approval.
