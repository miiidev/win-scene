---
name: win-scene
description: Build and render scripted 4K Windows 11 desktop product demo videos in Remotion + TypeScript (16:9 and 9:16) without screen recording. Use when the user asks to create a Windows 11 app demo, show a website or CLI workflow on Windows, or generate a 16:9 / 9:16 software video with WinScene.
---

# WinScene — Windows 11 Desktop Video Kit

WinScene rebuilds a pixel-faithful **Windows 11 Fluent 2** desktop in Remotion + TypeScript. Every window, taskbar icon, Start menu tile, cursor path, and keystroke is drawn in pure vector/DOM and driven strictly by `useCurrentFrame()` (zero CSS transitions or timers).

## When to Use This Skill
- User asks to create a Windows 11 product demo, app walkthrough, or feature launch video.
- User wants to show a real website (`localhost:3000` or live URL), terminal/CLI build, or file workflow in crisp 4K (`16:9` and/or `9:16`).
- User wants to customize an existing WinScene composition or add a new Windows 11 app.

## Quick Workflow for AI Agents

1. **Ensure dependencies are installed** (if `node_modules/` is missing):
   ```bash
   npm install
   ```
   On Windows 11, optionally ask or run `npm run sync-win11` to locally sync the user's own `Segoe UI Variable` font and Bloom wallpapers into the gitignored `public/custom/` folder.

2. **Capture any real website (optional)**:
   If the user wants to show a real website or `localhost` app inside `<BrowserApp />`:
   ```bash
   npm run capture -- https://your-site.com my-site
   ```
   This saves a tall PNG at `public/custom/pages/my-site.png` that `<BrowserApp capturedPage={{ src: 'custom/pages/my-site.png', scrollY }} />` scrolls through smoothly.

3. **Author a new scene in `src/scenes/<SceneName>.tsx`**:
   - Read [references/parts.md](references/parts.md) for every named target, timeline action, app component, and helper.
   - Define a `SceneDefinition` using declarative actions (`camera`, `moveTo`, `click`, `type`, `scroll`, `wait`) targeting elements **by name**—never hard-code pixel coordinates.
   - Compile with `compileTimeline(scene, fps)` and evaluate `evaluateCamera`, `evaluatePointer`, `evaluateTargetInput`, `evaluateScroll`, and `evaluateWindowAnimation` from `useCurrentFrame()`.
   - Add `<SoundEffects compiled={compiled} />` for automatic frame-synced click & keystroke audio.
   - Support both `colorMode: 'light' | 'dark'` and both `16:9` and `9:16` automatically via `evaluateCamera`.

4. **Register the composition in `src/Root.tsx`**:
   Register both `16:9` (`1920×1080` or `3840×2160`) and `9:16` (`1080×1920` or `2160×3840`) compositions at `60` fps.

5. **Verify before finishing**:
   - Run `npm run typecheck` (must pass with 0 errors).
   - Render 2–3 key stills (`npx remotion still src/index.ts <CompositionId> out/check.png --frame=<N>`) and visually inspect them.
   - Only render full MP4s when the user asks, or launch `npm run studio` for interactive scrubbing.

## Strict Rules
- **Never** use CSS `transition`, `animation`, or `setTimeout`/`setInterval`—all motion must derive from `useCurrentFrame()`.
- **Never** hard-code pointer coordinates in timelines—add named targets to `computeLayoutTargets()` in `src/engine/layout.ts` and reference them by name.
- **Never** commit copyrighted Microsoft assets (`public/custom/*` is gitignored).
- Always provide a `seed` on every `SceneDefinition` so typing cadence and cursor arcs are 100% deterministic across renders.
