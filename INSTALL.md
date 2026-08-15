# Installation

## Release ZIP

1. Close Prism Launcher or leave it open and use its refresh-themes action after
   copying the files.
2. Download the latest `Strawberry-Mochi-Atelier-Prism-Theme.zip` release asset.
3. Extract the archive directly into the Prism Launcher data directory. The ZIP
   already contains the correct `themes`, `iconthemes`, and `catpacks` folders.
4. Open **Settings → Appearance** and choose `Strawberry Mochi Atelier` for the
   application theme, icon theme, and CatPack.
5. Set the cat fit mode to **Fit** and opacity to **92%**.

Existing Prism accounts, instances, Java installations, and launcher settings
are not part of this package and are not modified by the helper scripts.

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
