# Reference Blueprints — Coolify / Docker Compose & Render (`pinarlik.com`)

> **Reference Pattern Only — No Live VPS Connected**: `pinarlik.com` does **not** deploy to a live VPS or Coolify instance in this stage. Files in `infra/reference-coolify/` are portable, non-production blueprints validated locally to demonstrate OpenGitOps-style self-hosting and PaaS alternatives without sacrificing Git traceability.

## Files in This Directory

| File | Purpose |
| :--- | :--- |
| [docker-compose.yml](./docker-compose.yml) | Portable Compose v2 service running Next.js 16 on `127.0.0.1:3000` with `no-new-privileges:true`, loopback binding, and healthcheck. |
| [coolify.example.env](./coolify.example.env) | Placeholder-only environment variable keys matching `.env.example` (zero real secrets). |
| [render.example.yaml](./render.example.yaml) | Portable Render Blueprint (`type: web`) for running `pinarlik.com` with its API routes and `src/proxy.ts`. |

## Hosting Tier & ToS Notes
- **Vercel**: Early development/testing only on Hobby tier; commercial GA requires **Vercel Pro** (or migration to a commercial VPS/PaaS) to satisfy non-commercial ToS terms.
- **Render**: Because `pinarlik.com` includes server-side API routes (`/api/contact`, `/api/indexnow`, `/api/instagram`) and `src/proxy.ts`, it requires a **Render Web Service** (`render.example.yaml`). Pure static-only brochure sites without API routes/proxy can use **Render Static Sites** within included bandwidth.
- **Self-Managed VPS / Coolify v4.7.x**: Bind the container strictly to `127.0.0.1:3000` behind a hardened reverse proxy that strips spoofable forwarding/country headers and masks access-log IPs — see [vps-reverse-proxy-guide.md](../../docs/security/vps-reverse-proxy-guide.md).
- **Cloudflare**: Zero Cloudflare dependency in the current `pinarlik.com` baseline.

## Local Validation
```powershell
docker compose -f infra/reference-coolify/docker-compose.yml config --quiet
```

> **Before Any Live Container Deployment**: Pin the runtime image base inside your `Dockerfile` to an immutable `@sha256:...` digest (never `:latest` or mutable tags) per [AGENTS.md](../../AGENTS.md) Stage 8 guardrails.
