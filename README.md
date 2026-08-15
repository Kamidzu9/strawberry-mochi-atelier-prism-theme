# Strawberry Mochi Atelier for Prism Launcher

![Prism Launcher with the Strawberry Mochi Atelier theme](screenshots/main-window.jpg)

A handcrafted strawberry-pink Prism Launcher theme with a matching icon set and
one canonical mochi-cat mascot. It combines a soft atelier finish with restrained
Minecraft-inspired block geometry while keeping controls, focus states, logs,
dialogs, and disabled states readable.

## What is included

- a complete Qt/Fusion theme with custom radios, checkboxes, branches, arrows,
  progress bars, tabs, tooltips, menus, dialogs, and status colors;
- 43 scalable launcher icons in a consistent strawberry, plum, mint, and gold
  visual language;
- one canonical transparent mascot asset with stable anatomy, clothing,
  inventory, pose, and silhouette;
- Minecraft-inspired block-grid surfaces, tighter crafted corners, pixel-step
  accents, and the mascot's existing voxel lantern;
- local validation, GitHub Actions validation, and macOS/Linux and Windows
  installer helpers.

## Canonical mascot

<p align="center">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier.png" alt="Canonical Strawberry Mochi Atelier mascot" width="46%">
</p>

The CatPack intentionally has no date variants. Every launch uses this exact
asset; new clothing, inventory, seasonal props, and silhouette drift are treated
as regressions. See [MASCOT_GUIDE.md](MASCOT_GUIDE.md) for the locked identity
and Minecraft-integration rules.

## Install

Download the ZIP from the latest release and extract its `themes`,
`iconthemes`, and `catpacks` folders into your Prism Launcher data directory:

| Platform | Prism Launcher data directory |
| --- | --- |
| macOS | `~/Library/Application Support/PrismLauncher` |
| Windows | `%APPDATA%\PrismLauncher` |
| Linux | `~/.local/share/PrismLauncher` |
| Flatpak | `~/.var/app/org.prismlauncher.PrismLauncher/data/PrismLauncher` |

Or clone the repository and run `./scripts/install.sh` on macOS/Linux. On
Windows, run `./scripts/install.ps1` in PowerShell. The v2 installers archive
only known v1 legacy assets before copying the clean package.

Then refresh or restart Prism Launcher and select all three items in
**Settings → Appearance**:

1. Theme: `Strawberry Mochi Atelier`
2. Icon theme: `Strawberry Mochi Atelier`
3. CatPack: `Strawberry Mochi Atelier`

Recommended cat settings are **Fit** and **92% opacity**. See [INSTALL.md](INSTALL.md)
for the full procedure.

## Validate and package

```bash
npm test
npm run package
```

The validator checks the JSON manifests, all referenced paths, QSS brace
balance and portability, icon inventory, the single-mascot invariant, and PNG
alpha capability. CI additionally parses every SVG with `xmllint` and tests the
generated ZIP.

## Compatibility

Built and visually verified with Prism Launcher 11.0.3 on macOS. The asset and
manifest formats are platform-independent and use Prism Launcher’s documented
theme, icon-theme, and CatPack mechanisms.

## License and credits

- Code, QSS, SVG controls, and icon generator: MIT.
- Original generated mascot artwork and screenshots: CC0-1.0.
- Mascot artwork generated with OpenAI ImageGen and curated for Mykhailo
  Solovei.

See [LICENSE](LICENSE) and the SPDX `.license` sidecars for exact per-file
licensing. Prism Launcher is a separate GPL-licensed project; this repository is
not affiliated with or endorsed by the Prism Launcher project.
