# Antigravity Toolset Guide: App + IDE Together

Think of Antigravity not as a single chatbot window, but as **two complementary surfaces powered by the same agent brain and workspace rules**:

- **Antigravity App (2.0)** — Your **multi-agent command center** for planning, parallel conversations, subagents, browser checks, scheduled automations, and reviewing artifacts/diffs.
- **Antigravity IDE** — Your **in-editor precision workbench** (built on VS Code) for fast autocomplete, localized inline edits, visual diff review, and compiler/lint fixes.

Both surfaces read the exact same `AGENTS.md`, `.agents/` customizations, and global `~/.gemini/config/` setup automatically.

---

## Quick Decision Guide: App vs. IDE

| Task | Best Surface | Key Feature / Shortcut |
| :--- | :--- | :--- |
| Explore ideas, interview requirements, write a plan | **App** (or IDE Sidebar) | `/grill-me`, `/plan`, `/boost` |
| Run multi-file changes, subagents, or parallel chats | **App** | Workspace chats, `/teamwork`, `Ctrl + Alt + O` |
| Test a live web UI / local dev server in Chrome | **App** | `/browser` |
| Schedule recurring tasks or delayed reminders | **App** | `/schedule` (Scheduled Tasks sidebar) |
| Fast line-by-line coding, imports & jump navigation | **IDE** | **Antigravity Tab** (`Tab`, `Esc`, `Ctrl + →` / `⌘ + →`) |
| Refactor or document a specific highlighted block | **IDE** | **Inline Command** (`Ctrl + I` / `⌘ + I`) |
| Fix inline TypeScript / ESLint squiggles on the spot | **IDE** | **Diagnostic Auto-Fix** & **Inline Code Lenses** |
| Review diffs, run security/release checks, commit | **App + IDE** | IDE Visual Diffs + `Check OWASP` / `git summary` |

---

## Part 1 — Antigravity App (2.0) Playbook

### 1. Always Start Inside a Project (Workspace)
- Select or open your **Project** in the left sidebar before starting a coding task.
- Working inside a project scopes file access, terminal permissions, rules (`AGENTS.md`, `.agents/`), and chat history to that repository instead of running `"outside of project"`.
- You can safely run **multiple chats in parallel** across projects (or on independent tasks inside the same project).

### 2. Use `@` Mentions & Media Uploads for Instant Context
Type `@` in the prompt box to attach exact context without pasting walls of text:
- **Files & Folders** — target specific files (`@src/proxy.ts`, `@AGENTS.md`)
- **Previous Conversations** — reference an earlier chat with `@` to continue work cleanly in a fresh conversation without long recaps
- **Terminals** — share live terminal output or errors
- **Rules & MCP Tools** — attach specific rules or connected tool servers
- **Screenshots & Files** — drag-and-drop or paste UI screenshots directly into the chat canvas

### 3. Slash Commands (`/`) Cheat Sheet

| Command | Purpose |
| :--- | :--- |
| `/plan` | Design a step-by-step plan before editing any files |
| `/grill-me` | Have the agent interview you with focused questions to lock down design decisions first |
| `/goal` | Keep the agent working thoroughly until a larger goal is completely finished |
| `/boost` | Engage deeper reasoning, strategic planning, and rigorous verification on complex tasks |
| `/teamwork` | Coordinate multiple parallel agents on a large project |
| `/browser` | Hand off live web UI inspection, interaction, or previews to the browser subagent |
| `/schedule` | Set up recurring background automations (cron) or one-time timers |
| `/compact` | Summarize a long conversation to free up context window without starting over |
| `/learn` | Persist a user correction or workflow preference so future sessions follow it |

### 4. Use the Side Panel & Overview (`Ctrl + Alt + O`)
Open the right-hand overview/side panel to monitor everything without scrolling through long chat logs:
- **Artifacts** — plans, reports, and design summaries
- **Files Changed / Diffs** — review every edited file in one place
- **Terminals** — inspect running builds, dev servers, and command logs
- **Subagents** — track background research, browser, or worker agents

