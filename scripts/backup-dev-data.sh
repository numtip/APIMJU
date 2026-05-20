#!/usr/bin/env bash
# scripts/backup-dev-data.sh
# Creates a timestamped manual backup of data/dev/access-requests.json.
# Usage: rtk bash scripts/backup-dev-data.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
STORAGE_FILE="$ROOT/data/dev/access-requests.json"
BACKUP_DIR="$ROOT/data/dev/backups"

echo "=== APIMJU Dev Data Backup ==="

if [ ! -f "$STORAGE_FILE" ]; then
  echo "No storage file found at: $STORAGE_FILE"
  echo "Nothing to back up."
  exit 0
fi

mkdir -p "$BACKUP_DIR"

STAMP=$(date '+%Y%m%d-%H%M%S')
BACKUP_FILE="$BACKUP_DIR/access-requests.${STAMP}.manual.json"

cp "$STORAGE_FILE" "$BACKUP_FILE"

echo "Backup created: $BACKUP_FILE"
echo "Size: $(wc -c < "$BACKUP_FILE") bytes"
echo ""
echo "✓ Backup complete."
