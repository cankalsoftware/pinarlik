# api

## Overview
Next.js App Router API endpoints directory grouping backend route handlers for contact form submission, IndexNow search-engine notifications, and Instagram feed delivery.

## Subdirectories & Boundaries
- `contact`: [./contact/EGM.md](./contact/EGM.md) - Validates contact/order form submissions and dispatches SMTP email notifications (`POST /api/contact`).
- `indexnow`: [./indexnow/EGM.md](./indexnow/EGM.md) - Exposes IndexNow metadata and submits URL updates to `api.indexnow.org` (`GET`/`POST /api/indexnow`).
- `instagram`: [./instagram/EGM.md](./instagram/EGM.md) - Serves dynamic curated Instagram feed data from `@/data/instagram` (`GET /api/instagram`).
