# WinScene

A **Windows 11-style desktop** drawn entirely in code with **Remotion** and **TypeScript**, so you can showcase apps in 4K videos without screen recording.

## Highlights
- **100% vector & DOM UI** — razor sharp when the camera zooms in at 4K
- **3D-tilted camera for 16:9 & 9:16** — frames any named UI element cleanly with log-scale zoom, 3D perspective tilt, and subtle organic drift
- **Frame-driven motion** — every animation is computed from `useCurrentFrame()` (zero CSS transitions or timers)
- **Declarative named-target timeline** — author scenes with `moveTo`, `click`, `type`, `wait`, and `camera` targeting elements by name (`'taskbar.start'`, `'start.app.browser'`, `'browser.addressBar'`, `'browser.window'`), never hard-coded coordinates
- **Natural pointer & seeded typing** — curved Bezier-eased pointer arcs, brief pre-click hesitation, `ClickRings`, and deterministic human-rhythm typing (`seed` guarantees identical renders)
- **Clean asset policy** — zero Microsoft logos, icons, wallpapers, or Segoe UI files. Ships with original vector icons, 5 SVG wallpaper presets, open fonts (`Inter` + `JetBrains Mono`), and a `public/custom/` drop-in folder for your own assets

## Setup

```bash
npm install
```

## Interactive Preview (Remotion Studio)

```bash
npm run studio
```

Available compositions:
- `WinScene-16x9` (1920×1080 @ 60fps) — Full 12.5s demo: opens Start, launches Browser, types URL, page loads
- `WinScene-16x9-4K` (3840×2160 @ 60fps) — 4K landscape
- `WinScene-9x16` (1080×1920 @ 60fps) — Vertical portrait (Shorts / Reels / TikTok)
- `WinScene-9x16-4K` (2160×3840 @ 60fps) — 4K portrait
- `WinScene-WindowAnim` — Open / minimize / restore / close window animation showcase

## Render Commands

```bash
# 16:9 Landscape
npm run render:16x9        # 1920x1080 -> out/winscene-16x9.mp4
npm run render:16x9:4k     # 3840x2160 -> out/winscene-16x9-4k.mp4

# 9:16 Portrait
npm run render:9x16        # 1080x1920 -> out/winscene-9x16.mp4
npm run render:9x16:4k     # 2160x3840 -> out/winscene-9x16-4k.mp4

# Single still frame
npm run still              # -> out/preview.png
```

## Timeline API Example

```ts
import { camera, click, moveTo, type, wait } from './engine/actions';

export const myScene = {
  id: 'browser-launch-demo',
  seed: 1337,
  timeline: [
    camera({ target: 'desktop', tiltX: 1.5, tiltY: -1.4, duration: 0 }),
    wait(0.45),

    camera({ target: 'taskbar.start', zoom: 1.85, duration: 0.7 }),
    moveTo('taskbar.start', { duration: 0.65, cursor: 'pointer' }),
    click('taskbar.start', { hesitate: 0.14, cursor: 'pointer' }),

    camera({ target: 'start.menu', padding: 75, duration: 0.68 }),
    moveTo('start.app.browser', { duration: 0.58, cursor: 'pointer' }),
    click('start.app.browser', { hesitate: 0.14, cursor: 'pointer' }),
    wait(0.55),

    camera({ target: 'browser.addressBar', zoom: 2.0, duration: 0.72 }),
    moveTo('browser.addressBar', { duration: 0.55, cursor: 'text' }),
    click('browser.addressBar', { hesitate: 0.12, cursor: 'text' }),
    type('browser.addressBar', 'https://winscene.dev', {
      wpm: 72,
      pressEnter: true,
    }),

    wait(0.3),
    camera({ target: 'browser.window', padding: 64, duration: 0.95 }),
    wait(2.8),
  ],
};
```

## Custom Assets & Local Windows 11 Sync (`public/custom/`)

On a Windows 11 PC, you can sync your **own locally installed** `Segoe UI Variable` font and Bloom wallpapers into the gitignored `public/custom/` folder in one command:

```bash
npm run sync-win11
```

WinScene automatically detects them—no config changes needed, and `.gitignore` ensures they are never committed. You can also drop custom `.svg`/`.png` icons into `public/custom/icons/`. See [public/custom/README.md](public/custom/README.md).
