# Interface & Data Contracts (`pinarlik.com`)

> **Last Verified**: 2026-12-17  
> **Paired Visual Diagrams**: [../diagrams/README.md](../diagrams/README.md)

## 1. Contract Inventory & Traceability

| Contract File | Open Standard | Bounded Scope | Linked ADRs, Code & Unit Tests |
| :--- | :--- | :--- | :--- |
| [openapi.yaml](./openapi.yaml) | **OpenAPI `3.1.0`** | Synchronous HTTP routes: `POST /api/contact`, `GET`/`POST /api/indexnow`, `GET /api/instagram` | `ADR-0001`–`0003`, `src/proxy.ts`, `src/lib/*Service.ts`, `tests/*.test.ts` |
| [catalog-ai-feed.odcs.yaml](./catalog-ai-feed.odcs.yaml) | **ODCS `v3.2.0`** | Zero-price product catalog schema (`Product`), Schema.org JSON-LD, and `public/llms*.txt` feeds | `ADR-0002`–`0003`, `src/types/index.ts`, `src/data/products.ts`, `public/llms*.txt` |

### Why `asyncapi.yaml` Is Intentionally Omitted
`pinarlik.com` is a stateless Next.js 16 storefront with **no message queues, webhooks, or offline SQLite outbox sync** (and `US-190` reads Instagram Graph API synchronously on a 15-minute server cache with Webhooks turned OFF). Omitting an empty `asyncapi.yaml` avoids unnecessary protocol bloat per disciplined Phase 1 scope rules.

---

## 2. Build -> Validate -> Consume Downstream Workflow

1. **Build from Verified Truth**:
   - Every HTTP path, field length (`fullName <= 120`, `phone <= 40`, `email <= 160`, `message <= 4000`), timing guard (`>= 2000ms`), status code (`200`, `400`, `401`, `429`, `500`, `502`, `503`), and catalog field mirrors shipped `src/lib/*Service.ts` and `src/types/index.ts` verbatim.
2. **Validate Locally or in IDE**:
   - **ODCS (`*.odcs.yaml`)**: VS Code, Antigravity, and JetBrains IDEs automatically recognize the `.odcs.yaml` suffix via SchemaStore for live syntax & schema validation.
   - **OpenAPI (`openapi.yaml`)**: Validate anytime without adding repo dependencies via:
     ```powershell
     npx -y @redocly/cli lint docs/architecture/contracts/openapi.yaml
     ```
3. **Consume Downstream**:
   - Keep unit assertions in `tests/contactService.test.ts`, `tests/indexnowService.test.ts`, `tests/instagramService.test.ts`, and `tests/rateLimit.test.ts` (`pnpm test`) synchronized whenever any contract field, enum, or error status changes.
