#!/usr/bin/env bash
# scripts/check-apimju-storage.sh
# Validates the dev JSON storage file for basic integrity.
# Usage: rtk bash scripts/check-apimju-storage.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
STORAGE_FILE="$ROOT/data/dev/access-requests.json"
MAX_BYTES=$((5 * 1024 * 1024))  # 5 MB

echo "=== APIMJU Storage Check ==="
echo "File: $STORAGE_FILE"
echo ""

# Check file exists
if [ ! -f "$STORAGE_FILE" ]; then
  echo "STATUS: missing"
  echo "  No storage file found. It will be created on first submission."
  exit 0
fi

# Check size
FILE_SIZE=$(wc -c < "$STORAGE_FILE")
echo "Size : ${FILE_SIZE} bytes"
if [ "$FILE_SIZE" -gt "$MAX_BYTES" ]; then
  echo "STATUS: oversize"
  echo "  ERROR: File exceeds 5 MB limit (${FILE_SIZE} bytes). Rotate or archive data." >&2
  exit 1
fi

# Validate JSON (requires node)
if ! command -v node >/dev/null 2>&1; then
  echo "WARN: node not found — skipping JSON parse check."
  echo "STATUS: unchecked"
  exit 0
fi

PARSE_RESULT=$(node -e "
  const fs = require('fs');
  try {
    const data = JSON.parse(fs.readFileSync('$STORAGE_FILE', 'utf-8'));
    if (!Array.isArray(data)) { process.stdout.write('not-array'); process.exit(1); }
    process.stdout.write(String(data.length));
  } catch(e) {
    process.stdout.write('corrupt');
    process.exit(1);
  }
" 2>&1) || {
  echo "STATUS: corrupt"
  echo "  ERROR: JSON parse failed. Raw result: $PARSE_RESULT" >&2
  echo "  Backups are in data/dev/backups/ — restore the latest if needed." >&2
  exit 1
}

echo "Records: $PARSE_RESULT"
echo "STATUS: ok"
echo ""
echo "✓ Storage file is valid."
