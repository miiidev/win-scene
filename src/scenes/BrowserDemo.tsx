import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Desktop } from '../components/Desktop';
import { ClickRings } from '../components/Overlays';
import { Pointer } from '../components/Pointer';
import { SoundEffects } from '../components/SoundEffects';
import { StartMenu } from '../components/StartMenu';
import { Taskbar } from '../components/Taskbar';
import { Window, type WindowControlId } from '../components/Window';
import { BrowserApp, BrowserTabStrip } from '../components/apps/BrowserApp';
import { camera, click, moveTo, type, wait } from '../engine/actions';
import { evaluateCamera } from '../engine/camera';
import { computeLayoutTargets, getRectCenter } from '../engine/layout';
import { evaluatePointer } from '../engine/pointer';
import { clamp } from '../engine/prng';
import { compileTimeline } from '../engine/timeline';
import { evaluateTargetInput } from '../engine/typing';
import { evaluateWindowAnimation } from '../engine/windowAnim';
import type {
  SceneDefinition,
  WallpaperPreset,
  WindowLayoutSpec,
} from '../engine/types';
import { theme, type ColorMode } from '../theme';

export interface BrowserDemoProps {
  colorMode?: ColorMode;
  wallpaper?: WallpaperPreset;
  customWallpaper?: string;
  /** Enable frame-synced click & keystroke SFX (default true) */
  sound?: boolean;
}

const BROWSER_WINDOW: WindowLayoutSpec = {
  id: 'browser',
  title: 'WinScene Browser',
  appIcon: 'browser',
  rect: {
    x: 240,
    y: 78,
    width: 1440,
    height: 876,
  },
  focused: true,
  state: 'open',
};

/**
 * Milestone 1 Demo (~12.5 seconds):
 * Pointer opens Start -> launches Browser -> types https://winscene.dev -> page loads.
 * Works seamlessly in both 16:9 (1080p / 4K) and 9:16 (1080x1920 / 4K).
 */
export const BROWSER_DEMO_SCENE: SceneDefinition = {
  id: 'browser-launch-demo',
  seed: 1337,
  desktop: theme.desktop,
  wallpaper: 'cobalt',
  initialPointer: { x: 1180, y: 580 },
  timeline: [
    // 1. Wide establishing view of clean Windows 11 desktop
    camera({ target: 'desktop', tiltX: 1.5, tiltY: -1.4, duration: 0 }),
    wait(0.45),

    // 2. Glide camera down to Start button & click Start
    camera({ target: 'taskbar.start', zoom: 1.85, tiltX: 2.2, tiltY: -1.2, duration: 0.7 }),
    moveTo('taskbar.start', { duration: 0.65, cursor: 'pointer' }),
    click('taskbar.start', { hesitate: 0.14, cursor: 'pointer' }),
    wait(0.32),

    // 3. Frame floating Start menu & launch Browser
    camera({ target: 'start.menu', padding: 75, tiltX: 1.6, tiltY: 1.4, duration: 0.68 }),
    moveTo('start.app.browser', { duration: 0.58, cursor: 'pointer' }),
    click('start.app.browser', { hesitate: 0.14, cursor: 'pointer' }),
    wait(0.55),

    // 4. Push into Browser address bar & type URL with seeded human rhythm
    camera({ target: 'browser.addressBar.text', zoom: 2.0, tiltX: 1.4, tiltY: -1.6, duration: 0.72 }),
    moveTo('browser.addressBar', {
      duration: 0.55,
      cursor: 'text',
      offset: { x: -420, y: 0 },
    }),
    click('browser.addressBar', {
      hesitate: 0.12,
      cursor: 'text',
      offset: { x: -420, y: 0 },
    }),
    type('browser.addressBar', 'https://winscene.dev', {
      wpm: 72,
      pressEnter: true,
    }),

    // 5. Pull back smoothly as the progress bar sweeps and the page loads
    wait(0.3),
    camera({ target: 'browser.window', padding: 64, tiltX: 1.6, tiltY: 1.2, duration: 0.95 }),
    wait(2.8),
  ],
};

