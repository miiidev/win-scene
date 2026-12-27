# Custom Assets Drop-In Folder

WinScene ships with 100% original vector icons, an original procedural wallpaper,
and open-source fonts (`Inter` & `JetBrains Mono`). No Microsoft logos, icons,
wallpapers, or Segoe UI files are committed to this repository.

## One-Command Local Windows 11 Sync

On a Windows 11 PC, run:

```bash
npm run sync-win11
```

This copies your **own locally installed** Windows 11 assets (`SegUIVar.ttf`,
`wallpaper-light.jpg`, `wallpaper-dark.jpg`) into `public/custom/` (which is
gitignored). WinScene automatically detects and uses them in Studio and renders.

## Manual Drop-In Overrides

Everything in `public/custom/` (except this README) is gitignored and auto-detected:

- `wallpaper-light.jpg` / `wallpaper-light.png` — Light mode wallpaper
- `wallpaper-dark.jpg` / `wallpaper-dark.png` — Dark mode wallpaper
- `wallpaper.jpg` / `wallpaper.png` — Fallback wallpaper for both modes
- `fonts/SegUIVar.ttf` or `fonts/custom-ui.woff2` — Custom UI font
- `icons/start.svg` (or `.png`) — Custom Start button icon
- `icons/browser.svg`, `icons/files.svg`, `icons/terminal.svg`, etc. — Custom app icons
