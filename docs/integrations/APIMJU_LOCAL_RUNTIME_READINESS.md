# APIMJU Local Runtime Readiness

This document describes how to set up, check, and run the APIMJU project locally for development and staging demos.

---

## Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- (Optional) rtk CLI for logged command execution

---

## 1. Clone and Set Up

```bash
# Install root dev dependencies (TypeScript, @types/node, @types/react, next)
rtk npm install

# Install Astro landing dependencies
cd astro-landing && rtk npm install && cd ..
```

---

## 2. Configure Environment

```bash
# Copy example env to .env.local (gitignored — NEVER commit .env.local)
cp .env.example .env.local
```

Edit `.env.local` and set real values:

```
# Generate a secure admin token:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

APIMJU_ADMIN_DEV_TOKEN=<your-generated-token>
MJU_API_BASE_URL=https://apis.mju.ac.th
MJU_API_TOKEN=<real-token-for-upstream-api>
```

**Never commit `.env.local` — it is gitignored.**

---

## 3. TypeScript Check

```bash
# Via package.json script (uses tsconfig.json)
rtk npm run check:backend

# Or directly
rtk npx tsc --noEmit --project tsconfig.json

# Or via check script
rtk bash scripts/check-apimju-routes.sh
```

Expected: `✓ All route files passed TypeScript check.`

---

## 4. Astro Landing Build

```bash
rtk npm run build:astro
# Output: astro-landing/dist/  (3 static pages: index, /en, /th)
```

---

## 5. Start Next.js Dev Server (backend + portal)

```bash
# From project root — requires Next.js installed separately if not present
rtk npx next dev
# Portal available at: http://localhost:3000/mju-portal
# Admin at:           http://localhost:3000/mju-portal/admin
# API health:         http://localhost:3000/api/mju/health
```

---

## 6. Health Check (server must be running)

```bash
rtk npm run health:local
# Returns JSON with status, storage, upstream, and mode fields
```

Expected shape:
```json
{
  "status": "ok",
  "mode": "local-json-dev",
  "storage": { "status": "ok", "count": 0 },
  "upstream": "unavailable",
  "ts": "2026-05-20T00:00:00.000Z"
}
```

`upstream: "unavailable"` is expected locally if MJU API is not reachable.

---

## 7. Admin Access Setup

1. Open `http://localhost:3000/mju-portal/admin`
2. Paste the value of `APIMJU_ADMIN_DEV_TOKEN` from your `.env.local` into the token input panel
3. Click **Set Token** — value is stored in `localStorage`
4. Requests load automatically

---

## 8. Storage Checks and Backups

```bash
# Validate the dev JSON storage file
rtk bash scripts/check-apimju-storage.sh

# Create a manual timestamped backup
rtk bash scripts/backup-dev-data.sh

# Clean auto-backups older than 7 days (keep manual backups)
rtk bash scripts/clean-dev-backups.sh

# Clean all backups older than 14 days
rtk bash scripts/clean-dev-backups.sh 14 --all
```

Backups live in `data/dev/backups/` (gitignored).

---

## 9. Gitignore Verification

The following are gitignored and must never be committed:
- `.env`, `.env.local`, `.env.*.local`
- `data/dev/access-requests.json`
- `data/dev/access-requests.json.tmp`
- `data/dev/backups/`
- `node_modules/`
- `.next/`, `dist/`

The following ARE committed (safe to commit):
- `.env.example` — placeholder values only
- `data/dev/.gitkeep` — keeps the directory tracked
- All source files in `lib/`, `app/`, `astro-landing/src/`

---

## 10. Key URLs (local dev)

| URL | Purpose |
|---|---|
| `http://localhost:3000/mju-portal` | Portal home |
| `http://localhost:3000/mju-portal/request` | Submit access request |
| `http://localhost:3000/mju-portal/status` | Check request status |
| `http://localhost:3000/mju-portal/admin` | Admin review (token required) |
| `http://localhost:3000/api/mju/health` | Health check |
| `http://localhost:3000/api/mju/access-requests` | POST — submit request |
| `http://localhost:3000/api/mju/access-requests/status` | GET — check status |
| `http://localhost:3000/api/mju/admin/access-requests` | GET — list all (token required) |
| `http://localhost:3000/api/mju/admin/access-requests/:id` | PATCH — update (token required) |
| `http://localhost:4321` | Astro landing (via `npm run dev:astro`) |