export const BrowserDemo: React.FC<BrowserDemoProps> = ({
  colorMode = 'light',
  wallpaper,
  customWallpaper,
  sound = true,
}) => {
  const effectiveWallpaper: WallpaperPreset =
    wallpaper ?? (colorMode === 'dark' ? 'midnight' : 'cobalt');
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };

  const targets = useMemo(
    () => computeLayoutTargets(theme.desktop, [BROWSER_WINDOW]),
    [],
  );
  const compiled = useMemo(
    () => compileTimeline(BROWSER_DEMO_SCENE, fps),
    [fps],
  );

  // Derive UI lifecycle frames directly from the compiled named clicks
  const startClickFrame =
    compiled.clicks.find((c) => c.target === 'taskbar.start')?.frame ?? Infinity;
  const launchBrowserFrame =
    compiled.clicks.find((c) => c.target === 'start.app.browser')?.frame ??
    Infinity;

  // Frame-driven Start menu open/close progress
  const menuAnimDur = Math.max(8, Math.round(fps * 0.28));
  const menuCloseDur = Math.max(6, Math.round(fps * 0.18));
  let startMenuProgress = 0;
  if (frame >= startClickFrame && frame < launchBrowserFrame) {
    startMenuProgress = clamp((frame - startClickFrame) / menuAnimDur);
  } else if (frame >= launchBrowserFrame) {
    startMenuProgress = clamp(
      1 - (frame - launchBrowserFrame) / menuCloseDur,
    );
  }
  const startMenuOpen = startMenuProgress > 0.05;

  // Frame-driven Browser window open animation from its taskbar icon
  const browserOrigin = getRectCenter(targets['taskbar.app.browser']);
  const winAnim = evaluateWindowAnimation(frame, fps, BROWSER_WINDOW.rect, {
    openAt: launchBrowserFrame + Math.round(fps * 0.06),
    origin: browserOrigin,
  });

  const browserRunning = frame >= launchBrowserFrame;

  // Address bar typing + page load progress
  const addrInput = evaluateTargetInput(compiled, 'browser.addressBar', frame);
  const loadDur = Math.max(12, Math.round(fps * 0.95));
  const loadProgress =
    addrInput.enterFrame !== null && frame >= addrInput.enterFrame
      ? clamp((frame - addrInput.enterFrame) / loadDur)
      : 0;

  const cam = evaluateCamera(
    frame,
    compiled.cameraKeys,
    viewport,
    theme.desktop,
    targets,
  );

  const pointer = evaluatePointer(
    frame,
    fps,
    compiled.seed,
    compiled.pointerKeys,
    targets,
    BROWSER_DEMO_SCENE.initialPointer,
  );

  const hoveredControl: WindowControlId | null =
    pointer.hoveredTarget === 'browser.minimize'
      ? 'minimize'
      : pointer.hoveredTarget === 'browser.maximize'
        ? 'maximize'
        : pointer.hoveredTarget === 'browser.close'
          ? 'close'
          : null;

  const pressedControl: WindowControlId | null =
    pointer.pressedTarget === 'browser.minimize'
      ? 'minimize'
      : pointer.pressedTarget === 'browser.maximize'
        ? 'maximize'
        : pointer.pressedTarget === 'browser.close'
          ? 'close'
          : null;

  const tabTitle =
    loadProgress >= 0.85
      ? 'WinScene — 4K Desktop Demos'
      : loadProgress > 0
        ? 'Loading winscene.dev…'
        : 'New Tab';

  return (
    <Desktop
      camera={cam}
      colorMode={colorMode}
      wallpaper={effectiveWallpaper}
      customWallpaper={customWallpaper}
    >
      {/* Browser window with integrated Windows 11 Fluent tab bar */}
      {winAnim.visible && (
        <Window
          id={BROWSER_WINDOW.id}
          title={tabTitle}
          appIcon={BROWSER_WINDOW.appIcon}
          rect={BROWSER_WINDOW.rect}
          focused={!startMenuOpen}
          state="open"
          colorMode={colorMode}
          seamlessTitleBar
          titleBarContent={
            <BrowserTabStrip
              title={tabTitle}
              isLoading={loadProgress > 0 && loadProgress < 1}
              isLoaded={loadProgress >= 0.72}
              frame={frame}
              fps={fps}
              colorMode={colorMode}
            />
          }
          hoveredControl={hoveredControl}
          pressedControl={pressedControl}
          opacity={winAnim.opacity}
          scale={winAnim.scale}
          offsetX={winAnim.offsetX}
          offsetY={winAnim.offsetY}
        >
          <BrowserApp
            urlText={addrInput.value}
            addressBarFocused={addrInput.isFocused}
            caretVisible={addrInput.caretVisible}
            loadProgress={loadProgress}
            frame={frame}
            fps={fps}
            colorMode={colorMode}
            hoveredTarget={pointer.hoveredTarget}
          />
        </Window>
      )}

      {/* Floating Start Menu */}
      <StartMenu
        openProgress={startMenuProgress}
        hoveredTarget={startMenuOpen ? pointer.hoveredTarget : null}
        pressedTarget={startMenuOpen ? pointer.pressedTarget : null}
        colorMode={colorMode}
      />

      {/* Windows 11 Taskbar & System Tray */}
      <Taskbar
        runningApps={browserRunning ? ['browser'] : []}
        focusedApp={browserRunning && !startMenuOpen ? 'browser' : null}
        startMenuOpen={startMenuOpen}
        hoveredTarget={pointer.hoveredTarget}
        pressedTarget={pointer.pressedTarget}
        colorMode={colorMode}
      />

      <ClickRings ripples={pointer.activeRipples} />
      <Pointer state={pointer} />
      <SoundEffects compiled={compiled} enabled={sound} />
    </Desktop>
  );
};
