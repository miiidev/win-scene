# WinScene Parts & API Reference

Logical desktop coordinates are `1920 × 1080` regardless of output resolution (`1080p`, `4K`, `16:9`, or `9:16`). The camera scales pure vector/DOM UI cleanly to the output viewport.

---

## Timeline Actions (`src/engine/actions.ts`)

| Action | Signature | Behavior |
|---|---|---|
| `camera` | `camera({ target, zoom?, padding?, tiltX?, tiltY?, duration?, blocking? })` | Frames any named target in 16:9 & 9:16 with log-scale zoom and 3D perspective tilt. `blocking` defaults to `false` so camera moves overlap smoothly with pointer actions. |
| `moveTo` | `moveTo(target, { duration?, offset?, arc?, curveSide?, cursor? })` | Moves pointer on a seeded curved Bezier arc (`cursor`: `'arrow' \| 'pointer' \| 'text'`). |
| `click` | `click(target?, { hesitate?, cursor?, offset? })` | Arrives early, hesitates (`0.14s` default), presses with click compression, emits `ClickRings` & SFX, and records a `ClickEvent`. |
| `type` | `type(target, text, { wpm?, cps?, pressEnter? })` | Seeded human-rhythm typing (jitter, word beats, punctuation pauses, bursts) + optional Enter submit. |
| `scroll` | `scroll(target, toY, { duration? })` | Smoothly scrolls a named viewport (`'browser.viewport'`) to `toY` pixels. |
| `wait` | `wait(seconds)` | Holds current state for `seconds`. |

---

## Built-in Named Targets (`src/engine/layout.ts`)

### Desktop & Taskbar
- `'desktop'` — full `1920×1080` virtual screen
- `'taskbar'`, `'taskbar.start'`, `'taskbar.search'`, `'taskbar.tray'`
- `'taskbar.app.browser'`, `'taskbar.app.files'`, `'taskbar.app.notes'`, `'taskbar.app.terminal'`, `'taskbar.app.spark'`

### Start Menu
- `'start.menu'`, `'start.search'`
- `'start.app.<id>'` where `<id>` is one of: `browser`, `files`, `notes`, `terminal`, `code`, `settings`, `mail`, `calendar`, `photos`, `spark`, `music`, `docs`

### Any Window (`id`)
- `'<id>.window'`, `'<id>.titleBar'`, `'<id>.content'`
- `'<id>.minimize'`, `'<id>.maximize'`, `'<id>.close'`

### Browser Window (`id: 'browser'`)
- `'browser.addressBar'`, `'browser.addressBar.text'` (left 440px — ideal for 2× 4K typing zooms!)
- `'browser.reload'`, `'browser.viewport'`

---

## Core Components (`src/components/`)

| Component | File | Key Props |
|---|---|---|
| `Desktop` | `Desktop.tsx` | `camera`, `colorMode` (`'light' \| 'dark'`), `wallpaper` (`'cobalt' \| 'midnight' \| 'emerald' \| 'sunset' \| 'graphite'`), `customWallpaper`, `drift` |
| `Taskbar` | `Taskbar.tsx` | `runningApps`, `focusedApp`, `startMenuOpen`, `hoveredTarget`, `pressedTarget`, `colorMode`, `timeLabel`, `dateLabel` |
| `StartMenu` | `StartMenu.tsx` | `openProgress` (`0..1`), `hoveredTarget`, `pressedTarget`, `colorMode`, `searchQuery`, `searchFocused`, `caretVisible` |
| `Window` | `Window.tsx` | `id`, `title`, `appIcon`, `rect`, `focused`, `state`, `colorMode`, `titleBarContent`, `seamlessTitleBar`, `showSnapLayouts`, `hoveredControl`, `pressedControl`, `opacity`, `scale`, `offsetX`, `offsetY` |
| `Pointer` | `Pointer.tsx` | `state` (from `evaluatePointer`), `scale`, `visible` |
| `ClickRings` / `HighlightOverlay` / `SpotlightOverlay` | `Overlays.tsx` | Frame-driven vector click ripples, callout highlights, and screen spotlights |
| `SoundEffects` | `SoundEffects.tsx` | `compiled`, `enabled`, `volume` — automatic frame-synced mouse click & keystroke audio |

---

## Built-in Apps (`src/components/apps/`)

| App | Exports | Key Props |
|---|---|---|
| **Browser** | `BrowserApp`, `BrowserTabStrip` | `urlText`, `addressBarFocused`, `caretVisible`, `loadProgress` (`0..1`), `capturedPage` (`{ src, scrollY }`), `frame`, `fps`, `colorMode` |
| **Windows Terminal** | `TerminalApp`, `TerminalTabStrip` | `promptDir`, `commandText`, `caretVisible`, `outputLines`, `streamingText`, `spinner`, `frame`, `fps`, `colorMode` |
| **File Explorer** | `ExplorerApp`, `ExplorerTabStrip` | `path`, `items`, `selectedId`, `hoveredId`, `colorMode` |

---

## Engine Evaluators (`src/engine/`)

- `compileTimeline(scene, fps)` → `CompiledTimeline`
- `computeLayoutTargets(desktop, windows)` → `TargetRegistry`
- `evaluateCamera(frame, compiled.cameraKeys, viewport, desktop, targets)` → `CameraTransform`
- `evaluatePointer(frame, fps, seed, compiled.pointerKeys, targets, initialPointer)` → `PointerState`
- `evaluateTargetInput(compiled, target, frame)` → `{ value, isFocused, isTyping, caretVisible, submitted, enterFrame }`
- `evaluateScroll(compiled, target, frame)` → `number` (`scrollY` in px)
- `evaluateStreamedText(text, frame, startFrame, wps, fps)` → `{ shown, done }`
- `evaluateWindowAnimation(frame, fps, rect, { openAt, minimizeAt, restoreAt, closeAt, origin })` → `{ visible, opacity, scale, offsetX, offsetY }`

---

## Commands

```bash
npm run studio              # Interactive Remotion Studio preview
npm run typecheck           # TypeScript strict check
npm run sync-win11          # Sync local Windows 11 Segoe UI Variable + Bloom wallpapers (gitignored)
npm run capture -- <url> [name]  # Capture a tall real website screenshot to public/custom/pages/
npm run render:16x9         # Render 1080p 16:9 MP4
npm run render:16x9:4k      # Render 4K 16:9 MP4
npm run render:9x16         # Render 1080x1920 9:16 MP4
npm run render:9x16:4k      # Render 4K 9:16 MP4
```
