# APIMJU

[![Astro](https://img.shields.io/badge/Astro-Landing%20Site-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![Next.js](https://img.shields.io/badge/Next.js-Portal-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20Aware-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Status](https://img.shields.io/badge/Status-Staging--Ready%20Prototype-0f766e)](#current-status)

Built for Maejo University API ecosystem.

APIMJU is a platform-grade prototype that combines a bilingual Astro landing site, a Next.js portal, and lightweight API routes for access requests, admin review, and health checks. The repository is designed for local verification, staging discussion, and future hardening without exposing secrets or runtime data.

## Project Overview

APIMJU presents a clear public landing experience, a structured portal for request submission and status tracking, and server-side routes that manage request storage, admin review, and upstream MJU API integration.

The current shape is intentionally focused:
- Bilingual public presence for Thai and English audiences
- A request workflow that is easy to inspect locally
- A dev-only admin review path for controlled approvals
- Minimal backend wiring that keeps secrets server-side
- Local QA evidence and repository documentation for reviewers

## Architecture Summary

```text
                        APIMJU
                          |
        +-----------------+------------------+
        |                                    |
   Astro Landing                        Next.js Portal
   (public site)                     (request / status / admin)
        |                                    |
        +-----------------+------------------+
                          |
                    API Routes
                          |
        +-----------------+------------------+
        |                                    |
   JSON Persistence                     Admin Review
   (local runtime data)            (dev-only token gate)
```

### System Layers

- `astro-landing/` serves the bilingual public landing experience.
- `app/mju-portal/` serves the portal UI for requests, status, catalog, FAQ, and admin review.
- `app/api/mju/` contains the backend routes for submission, status lookup, admin actions, and health checks.
- `lib/` contains the shared request, auth, logging, rate limiting, and upstream integration logic.
- `data/dev/` holds local runtime files that are intentionally excluded from git.

## Screenshots

Screenshots are not committed yet. Add future visuals under [docs/screenshots/](docs/screenshots/).

Suggested placeholders:
- `landing-home.png`
- `portal-request.png`
- `portal-admin.png`
- `api-health.png`

## Current Features

- Bilingual landing pages for Thai and English audiences.
- Request submission flow for access requests.
- Status tracking for submitted requests.
- Dev-only admin review workflow.
- Lightweight hardening with rate limiting and server-side secret handling.
- Final local QA verified and documented.

## Bilingual Support

The Astro landing site currently provides:
- `/` for the default landing experience
- `/en/` for the English experience
- `/th/` for the Thai experience

This keeps the public entry point simple while preserving a bilingual presentation layer for future collaboration and review.

## Current Workflow

1. User lands on the Astro public site.
2. User enters the Next.js portal to request access or check request status.
3. The request is posted to `POST /api/mju/access-requests`.
4. The request state is stored in local runtime JSON during development.
5. Admins review requests through the dev-only admin UI and protected API routes.
6. Health checks confirm upstream API and storage readiness.

## Security Model

APIMJU uses a dev-only security model for the current prototype:
- Admin access is protected by `APIMJU_ADMIN_DEV_TOKEN`.
- The admin UI sends the token as `x-admin-token`.
- Upstream MJU API access stays server-side through environment variables.
- `.env.example` is safe to commit because it contains placeholders only.
- `.env.local` is excluded from git.
- Local runtime files in `data/dev/` are ignored.

This model is appropriate for local development and staging discussion, but not for production use.

## Deferred by Design

These items are intentionally postponed so the repository stays lightweight and reviewable:

- PostgreSQL: local JSON is enough for current prototype validation.
- OAuth production: dev-only admin auth is sufficient for the current review stage.
- Redis: rate limiting is intentionally local and minimal for now.
- Kubernetes: deployment complexity is deferred until the prototype stabilizes.
- Observability stack: full tracing and dashboards can wait until staging scope is final.

## Roadmap

- Replace dev-only admin auth with production-grade authentication.
- Move runtime persistence from local JSON to a managed datastore.
- Add staging-ready environment configuration and deployment notes.
- Introduce production observability when the deployment target is finalized.
- Extend screenshots and user guidance once visual review assets are available.

## Current Status

**Staging-ready prototype**

The repository is in a strong local verification state:
- routes are present
- QA is complete
- secrets are not committed
- runtime data is excluded
- the current design is ready for staging discussion

## Repository Structure

```text
apimju/
├── app/
│   ├── api/mju/
│   └── mju-portal/
├── astro-landing/
├── data/
│   └── dev/
├── docs/
│   ├── context/
│   ├── integrations/
│   └── screenshots/
├── lib/
├── scripts/
├── vendor/
├── package.json
├── tsconfig.json
└── README.md
```

## Quick Commands

From the repository root:

```bash
npm run check:backend
npm run check:routes
npm run build:astro
```

Astro development:

```bash
cd astro-landing
npm run dev
```

## Important Paths

- [docs/integrations/APIMJU_FINAL_LOCAL_QA_WITNESS.md](docs/integrations/APIMJU_FINAL_LOCAL_QA_WITNESS.md)
- [docs/integrations/APIMJU_SESSION_SUMMARY_20260520.md](docs/integrations/APIMJU_SESSION_SUMMARY_20260520.md)
- [app/api/mju/](app/api/mju)
- [app/mju-portal/](app/mju-portal)
- [astro-landing/src/pages/](astro-landing/src/pages)
- [lib/](lib)

## Notes for Reviewers

- The repository is intentionally concise and documentation-led.
- Witness files capture validation history without changing runtime behavior.
- Future screenshot assets should be added to [docs/screenshots/](docs/screenshots/).
