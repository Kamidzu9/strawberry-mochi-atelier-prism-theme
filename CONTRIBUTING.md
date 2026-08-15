# Contributing

Keep changes within the existing strawberry, plum, mint, cream, and champagne
gold visual system. New mascot images must be transparent RGBA PNGs; new SVGs
must be valid XML and should include an SPDX `.license` sidecar.

Mascot changes must follow [MASCOT_GUIDE.md](MASCOT_GUIDE.md). The CatPack is
single-image by design; seasonal variants and extra character inventory are not
accepted.

Before opening a change, run:

```bash
npm test
npm run package
unzip -t dist/Strawberry-Mochi-Atelier-Prism-Theme.zip
```

Please include a Prism Launcher screenshot for visible UI changes.
