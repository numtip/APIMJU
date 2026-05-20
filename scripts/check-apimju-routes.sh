#!/usr/bin/env bash
# scripts/check-apimju-routes.sh
# Verifies that all API route files and lib modules typecheck cleanly.
# Usage: rtk bash scripts/check-apimju-routes.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "=== APIMJU Route TypeCheck ==="
echo "Root: $ROOT"
echo ""

cd "$ROOT"

# Require npx / tsc
if ! command -v npx >/dev/null 2>&1; then
  echo "ERROR: npx not found. Install Node.js >= 18." >&2
  exit 1
fi

# Prefer project tsconfig if present
if [ -f "$ROOT/tsconfig.json" ]; then
  echo "Using tsconfig.json..."
  npx tsc --noEmit --project "$ROOT/tsconfig.json"
else
  echo "No tsconfig.json found — running with inline flags..."
  npx tsc --noEmit --allowJs --target esnext --moduleResolution bundler --strict false \
    lib/access-requests.ts \
    lib/rate-limiter.ts \
    lib/admin-auth.ts \
    lib/server-logger.ts \
    lib/mju-api.ts \
    app/api/mju/access-requests/route.ts \
    app/api/mju/access-requests/status/route.ts \
    app/api/mju/admin/access-requests/route.ts \
    "app/api/mju/admin/access-requests/[id]/route.ts" \
    app/api/mju/health/route.ts \
    "app/mju-portal/admin/page.tsx"
fi

echo ""
echo "✓ All route files passed TypeScript check."
