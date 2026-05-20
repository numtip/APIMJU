# APIMJU Local Deployment Readiness — Witness Document

**Date:** 2026-05-20  
**Phase:** Local Deployment Readiness Pass  
**Status:** ✅ Delivered  

---

## Files Changed

| File | Change |
|---|---|
| `package.json` | **New** — root package.json with scripts, devDependencies |
| `tsconfig.json` | **New** — root tsconfig for backend/lib typecheck |
| `.env.example` | **New** — placeholder env with comments; safe to commit |
| `.gitignore` | Updated — added `data/dev/` JSON and backup rules |
| `data/dev/.gitkeep` | **New** — tracks empty dev data directory |
| `lib/admin-auth.ts` | Exported `AdminDenied` interface; fixes TS2339 narrowing under `strict: false` |
| `app/api/mju/admin/access-requests/route.ts` | Import `AdminDenied`; use explicit cast to fix narrowing errors |
| `app/api/mju/admin/access-requests/[id]/route.ts` | Import `AdminDenied`; use explicit cast to fix narrowing errors |
| `scripts/check-apimju-routes.sh` | **New** — TypeScript route checker |
| `scripts/check-apimju-storage.sh` | **New** — dev JSON storage validator |
| `scripts/backup-dev-data.sh` | **New** — manual timestamped backup |
| `scripts/clean-dev-backups.sh` | **New** — prune old auto-backups by age |
| `docs/integrations/APIMJU_LOCAL_RUNTIME_READINESS.md` | **New** — local setup and run guide |

---

## Root package.json Scripts

| Script | Command | Purpose |
|---|---|---|
| `build:astro` | `cd astro-landing && npm install && npm run build` | Build Astro static site |
| `dev:astro` | `cd astro-landing && npm install && npm run dev` | Start Astro dev server |
| `check:backend` | `npx tsc --noEmit --project tsconfig.json` | TypeScript check all lib + app routes |
| `check:routes` | same + echo | Alias with output confirmation |
| `health:local` | `curl http://localhost:3000/api/mju/health` | Live health check (server must be running) |
| `type-check` | `npx tsc --noEmit --project tsconfig.json` | Alias for CI use |

DevDependencies installed: `typescript ^5.4.5`, `@types/node ^20.14.0`, `@types/react ^18.3.0`, `next ^14.2.0`.

---

## TypeScript Fix: `AdminDenied` Export

**Root cause:** `strict: false` in tsconfig implies `strictNullChecks: false`, which weakens discriminated union narrowing on boolean literal types (`ok: true` / `ok: false`). TypeScript could not narrow `AuthResult` to its `{ ok: false }` branch inside `if (!auth.ok)`.

**Fix:** Exported `AdminDenied` interface from `lib/admin-auth.ts`; both admin routes import it and use `auth as AdminDenied` for an explicit type cast after the `!auth.ok` guard. The runtime behavior is identical — the cast only affects type-checking.

---

## Environment Behaviour

| File | Committed | Contains secrets |
|---|---|---|
| `.env.example` | ✅ Yes | ❌ No — placeholders only |
| `.env.local` | ❌ No (gitignored) | ✅ Real tokens go here |

Generate a safe admin token:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Local Run / Check Commands

```bash
# Type-check all lib + route files
rtk npm run check:backend

# Check storage file health
rtk bash scripts/check-apimju-storage.sh

# Build Astro static site
rtk npm run build:astro

# Script-based route check (also works without package.json)
rtk bash scripts/check-apimju-routes.sh
```

---

## Verification Results

| Check | Result |
|---|---|
| `tsc --noEmit --project tsconfig.json` | ✅ 0 errors (exit 0) |
| `scripts/check-apimju-routes.sh` | ✅ Passed |
| `scripts/check-apimju-storage.sh` (no file) | ✅ STATUS: missing (correct) |
| `data/dev/access-requests.json` gitignored | ✅ Confirmed via `git check-ignore` |
| Astro build (`npm run build`) | ✅ 3 pages, exit 0 |
| `.env.local` gitignored | ✅ Existing rule |
| No real secrets committed | ✅ `.env.example` has placeholders only |

---

## Remaining TODOs (max 3)

1. **`npx next dev` requires Next.js installed at root.** Add `next` to regular dependencies (not just devDependencies) or add a `dev:backend` script that ensures Next.js is available before starting.
2. **Astro audit vulnerabilities.** `npm audit` in `astro-landing/` shows 3 vulnerabilities (2 moderate, 1 high) in Astro dependencies. Run `npm audit fix` when safe.
3. **Add a CI entrypoint script** (e.g. `scripts/ci-check.sh`) that runs `check:backend`, `check-apimju-storage`, and `build:astro` sequentially with clear pass/fail output for pipeline integration.
