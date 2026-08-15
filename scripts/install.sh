#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ -n "${PRISM_ROOT:-}" ]]; then
  TARGET="$PRISM_ROOT"
elif [[ "$(uname -s)" == "Darwin" ]]; then
  TARGET="$HOME/Library/Application Support/PrismLauncher"
else
  TARGET="$HOME/.local/share/PrismLauncher"
fi

BACKUP_DIR=""
archive_legacy() {
  local source_path="$1"
  [[ -e "$source_path" ]] || return 0

  if [[ -z "$BACKUP_DIR" ]]; then
    BACKUP_DIR="$TARGET/backups/strawberry-mochi-v2-legacy-$(date +%Y%m%d-%H%M%S)-$$"
  fi

  local relative_path="${source_path#$TARGET/}"
  local backup_path="$BACKUP_DIR/$relative_path"
  mkdir -p "$(dirname "$backup_path")"
  mv "$source_path" "$backup_path"
  printf 'Archived legacy asset: %s\n' "$relative_path"
}

archive_legacy "$TARGET/themes/Strawberry-Mochi"
archive_legacy "$TARGET/iconthemes/Strawberry-Mochi"
archive_legacy "$TARGET/catpacks/Strawberry-Mochi"
archive_legacy "$TARGET/catpacks/Strawberry-Mochi-Atelier/drafts"

for legacy_asset in \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_spring.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_spring.png.license" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_summer.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_summer.png.license" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_autumn.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_autumn.png.license" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_halloween.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_halloween.png.license" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_winter.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/mochi_atelier_winter.png.license" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/preview.png" \
  "$TARGET/catpacks/Strawberry-Mochi-Atelier/preview.png.license" \
  "$TARGET/themes/Strawberry-Mochi-Atelier/preview.png" \
  "$TARGET/themes/Strawberry-Mochi-Atelier/preview.png.license" \
  "$TARGET/themes/Strawberry-Mochi-Atelier/resources/atelier-stardust.svg" \
  "$TARGET/iconthemes/Strawberry-Mochi-Atelier/preview.png" \
  "$TARGET/iconthemes/Strawberry-Mochi-Atelier/preview.png.license" \
  "$TARGET/iconthemes/Strawberry-Mochi-Atelier/scalable/customcommadns.svg" \
  "$TARGET/iconthemes/Strawberry-Mochi-Atelier/scalable/customcommadns.svg.license"; do
  archive_legacy "$legacy_asset"
done

mkdir -p "$TARGET/themes" "$TARGET/iconthemes" "$TARGET/catpacks"
cp -R "$ROOT_DIR/themes/Strawberry-Mochi-Atelier" "$TARGET/themes/"
cp -R "$ROOT_DIR/iconthemes/Strawberry-Mochi-Atelier" "$TARGET/iconthemes/"
cp -R "$ROOT_DIR/catpacks/Strawberry-Mochi-Atelier" "$TARGET/catpacks/"

printf 'Installed Strawberry Mochi Atelier into %s\n' "$TARGET"
if [[ -n "$BACKUP_DIR" ]]; then
  printf 'Archived v1 legacy assets in %s\n' "$BACKUP_DIR"
fi
printf 'Select the theme, icon theme, and CatPack in Prism Launcher Settings → Appearance.\n'
