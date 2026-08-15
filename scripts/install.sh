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

mkdir -p "$TARGET/themes" "$TARGET/iconthemes" "$TARGET/catpacks"
cp -R "$ROOT_DIR/themes/Strawberry-Mochi-Atelier" "$TARGET/themes/"
cp -R "$ROOT_DIR/iconthemes/Strawberry-Mochi-Atelier" "$TARGET/iconthemes/"
cp -R "$ROOT_DIR/catpacks/Strawberry-Mochi-Atelier" "$TARGET/catpacks/"

printf 'Installed Strawberry Mochi Atelier into %s\n' "$TARGET"
printf 'Select the theme, icon theme, and CatPack in Prism Launcher Settings → Appearance.\n'
