# Strawberry Mochi Atelier for Prism Launcher

![Prism Launcher with the Strawberry Mochi Atelier theme](screenshots/main-window.jpg)

A handcrafted strawberry-pink Prism Launcher theme with a matching icon set and
an automatic seasonal mochi-cat mascot. It is designed for a soft, premium
atelier look while keeping controls, focus states, logs, dialogs, and disabled
states readable.

## What is included

- a complete Qt/Fusion theme with custom radios, checkboxes, branches, arrows,
  progress bars, tabs, tooltips, menus, dialogs, and status colors;
- 44 scalable launcher icons in a consistent strawberry, plum, mint, and gold
  visual language;
- six transparent mascot assets: a neutral fallback, four seasons, and a
  distinct Halloween look;
- deterministic date-based switching through Prism Launcher’s native advanced
  CatPack format;
- local validation, GitHub Actions validation, and macOS/Linux and Windows
  installer helpers.

## Seasonal mascot schedule

| Period | Asset | Details |
| --- | --- | --- |
| 1 Dec – 29 Feb | Winter | Velvet, frost, scarf, icy-mint lantern |
| 1 Mar – 31 May | Spring | Blossoms, fresh leaves, mint lantern |
| 1 Jun – 31 Aug | Summer | Straw hat, berries, aqua-mint lantern |
| 1 Sep – 30 Nov | Autumn | Harvest beret, berries, wheat, warm lantern |
| 20 Oct – 3 Nov | Halloween priority | Distinct plum witch hat, moon charm, magical lantern |

The neutral mascot remains a safe fallback. Prism evaluates variants from top
to bottom, so the Halloween range is listed before the wider autumn range.
Cross-year winter matching and leap day are supported.

<p align="center">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier_spring.png" alt="Spring mascot" width="18%">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier_summer.png" alt="Summer mascot" width="18%">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier_autumn.png" alt="Autumn mascot" width="18%">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier_halloween.png" alt="Halloween mascot" width="18%">
  <img src="catpacks/Strawberry-Mochi-Atelier/mochi_atelier_winter.png" alt="Winter mascot" width="18%">
</p>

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
Windows, run `./scripts/install.ps1` in PowerShell.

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
balance and portability, icon inventory, PNG alpha capability, every seasonal
boundary, leap day, and overlap priority. CI additionally parses every SVG with
`xmllint` and tests the generated ZIP.

## Compatibility

Built and visually verified with Prism Launcher 11.0.3 on macOS. The asset and
manifest formats are platform-independent and use Prism Launcher’s documented
theme, icon-theme, and advanced CatPack mechanisms.

## License and credits

- Code, QSS, SVG controls, and icon generator: MIT.
- Original generated mascot artwork and previews: CC0-1.0.
- Mascot artwork generated with OpenAI ImageGen and curated for Mykhailo
  Solovei.

See [LICENSE](LICENSE) and the SPDX `.license` sidecars for exact per-file
licensing. Prism Launcher is a separate GPL-licensed project; this repository is
not affiliated with or endorsed by the Prism Launcher project.
