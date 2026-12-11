---
name: pinarlik-release-checklist
description: >-
  Use when preparing a GitHub commit, deployment summary, or release check for
  pinarlik.com to verify SEO/llms sync, run lint and build, draft the commit
  message, and remind about IndexNow submission.
---

# Pınarlık Release & Deployment Checklist

Follow these steps whenever preparing changes on `pinarlik.com` for GitHub version control and deployment:

## 1. Inspect Pending Changes
Run `git status -s` and `git diff --stat` to confirm every modified, added, or renamed file is intentional and no temporary/build files are included.

## 2. Check SEO, GEO & Brand Consistency
- Verify `src/lib/seo.ts` (`SITE_PAGES`, `INDEXNOW_URLS`), `src/components/JsonLd.tsx`, `public/llms.txt`, and `public/llms-full.txt` reflect any route, product, or FAQ changes.
- If `/CevizIQ`, `src/data/cevizIQ.ts`, or `public/llms*.txt` was modified, run a PowerShell check ensuring **0** matches for jargon/abbreviations and manually confirm no private portal URLs or internal vendor/tech stack names appear in the diff:
  ```powershell
  Get-ChildItem -Path src,public -Recurse -Include *.ts,*.tsx,*.txt | Select-String -Pattern "\bIoT\b|offline-first|GDPR|Light Walnut Green"
  Get-ChildItem -Path src,public -Recurse -Include *.ts,*.tsx,*.txt | Select-String -CaseSensitive -Pattern "\bYZ\b|\bAR\b|\bB2B\b"
  ```

## 3. Run Targeted Lint & Production Build
- Run ESLint on all modified `.ts`/`.tsx` files:
  ```powershell
  pnpm exec eslint <modified-ts-tsx-files>
  ```
- If any App Router route folder was renamed or removed, clear `.next` first (`Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue`).
- Run production build:
  ```powershell
  pnpm run build
  ```

## 4. Draft GitHub Commit & PR Summary
Provide:
- A Conventional Commits title (e.g., `feat(CevizIQ): ...`, `fix(seo): ...`, `docs(agents): ...`).
- A concise Markdown description with `## Summary`, `## Changed Files`, and `## Verification` (citing exact observed lint/build output).
- Copy-paste PowerShell git commands (`git add ...`, `git commit -m "..."`, `git push`).

## 5. Automated Post-Deploy IndexNow Notification
Vercel production deploys automatically trigger `postbuild` (`scripts/submit-indexnow.mjs`), reading the built `sitemap.xml` URLs and submitting them to IndexNow (`https://api.indexnow.org/indexnow`) using `INDEXNOW_KEY` (validated via `public/<key>.txt`). No manual `/indexnow` page visit is required; you can preview URLs locally with `pnpm run indexnow:dry-run`.