### 5. Tune Sandbox & Permissions (Global vs. Project-Level)
In **Settings** (left sidebar):
- **Terminal Sandbox**: Keep enabled so safe read/build/test commands auto-run without constant approval prompts.
- **Tool Execution Policy**: Choose how terminal commands run (`proceed-in-sandbox`, `request-review`, `always-proceed`, `strict`).
- **Global Policies**: Control non-workspace file access (`allow` / `ask` / `deny`), internet access, command allowlists/denylists, and browser domain allowlists.
- **Project-Level Overrides**: Override sandbox mode, file access, internet access, auto-execution policy, or permission grants for a specific repository when it needs tighter or looser rules.

---

## Part 2 — Antigravity IDE Playbook

Use **Antigravity IDE** whenever you want hands-on editing speed and tight visual feedback inside code files.

### 1. Three AI Interaction Modalities

1. **Passive — Antigravity Tab (Autocomplete & Supercomplete)**
   - Context-aware insertions, edits, and multi-line diff previews (`Supercomplete`) driven by surrounding code, open tabs, and terminal output.
   - **Tab to Jump**: Press `Tab` to jump to the next predicted edit location.
   - **Tab to Import**: Automatically inserts missing imports at the top of the file.
   - **Controls**: Accept full suggestion (`Tab`), cancel (`Esc`), or accept word-by-word (`Ctrl + →` on Windows/Linux, `⌘ + →` on macOS).

2. **Instructive — Inline Command (`Ctrl + I` / `⌘ + I`)**
   - **Highlight code + `Ctrl + I`**: Refactor, simplify, or modify *only* the selected block.
   - **Cursor + `Ctrl + I` (no selection)**: Generate new code right at the cursor.
   - Great for localized fixes, component tweaks, JSDoc/docstrings, and quick rewrites.

3. **Collaborative — Sidebar Chat, Agent Mode & Planning Mode**
   - Shares the same multi-step Agent Mode and Planning Mode capabilities right beside your open editor tabs.

### 2. Editor UI Integrations
- **Inline Code Lenses**: One-click actions above functions/classes (*Refactor*, *Write Tests*, *Explain Code*).
- **Visual Diff Overlays**: Inline green/red editor highlights so you can accept or reject individual agent changes in-context.
- **Diagnostic Auto-Fix**: Trigger AI fixes directly from compiler errors, ESLint squiggles, or the Problems pane.

---

## Part 3 — Recommended Combined Workflow (App + IDE)

Use both tools in a clean loop so neither gets in the other's way:

1. **Scope & Design (App)**
   - Open your **Project**, run `/grill-me` or `/plan` (or `openspec-propose` / `/egm:egm-draft`), and approve the plan.
2. **Execute & Verify Heavy Work (App)**
   - Let the App agent implement multi-file features, run builds/tests, or inspect live UI with `/browser`.
   - Monitor diffs and artifacts via `Ctrl + Alt + O`.
3. **Inspect & Polish in Editor (IDE)**
   - Review the resulting edits with **Visual Diff Overlays** in Antigravity IDE.
   - Use **Antigravity Tab** and **`Ctrl + I`** for quick copy tweaks, CSS/layout polish, or inline refactors.
   - *(Tip: Avoid saving manual edits in the IDE to a file while an App agent is actively writing to that exact file; wait for the agent turn to finish first.)*
4. **Audit & Ship (App or IDE Sidebar)**
   - Run **`Check OWASP`** before major releases when adding routes/APIs/auth.
   - Run **`git summary`** (or your project release checklist) to verify clean status and generate the GitHub commit message and changelog.
5. **Capture Lessons (`/learn`)**
   - Whenever you fix a subtle bug or adjust a workflow rule, run `/learn` or log it in `.agents/rules/lessons-learned.md` and `docs/project-log.md`.

---

## Part 4 — Shared Customization Foundation

Every skill and rule you configure works seamlessly in **both** Antigravity App and Antigravity IDE:

- **Workspace-scoped** (Git-tracked in this repo):
  - `AGENTS.md` and `.agents/rules/` (always-on project rules)
  - `.agents/skills/` (on-demand project workflows)
  - See [AI Customizations Guide](./ai-customizations-guide.md) and [AI Tooling Setup](./ai-tooling-setup.md)
- **Global-scoped** (`~/.gemini/config/` on your machine):
  - Available in every project (`bootstrap-project-agents` — includes SEO/AEO/GEO/IndexNow & `Check OWASP`, `github-deploy-summary`, `project-decision-log`)
  - Ask `"what are the global skills"` in any chat to see your active cross-project toolkit.