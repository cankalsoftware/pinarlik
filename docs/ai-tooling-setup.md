# AI Development Tooling Setup Guide (OpenSpec, Spec Kit & EGM)

This guide explains how to install, initialize, and verify the three AI engineering workflow tools used alongside `AGENTS.md` and `.agents/`:

| Tool | Primary Artifacts | Best Used For |
| :--- | :--- | :--- |
| **OpenSpec** (`@fission-ai/openspec`) | `openspec/specs/`, `openspec/changes/` | Canonical living specifications, delta change proposals, and date-stamped archives on active projects |
| **GitHub Spec Kit** (`specify-cli`) | `.specify/` | Project constitution, greenfield specifications, implementation plans, and task breakdowns |
| **EGM — Elephant-Goldfish Model** | Antigravity / agent plugin | Context-rich drafting (*Elephant*) paired with fresh-context independent review (*Goldfish*) |

> **Keep boundaries clean:** Keep universal coding, brand, and SEO guardrails in `AGENTS.md` and `.agents/rules/`, keep living product specs in `openspec/`, keep constitutions/greenfield plans in `.specify/`, and use EGM for brainstorming, drafting, and multi-angle document/design review.

---

## 1. OpenSpec (`@fission-ai/openspec`)

### Global Install
Requires Node.js and `npm`:

```powershell
npm install -g @fission-ai/openspec
```

### Initialize in a Project
From the repository root:

```powershell
openspec init
```

When prompted **`Select tools to set up`**:
- **Select `Antigravity`** (press `Space` to toggle, `Enter` to confirm).
- Only toggle additional agents (such as `Claude Code` or `Codex`) if you actively use those tools in the same repository — skipping unused tools avoids cluttering the repo with extra dot-directories.

### Verify & Optional Settings

```powershell
# Confirm the OpenSpec root and setup are healthy
openspec doctor

# Optional: disable anonymous telemetry
openspec config set telemetry.enabled false

# Optional: install PowerShell tab completion
openspec completion install
```

### Post-Init Git Check
Run `git status` and `git diff` immediately after `openspec init` to verify any existing framework or workspace blocks in `AGENTS.md` remained intact before committing.

---

## 2. GitHub Spec Kit (`specify-cli`)

`specify-cli` is installed via **`uv`** (Astral's fast Python package and tool manager).

### Step A — Install `uv` (Prerequisite)

**Windows (PowerShell):**
```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```
*(Alternative via winget: `winget install --id=astral-sh.uv -e`)*

Refresh `PATH` in the current shell (or reopen your terminal) and verify:
```powershell
$env:PATH = "$HOME\.local\bin;" + $env:PATH
uv --version
```

**macOS / Linux:**
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv --version
```

### Step B — Install `specify-cli`

```powershell
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
```

### Step C — Verify & Initialize in a Project

```powershell
# Verify installed CLI and agent tool detection
specify check

# Initialize Spec Kit inside an existing repository (creates .specify/)
specify init --here
```

Choose the AI assistant you actively use (matching your Antigravity / project setup) and review `git status` / `git diff` afterward.

---

## 3. EGM — Elephant-Goldfish Model (`google/elephant-goldfish-model`)

EGM is an AI assistant plugin (`Elephant` drafts with full context; `Goldfish` subagents review with fresh context).

### Install by Platform

- **Antigravity CLI (`agy`)**:
  ```sh
  agy plugin install https://github.com/google/elephant-goldfish-model
  ```
- **Antigravity App / Antigravity for IDEs**:
  Run `/plugin` in chat and install `google/elephant-goldfish-model`.
- **Claude Code**:
  ```sh
  claude plugin marketplace add google/elephant-goldfish-model
  claude plugin install egm@egm
  ```
- **Codex CLI**:
  ```sh
  codex plugin marketplace add google/elephant-goldfish-model
  codex plugin add egm@egm
  ```

Start a **new session** after installing the plugin.

### Core EGM Slash Commands
*(In Antigravity CLI and Claude Code, use the `/egm:` prefix shown below.)*

| Command | Purpose |
| :--- | :--- |
| `/egm:egm-brainstorm` | Explore an idea, challenge assumptions, and save `concepts_brief.md` |
| `/egm:egm-draft` | Turn a brief or notes into a structured `design_draft.md` |
| `/egm:egm-review` | Run 5-stage fresh-context Goldfish reviews on a draft |
| `/egm:egm-resolve` | Walk through review findings and decide changes |
| `/egm:egm-bootstrap` | Generate or update directory README documentation for a codebase |
| `/egm:egm-drift-report` | Compare checked-in docs against current source code |

---

## 4. Recommended Setup Order for Clean Git History

1. Start from a clean working tree (`git status` empty).
2. Run `openspec init` (selecting **`Antigravity`**) → verify with `openspec doctor` → review `git diff` → commit (`chore(openspec): initialize OpenSpec`).
3. Run `specify init --here` → verify with `specify check` → review `git diff` → commit (`chore(spec-kit): initialize .specify`).
4. Run the project's build check (e.g., `pnpm run build`) to confirm added tooling directories do not affect app routing or bundling.
