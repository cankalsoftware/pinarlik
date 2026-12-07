# Antigravity AI Development Customizations Guide (`pinarlik.com`)

This guide explains how Antigravity discovers and uses `AGENTS.md`, `.agents/rules/`, `.agents/skills/`, and global `~/.gemini/config/` so future sessions on `pinarlik.com` stay consistent without repeating instructions.

---

## 1. How Antigravity Customizations Work

| Customization | Location | Loading Behavior | Best Used For |
| :--- | :--- | :--- | :--- |
| **Root Rules** | `AGENTS.md` (and `CLAUDE.md`) | **Always loaded** for the repository (24 KB per-file cap) | Universal project stack, build/verify commands, and non-negotiable rules |
| **Modular Rules** | `.agents/rules/*.md` | Loaded hierarchically from CWD up to repo root | Focused domain policies (brand/copy, SEO/GEO, living lessons learned) |
| **Skills (Runbooks)** | `.agents/skills/<name>/SKILL.md` | **Progressive disclosure** (only `name` + `description` shown until triggered) | Repeatable multi-step workflows (release checklist, product catalog updates) |
| **Global Config** | `~/.gemini/config/` | **Machine-local**, applies across *all* workspaces on this PC | Personal cross-project skills, installed plugins, global rules, MCP configs |

### Loading Priority (Highest to Lowest)

1. **Workspace Project** (`AGENTS.md`, `.agents/rules/`, `.agents/skills/` inside this Git repo)
2. **Declared Configs** (`.agents/skills.json`, `.agents/plugins.json` if present)
3. **Global Discovery** (`~/.gemini/config/`)
4. **Built-in Customizations** (default Antigravity bundled skills)
5. **Global Declared Configs**

> Because workspace files sit at priority #1 and live in Git, any project-specific rule in `.agents/` travels with the repository and overrides global defaults if there is ever a conflict.

---

## 2. What Lives in `~/.gemini/config/` (Global vs. Per-Project)

On Windows, `~/.gemini/config/` resolves to `C:\Users\<username>\.gemini\config\`. It is **not** committed to any Git repo — it holds machine-local configurations shared across every project you open, such as:

- Installed plugins (`~/.gemini/config/plugins/`)
- Global rules (`~/.gemini/config/rules/` or `~/.gemini/GEMINI.md`)
- Global skills (`~/.gemini/config/skills/<name>/SKILL.md`)
- Optional manifests (`skills.json`, `plugins.json`, `hooks.json`, `mcp_config.json`)

### Global vs. Per-Project Decision Guide

| Repeated Task | Best Scope | Why |
| :--- | :--- | :--- |
| **GitHub Commit & PR Summary Format** (Conventional Commits title, `## Summary`, `## Changed Files`, `## Verification`) | **Global** (`~/.gemini/config/skills/<name>/SKILL.md`) *or* shared via `skills.json` | The commit/PR formatting style is useful in **every** repository you work on. |
| **Project-Specific Release / IndexNow Updates** (`INDEXNOW_URLS`, `src/lib/seo.ts`, `src/app/api/indexnow/route.ts`, `public/llms*.txt`, `CevizIQ` copy checks) | **Per-Project** (`.agents/skills/pinarlik-release-checklist/SKILL.md`) | IndexNow hosts/keys/URLs, `llms.txt` paths, and `pinarlik.com` SEO checks belong strictly to this codebase and should be version-controlled with it. |
| **Pınarlık Brand, Copy & Tech Hygiene** (`CevizIQ`, no private portal links, plain Turkish) | **Per-Project** (`.agents/rules/brand-and-copy.md`) | Specific to Pınarlık's website and product catalog. |
| **Adding / Updating Products** (`src/data/products.ts`, `public/images/`, `llms-full.txt`) | **Per-Project** (`.agents/skills/add-or-update-product/SKILL.md`) | Tied directly to this repo's data files. |

> **Rule of thumb:** Put **how you write GitHub commits across all repos** in `~/.gemini/config/skills/` if you want it everywhere, and keep **what must be checked/synced in `pinarlik.com`** (IndexNow, `llms*.txt`, `CevizIQ`, Next.js build) inside `.agents/` in this repo.

---

## 3. Repository Structure Implemented for `pinarlik.com`

```text
pinarlik/
├── AGENTS.md                                      # Next.js 16 notice + core Pınarlık workspace rules
├── CLAUDE.md                                      # Points to @AGENTS.md
├── docs/
│   └── ai-customizations-guide.md                 # This reference guide
└── .agents/
    ├── rules/
    │   ├── brand-and-copy.md                      # CevizIQ naming, no private portal, plain Turkish copy
    │   ├── seo-and-geo.md                         # seo.ts, JsonLd, proxy.ts redirects, AdSense, llms*.txt
    │   └── lessons-learned.md                     # Living log of solved bugs/corrections ("/learn" target)
    └── skills/
        ├── pinarlik-release-checklist/
        │   └── SKILL.md                           # Pre-commit checks, lint/build, GitHub summary, IndexNow
        └── add-or-update-product/
            └── SKILL.md                           # Adding/editing products in src/data/products.ts + llms sync
```

---

## 4. Maintaining `lessons-learned.md` (and Using `/learn`)

Whenever a session uncovers a project quirk or you correct the agent's output:

1. Use `/learn` in chat **or** ask the agent to record the rule in `.agents/rules/lessons-learned.md`.
2. Keep each entry short and actionable (**Issue**, **Fix / Rule**, **Applies To**).
3. Keep rule files concise (each file has a 24 KB limit, and all always-on rules share a 20,000-token budget). Move long multi-step procedures out of `rules/` and into `.agents/skills/<name>/SKILL.md`.
