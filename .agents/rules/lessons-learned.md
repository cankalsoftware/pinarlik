# Lessons Learned (Living Reference)

Record verified project pitfalls, framework quirks, and user corrections here so future sessions never repeat them. Keep entries short and actionable.

## Entry Template

```markdown
### YYYY-MM-DD — <Short Title>
- **Issue**: What went wrong or caused friction.
- **Fix / Rule**: What to do instead.
- **Applies To**: File paths or commands affected.
```

---

## Recorded Lessons

### 2026-11-20 — Next.js 16 Redirects Belong in `src/proxy.ts`
- **Issue**: Defining case-normalization redirects in `next.config.ts` caused an infinite redirect loop.
- **Fix / Rule**: Use Next.js 16 `src/proxy.ts` (`export function proxy(request: NextRequest)`) for case normalization and legacy route redirects (e.g., `/walnutIQ`, `/walnutiq`, `/ceviziq` → `/CevizIQ`).
- **Applies To**: `src/proxy.ts`, `next.config.ts`

### 2026-11-27 — Clear `.next` After Renaming App Router Routes
- **Issue**: After renaming `src/app/walnutIQ` to `src/app/CevizIQ`, `pnpm run build` failed type-checking on stale `.next/dev/types/validator.ts` referencing `src/app/walnutIQ/page.js`.
- **Fix / Rule**: Delete `.next` (`Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue`) before `pnpm run build` whenever a route folder is renamed or removed.
- **Applies To**: `pnpm run build`, `src/app/`

### 2026-11-27 — Avoid Synchronous `setState` Inside `useEffect` (React 19 ESLint)
- **Issue**: Calling `setMobileMenuOpen(false)` synchronously inside `useEffect([pathname])` failed `react-hooks/set-state-in-effect` in `src/components/Navbar.tsx` (resolved on 2026-12-14).
- **Fix / Rule**: Close navigation drawers via `Link` `onClick` handlers or `Escape` key event listeners instead of calling `setState` synchronously inside `useEffect`, and keep full `pnpm run lint` green (`0` errors, `0` warnings).
- **Applies To**: `eslint`, `src/components/Navbar.tsx`, all client components

### 2026-11-27 — Windows PowerShell 5.1 Command Chaining
- **Issue**: Chaining commands with `&&` throws a parser error in Windows PowerShell 5.1.
- **Fix / Rule**: Chain commands using `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };`.
- **Applies To**: All `run_command` calls on Windows.

### 2026-11-20 — AdSense `<script async>` Instead of `next/script`
- **Issue**: Using `next/script` for Google AdSense triggered `data-nscript` console warnings.
- **Fix / Rule**: Keep Google AdSense as a native `<script async>` tag in `src/app/layout.tsx`.
- **Applies To**: `src/app/layout.tsx`

### 2026-11-27 — Public Copy & Private Portal Hygiene
- **Issue**: Internal vendor/stack names, developer jargon (`IoT`, `AR`, `GDPR`), abbreviations (`YZ`, `B2B`), English parentheticals (`(Light Walnut Green)`), and non-public web portal links leaked into user-facing copy and `llms*.txt`.
- **Fix / Rule**: Follow `.agents/rules/brand-and-copy.md` and scan `src/` + `public/` with `Select-String` before committing changes to `/CevizIQ` or `public/llms*.txt`.
- **Applies To**: `src/app/CevizIQ/`, `src/components/CevizIQShowcase.tsx`, `src/data/cevizIQ.ts`, `public/llms.txt`, `public/llms-full.txt`
