#!/usr/bin/env bash
# scripts/clean-dev-backups.sh
# Removes auto-backups older than N days from data/dev/backups/.
# Preserves manual backups (*.manual.json) unless --all flag is given.
# Usage:
#   rtk bash scripts/clean-dev-backups.sh          # remove auto-backups > 7 days
#   rtk bash scripts/clean-dev-backups.sh 14       # remove auto-backups > 14 days
#   rtk bash scripts/clean-dev-backups.sh --all    # remove ALL backups > 7 days
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
BACKUP_DIR="$ROOT/data/dev/backups"

KEEP_DAYS=7
INCLUDE_MANUAL=false

for arg in "$@"; do
  case "$arg" in
    --all) INCLUDE_MANUAL=true ;;
    [0-9]*) KEEP_DAYS="$arg" ;;
  esac
done

echo "=== APIMJU Dev Backup Cleanup ==="
echo "Backup dir : $BACKUP_DIR"
echo "Keep newer than: ${KEEP_DAYS} days"
echo "Include manual: $INCLUDE_MANUAL"
echo ""

if [ ! -d "$BACKUP_DIR" ]; then
  echo "No backup directory found. Nothing to clean."
  exit 0
fi

REMOVED=0

while IFS= read -r -d '' FILE; do
  BASENAME=$(basename "$FILE")
  # Skip manual backups unless --all
  if [[ "$BASENAME" == *.manual.json ]] && [ "$INCLUDE_MANUAL" = false ]; then
    continue
  fi
  echo "Removing: $BASENAME"
  rm -f "$FILE"
  REMOVED=$((REMOVED + 1))
done < <(find "$BACKUP_DIR" -name "access-requests.*.json" -mtime "+${KEEP_DAYS}" -print0)

echo ""
if [ "$REMOVED" -eq 0 ]; then
  echo "✓ Nothing to remove (no files older than ${KEEP_DAYS} days)."
else
  echo "✓ Removed ${REMOVED} backup file(s)."
fi
