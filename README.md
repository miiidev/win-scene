<div align="center">

# WinScene

**Show Windows apps being used in your videos without ever screen recording.**

A pixel-faithful **Windows 11 Fluent 2** desktop rebuilt in code with [Remotion](https://www.remotion.dev) and TypeScript.

[![Remotion](https://img.shields.io/badge/Remotion-4.x-0B84F3?style=flat-square)](https://www.remotion.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square)](https://www.typescriptlang.org)
[![4K Ready](https://img.shields.io/badge/Output-4K%2016%3A9%20%26%209%3A16-0067C0?style=flat-square)](#render-commands)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](#license)

</div>

![Four moments from WinScene: Fluent 2 Dark Start Menu, 4K zoomed address-bar typing, integrated-tab Browser in Light mode, and Dark mode desktop](docs/demo.jpg)

---

## Why WinScene instead of screen recording?

Every window, taskbar icon, Start menu tile, cursor path, and keystroke is drawn in **pure vector & DOM**, driven strictly by the frame number:

- **Razor-sharp 4K zooms** — push the camera 2–4× into a single word or address bar at `3840×2160` with zero pixelation.
- **Zero awkward retakes** — the cursor glides on a natural curve, hesitates briefly before clicking, and hits the exact target every time.
- **Human typing, zero unplanned typos** — seeded keystroke cadence (bursts, word beats, punctuation pauses) guarantees bit-identical renders.
- **One timeline → `16:9` and `9:16`** — write a scene once and export both YouTube landscape and Shorts/Reels/TikTok portrait with a 3D-tilted camera.
- **Light & Dark Fluent 2** — authentic 8px radii, Mica/Acrylic surfaces, integrated browser tabs, and spring open/minimize/close animations.

---

## Write a scene in 15 lines

Target UI elements by **name** (`'taskbar.start'`, `'start.app.browser'`, `'browser.addressBar'`, `'browser.window'`) — never hard-coded pixel coordinates:

```ts
import { camera, click, moveTo, type, wait } from './engine/actions';

export const browserDemo = {
  id: 'browser-launch-demo',
  seed: 1337,
  timeline: [
    camera({ target: 'desktop', tiltX: 1.5, tiltY: -1.4, duration: 0 }),
    wait(0.45),

    // Open Start & launch Browser
    camera({ target: 'taskbar.start', zoom: 1.85, duration: 0.7 }),
    moveTo('taskbar.start', { duration: 0.65, cursor: 'pointer' }),
    click('taskbar.start', { hesitate: 0.14, cursor: 'pointer' }),

    camera({ target: 'start.menu', padding: 75, duration: 0.68 }),
    moveTo('start.app.browser', { duration: 0.58, cursor: 'pointer' }),
    click('start.app.browser', { hesitate: 0.14, cursor: 'pointer' }),
    wait(0.55),

    // Zoom into address bar, type URL with seeded human rhythm, load page
    camera({ target: 'browser.addressBar.text', zoom: 2.0, duration: 0.72 }),
    moveTo('browser.addressBar', { duration: 0.55, cursor: 'text' }),
    click('browser.addressBar', { hesitate: 0.12, cursor: 'text' }),
    type('browser.addressBar', 'https://winscene.dev', { wpm: 72, pressEnter: true }),

    wait(0.3),
    camera({ target: 'browser.window', padding: 64, duration: 0.95 }),
    wait(2.8),
  ],
};
```

---

## Use with Your AI Agent (Claude Code, Cursor, Codex, Antigravity)

WinScene ships as a ready-to-use **agent skill** ([SKILL.md](SKILL.md) + [references/parts.md](references/parts.md)).

**Install in Claude Code / Antigravity / Codex:**
```bash
# macOS / Linux
git clone https://github.com/miiidev/win-scene ~/.claude/skills/win-scene

# Windows PowerShell
git clone https://github.com/miiidev/win-scene "$HOME\.claude\skills\win-scene"
```

Then just describe the video you want:
> *"Use WinScene: open Windows Terminal, run `npm run dev`, then switch to Browser, type `http://localhost:3000`, and scroll down the page. 15 seconds, dark mode, 16:9 and 9:16."*

---

## Quick Start

```bash
git clone https://github.com/miiidev/win-scene.git
cd win-scene
npm install
npm run studio
```

Remotion Studio opens in your browser so you can scrub through every composition live:
- `WinScene-16x9` & `WinScene-16x9-Dark` — 12.5s Light & Dark Windows 11 demo (1080p @ 60fps)
- `WinScene-16x9-4K` — 4K landscape (`3840×2160`)
- `WinScene-9x16` & `WinScene-9x16-4K` — Vertical portrait (`1080×1920` / `2160×3840`)
- `WinScene-Workflow-16x9` & `WinScene-Workflow-9x16` — Multi-app workflow: File Explorer + Start live search + Windows Terminal build + Browser
- `WinScene-WindowAnim` — Open, minimize, restore, and close spring animations

## Capture Any Real Website

Turn any live URL or `localhost:3000` into a tall screenshot that `<BrowserApp />` scrolls through smoothly:

```bash
npm run capture -- https://your-site.com my-site
```

Then pass `capturedPage={{ src: 'custom/pages/my-site.png', scrollY }}` to `<BrowserApp />` and drive `scrollY` with `scroll('browser.viewport', 640)` in your timeline.

## Render Commands

```bash
# 16:9 Landscape
npm run render:16x9        # 1920x1080 -> out/winscene-16x9.mp4
npm run render:16x9:4k     # 3840x2160 -> out/winscene-16x9-4k.mp4

# 9:16 Portrait (Shorts / Reels / TikTok)
npm run render:9x16        # 1080x1920 -> out/winscene-9x16.mp4
npm run render:9x16:4k     # 2160x3840 -> out/winscene-9x16-4k.mp4

# Single still frame
npm run still              # -> out/preview.png
```

---

## Optional: Use Your Own Local Windows 11 Assets

WinScene ships **zero** Microsoft logos, icons, wallpapers, or Segoe UI files — it works out of the box on Windows, macOS, and Linux with original vector art and open fonts (`Inter` + `JetBrains Mono`).

If you are rendering on a **Windows 11 PC** and want your videos to use your own locally installed `Segoe UI Variable` font and Bloom wallpapers, run:

```bash
npm run sync-win11
```

This copies them into `public/custom/` (which is **gitignored** so copyrighted assets are never committed), and WinScene automatically switches to them in Studio and renders. You can also drop custom app icons into `public/custom/icons/` (see [public/custom/README.md](public/custom/README.md)).

---

## What's Included

| Area | Details |
|---|---|
| **Desktop & Shell** | 48px centered Acrylic Taskbar, 216px Search pill, grouped Quick Settings tray, clock, floating 640×684 Start Menu with live app search (`settle()` spring), Light & Dark Fluent 2 palettes |
| **Window System** | 8px rounded Mica windows, 46×32 caption controls, Snap Layouts hover flyout, integrated tab bars, taskbar-origin open/minimize/restore/close animations |
| **Built-in Apps** | **Browser** (integrated tabs, omnibox, loader, real site capture + smooth scroll), **Windows Terminal** (PowerShell tabs, typed CLI, Braille spinner, streamed output), **File Explorer** (tabs, breadcrumb bar, command toolbar, sidebar, details list) |
| **Pointer & Overlays** | Seeded curved Bezier arcs, pre-click hesitation, Windows 11 arrow/hand/I-beam cursors, `ClickRings`, `HighlightOverlay`, and `SpotlightOverlay` |
| **Sound Effects** | Procedural royalty-free click & mechanical keystroke WAVs (`public/sfx/`) auto-synced to timeline frames via `<SoundEffects />` |
| **Camera** | Named-target framing for `16:9` & `9:16`, log-scale zoom, 3D perspective (`tiltX` / `tiltY`), and subtle organic `drift` |
| **Typing Engine** | Deterministic seeded human cadence (`wpm` / `cps`), word-by-word `evaluateStreamedText()` for AI/terminal replies, frame-driven caret blink |

---

## License

MIT. Open fonts (`Inter`, `JetBrains Mono`) are loaded via `@remotion/google-fonts`.  
Not affiliated with Microsoft Corporation. All bundled icons and wallpapers are original stand-ins.
