# APIMJU Production Hardening Lite — Witness Document

**Date:** 2026-05-20  
**Phase:** Production Hardening Lite Pass (Staging-Readiness)  
**Status:** ✅ Delivered  

---

## Files Changed

| File | Change |
|---|---|
| `lib/access-requests.ts` | Atomic writes, backup-before-write, size guard, StorageError, `checkStorageHealth()`, field length limits, safe JSON parse |
| `lib/rate-limiter.ts` | **New** — in-memory per-IP rate limiter |
| `lib/admin-auth.ts` | **New** — `requireAdminToken()` helper reading `APIMJU_ADMIN_DEV_TOKEN` |
| `lib/server-logger.ts` | **New** — structured `logAction()` / `logError()` helpers |
| `app/api/mju/access-requests/route.ts` | Rate limiting + structured logging |
| `app/api/mju/admin/access-requests/route.ts` | Token auth + logging |
| `app/api/mju/admin/access-requests/[id]/route.ts` | Token auth + logging |
| `app/api/mju/health/route.ts` | Storage status + mode field |
| `app/mju-portal/admin/page.tsx` | Token input panel + localStorage + token sent in all fetch headers |

---

## 1. Admin Token Behaviour

**Server side** (`lib/admin-auth.ts`):
- Reads `process.env.APIMJU_ADMIN_DEV_TOKEN` (set in `.env.local`, never committed).
- If env var is absent or empty → returns `503` with configuration error message.
- Compares against `x-admin-token` request header → mismatch returns `401`.
- Both admin routes (`GET /api/mju/admin/access-requests` and `PATCH /api/mju/admin/access-requests/[id]`) call `requireAdminToken()` as the first check before any logic runs.

**Client side** (`app/mju-portal/admin/page.tsx`):
- On mount, reads `localStorage.getItem('apimju_admin_token')`.
- Dark token config panel always visible below the DEV banner.
- "Set Token" / "Update" button saves to `localStorage`; "Clear" removes it.
- All fetch calls send `x-admin-token: <value>` header.
- `401` / `503` responses show a clear "Access denied" message instead of silently failing.

**To use locally:**
```
# .env.local (never commit)
APIMJU_ADMIN_DEV_TOKEN=your-long-random-dev-token
```

---

## 2. Storage Safety Behaviour

**Atomic writes** (`saveRequests`):
- Serialises to a `.tmp` file first, then `fs.rename()` into place — avoids partial writes on crash.

**Backup before write:**
- Before every write, copies the existing file to `data/dev/backups/access-requests.YYYYMMDD-HHMMSS.json`.
- Best-effort: silently skips if no file exists yet.

**Max file size guard (`MAX_FILE_SIZE = 5 MB`):**
- `loadRequests()` calls `fs.stat()` before reading.
- If size > 5 MB, throws `StorageError('oversize', …)` → callers return `500`.

**Corrupt file guard:**
- `JSON.parse()` failure throws `StorageError('corrupt', …)` instead of returning `[]`.
- Prevents silent data loss by refusing to overwrite a corrupt file.

**`checkStorageHealth()`** (used by health route):
- Returns `{ status: 'ok' | 'missing' | 'corrupt' | 'oversize', count? }` without throwing.

---

## 3. Rate Limit Behaviour

**File:** `lib/rate-limiter.ts`  
**Applied to:** `POST /api/mju/access-requests`

| Setting | Value |
|---|---|
| Limit | 10 submissions per IP |
| Window | 10 minutes (rolling) |
| Storage | In-memory `Map` — resets on server restart |
| Response on breach | `429 Too Many Requests` + `Retry-After` header (seconds) |

IP is derived from `x-forwarded-for` (first entry) → `x-real-ip` → `'unknown'`.  
A `setInterval` prune runs every 15 minutes to release fully-expired IP entries.

---

## 4. Health Route Output Shape

`GET /api/mju/health` now returns:

```json
{
  "status": "ok",          // "ok" | "degraded"
  "mode": "local-json-dev",
  "storage": {
    "status": "ok",        // "ok" | "missing" | "corrupt" | "oversize"
    "count": 4             // only present when status === "ok"
  },
  "upstream": "ok",        // "ok" | "unavailable"
  "ts": "2026-05-20T14:30:00.000Z"
}
```

HTTP status: `200` when both storage and upstream are ok; `503` otherwise.  
Sensitive paths are not exposed in the response.

---

## 5. Field Validation Limits

Enforced in `validateInput()` (server-side):

| Field | Min | Max |
|---|---|---|
| `name` | 2 chars | 200 chars |
| `email` | 5 chars + `@` | 254 chars (RFC 5321) |
| `organization` | 2 chars | 300 chars |
| `systemName` | 2 chars | 200 chars |
| `url` | — | 500 chars |
| `endpoints` | 2 chars | 2000 chars |
| `purpose` | 10 chars | 5000 chars |

Inputs are checked against trimmed values. Email is normalised to lowercase.

---

## 6. Logging

`lib/server-logger.ts` — structured JSON to stdout (`console.log`), prefix `[APIMJU]`.  
Never logs secrets, tokens, or full PII. Email domain only logged (not full address) on submission.

Example log entries:
```
[APIMJU] {"ts":"2026-05-20T14:30:00Z","action":"access-request.submitted","requestId":"MJU-API-20260520-A1B2","emailDomain":"mju.ac.th"}
[APIMJU] {"ts":"2026-05-20T14:31:00Z","action":"admin.list","count":4}
[APIMJU] {"ts":"2026-05-20T14:32:00Z","action":"admin.patch","requestId":"MJU-API-20260520-A1B2","statusSet":"approved","noteSet":true}
[APIMJU] {"ts":"2026-05-20T14:33:00Z","action":"access-request.rate-limited","ip":"192.168.1.1"}
[APIMJU] {"ts":"2026-05-20T14:34:00Z","action":"health.check","storageStatus":"ok","upstreamOk":false}
```

---

## 7. Build / TypeCheck Status

`npx tsc --noEmit --allowJs --target esnext --moduleResolution bundler --strict false` — **0 errors** across all 11 files.  
Existing `POST /api/mju/access-requests` and `GET /api/mju/access-requests/status` routes still compile and behave identically.

---

## Remaining TODOs (max 3)

1. **Add a root `tsconfig.json` + `package.json`** — project has no root Next.js config; add these for reliable type-checking and editor support.
2. **Replace in-memory rate limiter with Redis/KV store** before any multi-instance or persistent staging deployment.
3. **Replace token comparison with a timing-safe comparison** (`crypto.timingSafeEqual`) before any network-exposed staging deployment.
