#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUTPUT_DIR="${1:-$ROOT_DIR/dist}"
ARCHIVE="$OUTPUT_DIR/Strawberry-Mochi-Atelier-Prism-Theme.zip"
TEMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/strawberry-mochi-atelier.XXXXXX")"
TEMP_ARCHIVE="$TEMP_DIR/Strawberry-Mochi-Atelier-Prism-Theme.zip"
trap 'rm -rf "$TEMP_DIR"' EXIT

mkdir -p "$OUTPUT_DIR"
cd "$ROOT_DIR"
zip -q -r "$TEMP_ARCHIVE" themes iconthemes catpacks \
  -x '*/.DS_Store' '*/drafts/*'
mv -f "$TEMP_ARCHIVE" "$ARCHIVE"
printf 'Created %s\n' "$ARCHIVE"
