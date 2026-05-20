# APIMJU Session Summary - 2026-05-20

## Architecture Overview

APIMJU is a local monorepo-style workspace with three main surfaces:

- `astro-landing/` for the bilingual Astro landing site
- `app/mju-portal/` for the Next.js portal pages and user-facing request flow
- `app/api/mju/` plus `lib/` for the backend request, admin, storage, logging, and health logic

The platform uses server-side environment variables for upstream MJU API access and a local JSON-backed request store for development/runtime verification.

## Completed Phases

- Astro bilingual landing delivery
- Institutional identity and visual polish pass
- Portal UI and navigation integration
- Minimal backend implementation for access requests and status lookup
- Admin review workflow scaffold
- Production-hardening-lite pass
- Local runtime readiness work
- Final local QA verification

## Current Runtime Flow

1. User opens the Astro landing site or the Next.js portal.
2. Requests are submitted through `/mju-portal/request` to `POST /api/mju/access-requests`.
3. The backend validates the request, applies rate limiting, and stores the request in local runtime storage.
4. Users can check status through `/mju-portal/status` and `GET /api/mju/access-requests/status`.
5. Admins review requests through `/mju-portal/admin` using token-protected API routes.
6. The health endpoint `/api/mju/health` checks both upstream API reachability and storage health.

## Current Security Model

- Admin access is dev-only and protected with `APIMJU_ADMIN_DEV_TOKEN`.
- The token is sent as `x-admin-token` from the admin UI.
- Upstream MJU API access uses server-side environment variables only.
- `.env.example` is safe to commit and contains placeholders only.
- `.env.local` is excluded from git.
- `data/dev/access-requests.json` and `data/dev/backups/` are gitignored.
- Logging code warns against leaking secrets or full PII.

## Current Limitations

- Admin auth is not production-grade yet; it must be replaced with OAuth/RBAC before production.
- Rate limiting is in-memory/local and should be replaced with a distributed mechanism for multi-instance deployment.
- Runtime request storage is local JSON for dev/local verification, not a production datastore.
- Upstream MJU integration still depends on proper deployment-time environment configuration.

## Important Paths and Files

- [package.json](/mnt/f/projectAi/apimju/package.json)
- [tsconfig.json](/mnt/f/projectAi/apimju/tsconfig.json)
- [.env.example](/mnt/f/projectAi/apimju/.env.example)
- [.gitignore](/mnt/f/projectAi/apimju/.gitignore)
- [app/api/mju/access-requests/route.ts](/mnt/f/projectAi/apimju/app/api/mju/access-requests/route.ts)
- [app/api/mju/access-requests/status/route.ts](/mnt/f/projectAi/apimju/app/api/mju/access-requests/status/route.ts)
- [app/api/mju/admin/access-requests/route.ts](/mnt/f/projectAi/apimju/app/api/mju/admin/access-requests/route.ts)
- [app/api/mju/admin/access-requests/[id]/route.ts](/mnt/f/projectAi/apimju/app/api/mju/admin/access-requests/[id]/route.ts)
- [app/api/mju/health/route.ts](/mnt/f/projectAi/apimju/app/api/mju/health/route.ts)
- [app/mju-portal/page.tsx](/mnt/f/projectAi/apimju/app/mju-portal/page.tsx)
- [astro-landing/src/pages/index.astro](/mnt/f/projectAi/apimju/astro-landing/src/pages/index.astro)
- [lib/admin-auth.ts](/mnt/f/projectAi/apimju/lib/admin-auth.ts)
- [lib/mju-api.ts](/mnt/f/projectAi/apimju/lib/mju-api.ts)
- [docs/integrations/APIMJU_FINAL_LOCAL_QA_WITNESS.md](/mnt/f/projectAi/apimju/docs/integrations/APIMJU_FINAL_LOCAL_QA_WITNESS.md)

## Local Run Commands

From `/mnt/f/projectAi/apimju`:

```bash
npm run check:backend
npm run check:routes
npm run build:astro
```

For local Astro development:

```bash
cd astro-landing
npm run dev
```

For local Next.js / API checks, use the root scripts above.

## Staging Readiness Notes

- Local QA passed.
- All requested routes exist.
- No real secrets were found in the repository.
- `.env.example` is safe.
- Runtime data paths are protected by `.gitignore`.
- The main remaining staging concern is replacing dev-only admin auth and validating real staging environment values.

## Known Deferred Items

- Replace dev-only admin auth with OAuth/RBAC
- Move runtime storage away from local JSON for multi-environment use
- Replace in-memory rate limiting with a distributed store when scaling beyond one instance

## GO / NO-GO Recommendation

**GO for staging discussion.**

The current state is clean, verified locally, and ready for a staging planning conversation. It is not production-ready until the deferred auth and scaling items are addressed.
