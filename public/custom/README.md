# Custom Assets Drop-In Folder

WinScene ships with 100% original vector icons, an original procedural wallpaper,
and open-source fonts (Inter & JetBrains Mono). No Microsoft logos, icons,
wallpapers, or Segoe UI files are included in this repository.

If you want to customize a render with your own local assets, drop them here and
pass their paths through the composition/theme overrides:

- `wallpaper.png` or `wallpaper.jpg` — Custom desktop wallpaper (pass `customWallpaper: 'custom/wallpaper.png'`)
- `icons/*.svg` or `icons/*.png` — Custom app or taskbar icons
- `fonts/*.woff2` — Custom local fonts loaded via `@font-face` in your own override stylesheet

Files placed in `public/custom/` are automatically served by Remotion via `staticFile('custom/<filename>')`.
