# Installation

## Release ZIP

1. Close Prism Launcher or leave it open and use its refresh-themes action after
   copying the files.
2. Download the latest `Strawberry-Mochi-Atelier-Prism-Theme.zip` release asset.
3. For a clean v1 → v2 upgrade, run the helper script below. It archives only
   known Strawberry Mochi legacy files before copying the new package. If you
   install manually, remove the old `Strawberry-Mochi` folders and replace the
   three `Strawberry-Mochi-Atelier` folders instead of merging them.
4. Open **Settings → Appearance** and choose `Strawberry Mochi Atelier` for the
   application theme, icon theme, and CatPack.
5. Set the cat fit mode to **Fit** and opacity to **92%**.

Existing Prism accounts, instances, Java installations, and launcher settings
are not part of this package and are not modified by the helper scripts.
Known legacy theme assets are moved into a timestamped folder below
`PrismLauncher/backups`; they are not permanently deleted.

## Helper scripts

macOS and Linux:

```bash
./scripts/install.sh
```

Windows PowerShell:

```powershell
.\scripts\install.ps1
```

Set `PRISM_ROOT` before running either script if Prism uses a portable or custom
data directory.

## Remove

Delete only these three folders from the Prism Launcher data directory after
selecting a different theme, icon theme, and CatPack:

- `themes/Strawberry-Mochi-Atelier`
- `iconthemes/Strawberry-Mochi-Atelier`
- `catpacks/Strawberry-Mochi-Atelier`
