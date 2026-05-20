# APIMJU Lightweight Admin Review — Witness Document

**Date:** 2026-05-20  
**Phase:** Admin Review Pass (Dev Prototype)  
**Status:** ✅ Delivered  

---

## Scope Delivered

### 1. `lib/access-requests.ts` — Helper additions

| Symbol | Type | Purpose |
|---|---|---|
| `VALID_STATUSES` | `const` | Single source of truth for allowed status values |
| `RequestStatus` | `type` | Derived union type from `VALID_STATUSES` |
| `AccessRequest.reviewerNote` | field | Optional reviewer note stored on each request |
| `listAccessRequests()` | async fn | Return all requests from `data/dev/access-requests.json` |
| `updateAccessRequestStatus()` | async fn | Update status + set `updatedAt`; returns updated record or error |
| `addAccessRequestNote()` | async fn | Replace reviewer note + set `updatedAt`; returns updated record |

`getAllRequests()` is preserved for backward compatibility.

---

### 2. Admin API Routes

#### `GET /api/mju/admin/access-requests`
- Returns all requests as `{ success: true, requests: [...] }`.
- No secrets or tokens exposed.
- 500 on unexpected error.

#### `PATCH /api/mju/admin/access-requests/[id]`
- Body: `{ status?: string, reviewerNote?: string }` (at least one required).
- Server-side validation:
  - `status` must be one of `submitted | under_review | approved | rejected` (checked against `VALID_STATUSES`).
  - `reviewerNote` must be a string ≤ 2000 chars.
  - Returns `400` on bad input, `404` if ID not found.
- `updatedAt` is stamped on every change.
- Returns updated request object.

---

### 3. Admin Portal Page — `/mju-portal/admin`

**File:** `app/mju-portal/admin/page.tsx`

#### Features
| Feature | Implementation |
|---|---|
| Dev-only warning banner | Persistent red bar at top of page |
| List all requests | Table with ID, system name, email, sensitivity, status, dates |
| Filter by status | Status chip bar + select dropdown (both synced) |
| Search | Client-side filter on ID, email, system name, applicant name |
| View details | Side panel (slide-in overlay) on row click |
| Update status | Select dropdown in panel, validated client + server |
| Add reviewer note | Textarea in panel, max 2000 chars |
| Save changes | PATCH call; optimistic update of local state |
| Refresh | Manual reload button |
| Back link | Link to `/mju-portal` in header |

Visual style reuses `shared-styles.ts` colors, spacing, and typography — consistent with existing portal pages.

---

### 4. Data Persistence

- All changes written to `data/dev/access-requests.json` via existing `saveRequests()`.
- `updatedAt` is refreshed on every status or note change.
- Existing `POST /api/mju/access-requests` and `GET /api/mju/access-requests/status` flows are untouched and continue to work.

---

### 5. TypeScript Check

Run with `npx tsc --noEmit --allowJs --target esnext --moduleResolution bundler --strict false`.  
**Result: 0 errors** across all changed and existing route files.

> Note: project has no `tsconfig.json` or root `package.json` — standalone tsc check used. A proper `tsconfig.json` is a remaining TODO.

---

## Files Changed

| File | Change |
|---|---|
| `lib/access-requests.ts` | Added `VALID_STATUSES`, `RequestStatus`, `reviewerNote` field, `listAccessRequests()`, `updateAccessRequestStatus()`, `addAccessRequestNote()` |
| `app/api/mju/admin/access-requests/route.ts` | **New** — `GET` list route |
| `app/api/mju/admin/access-requests/[id]/route.ts` | **New** — `PATCH` update route |
| `app/mju-portal/admin/page.tsx` | **New** — admin UI page |

---

## Security Notes

- No authentication implemented (dev prototype only).
- No secrets, tokens, or env vars exposed in responses.
- Status values validated server-side against allowlist.
- Note length capped at 2000 chars server-side.
- Admin routes are clearly marked `DEV-ONLY` in comments.

---

## Remaining TODOs (max 3)

1. **Add a root `tsconfig.json` + `package.json`** — project currently has no root Next.js config, making type-checking fragile.
2. **Add basic access control** (even a dev hard-coded token or IP allowlist) before any non-local deployment.
3. **Paginate the admin list** — for datasets with many requests, the current in-memory client filter will need server-side pagination.
