# Model Context Protocol (MCP) Reference Guide (`pinarlik.com`)

> **Note:** This repository does **not** run or require any active MCP servers today. This guide and its companion template ([`docs/mcp_config.example.json`](./mcp_config.example.json)) exist purely as a non-executable reference for team onboarding and the AI-augmented SDLC book companion.

---

## 1. What Is MCP?

The **Model Context Protocol (MCP)** is an open standard enabling structured, two-way integrations between AI coding agents and external systems. Instead of writing ad-hoc glue scripts or asking developers to copy-paste database rows and dashboard outputs into chat, an MCP server exposes:

- **Tools**: Typed actions the agent can invoke cleanly (for example, running read-only SQL queries, looking up framework docs, or fetching issue state).
- **Resources**: Addressable documents or schema snapshots the agent can read on demand.
- **Prompts**: Reusable workflow prompts exposed by the integration provider.

---

## 2. Where Antigravity Loads `mcp_config.json`

A common point of confusion is assuming MCP configs belong inside `.agents/mcp_config.json` alongside workspace rules and skills. In Antigravity:

| Customization Type | Discovered Location | Loaded Automatically? |
| :--- | :--- | :--- |
| **Rules & Skills** | `.agents/rules/*.md`, `.agents/skills/*/SKILL.md` | Yes (per workspace) |
| **Global MCP Config** | `~/.gemini/config/mcp_config.json` | Yes (across all workspaces on your machine) |
| **Plugin MCP Config** | `plugins/<plugin_name>/mcp_config.json` / Agent Marketplace plugins | Yes (when plugin is enabled) |

Because workspace `.agents/` does **not** auto-load `.agents/mcp_config.json` — and because live MCP configs frequently contain API tokens or workstation paths — active configs belong in machine-local `~/.gemini/config/mcp_config.json` or managed Marketplace plugins rather than a public Git repository. Inspect connected servers anytime under **Additional Options (`...`) > MCP Servers**.

---

## 3. When & Why You Need MCP (vs. Built-In Agent Tools)

| Project Profile | Recommended Setup | Why |
| :--- | :--- | :--- |
| **`pinarlik.com` today** *(Next.js 16 static/App Router site, local TypeScript catalogs in `src/data/`, 3 lightweight API routes)* | **Built-in tools only** (file read/edit, shell commands, web search, browser subagent) — **no custom MCP needed** | All content, routes, and build/verification commands live directly inside the workspace with zero external database, CMS, or issue tracker dependencies. |
| **Future / larger full-stack projects** *(Postgres/Supabase DB, Figma design system, Linear/Jira tickets, Vercel/Cloudflare deployments, fast-moving frameworks)* | **Official Marketplace Plugins** first, or custom MCP entries in `~/.gemini/config/mcp_config.json` | Eliminates brittle CLI scraping, gives live schema inspection and documentation lookup (`Context7`), and separates OAuth/tokens from repository source code. |

---

## 4. Supported Transports & Schema

See [`docs/mcp_config.example.json`](./mcp_config.example.json) for a valid, secret-free template demonstrating both supported transports in Antigravity:

1. **Stdio Transport (Local Executables)**
   - Uses `command` (required), optional `args`, and optional `env`.
   - The Language Server spawns the local command and communicates over `stdin`/`stdout`.
2. **Streamable HTTP Transport (Remote Endpoints)**
   - Uses `url` (required) pointing directly to the server's Streamable HTTP endpoint (typically `/mcp`).
   - Legacy HTTP+SSE (`/sse` from MCP 2024-11-05) is **not** supported natively; if a legacy SSE endpoint must be reached, wrap it behind a stdio bridge such as `mcp-remote`.

---

## 5. Team & Public-Repo Security Guardrails (OWASP `ASI04` / `ASI02`)

If a project uses MCP servers, follow these rules:
- **Commit templates, never secrets**: Track a clean example such as `docs/mcp_config.example.json` with `${ENV_VAR}` placeholders — never commit real API keys, tokens, database URLs, or local workstation paths (`<home-dir>/...`).
- **Prefer Marketplace plugins**: Official plugins handle authentication via managed OAuth flows without raw credentials in plain JSON.
- **Verify supply chain (`ASI04`)**: Treat third-party stdio packages or remote MCP URLs as executable dependencies; verify publisher provenance and pin package versions.
- **Default to least privilege (`ASI02`)**: Enable read-only flags where supported (e.g., `EXAMPLE_READONLY=true`) and require explicit human approval before allowing destructive or live-production mutations.

---

## 6. How to Activate an MCP Server Locally (Future Reference)

1. Copy only the specific server block you need from [`docs/mcp_config.example.json`](./mcp_config.example.json) into your machine-local `~/.gemini/config/mcp_config.json`.
2. Replace placeholders (`${EXAMPLE_API_TOKEN}`) via your local environment or secure plugin sign-in — never commit those values back to Git.
3. Open **Additional Options (`...`) > MCP Servers** in Antigravity to verify the server connects and check which tools are exposed.
