import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Desktop } from '../components/Desktop';
import { ClickRings } from '../components/Overlays';
import { Pointer } from '../components/Pointer';
import { Taskbar } from '../components/Taskbar';
import { Window, type WindowControlId } from '../components/Window';
import { BrowserApp } from '../components/apps/BrowserApp';
import { camera, click, moveTo, wait } from '../engine/actions';
import { evaluateCamera } from '../engine/camera';
import { computeLayoutTargets, getRectCenter } from '../engine/layout';
import { evaluatePointer } from '../engine/pointer';
import { compileTimeline } from '../engine/timeline';
import { evaluateWindowAnimation } from '../engine/windowAnim';
import type {
  SceneDefinition,
  WallpaperPreset,
  WindowLayoutSpec,
} from '../engine/types';
import { theme } from '../theme';

const ANIM_WINDOW: WindowLayoutSpec = {
  id: 'browser',
  title: 'WinScene — Open / Minimize / Restore / Close',
  appIcon: 'browser',
  rect: { x: 290, y: 110, width: 1340, height: 810 },
  focused: true,
  state: 'open',
};

const WINDOW_ANIM_SCENE: SceneDefinition = {
  id: 'window-animations-demo',
  seed: 9001,
  desktop: theme.desktop,
  wallpaper: 'emerald',
  initialPointer: { x: 1120, y: 540 },
  timeline: [
    camera({ target: 'desktop', tiltX: 1.2, tiltY: -1.0, duration: 0 }),
    wait(0.3),

    // Open from taskbar
    moveTo('taskbar.app.browser', { duration: 0.55, cursor: 'pointer' }),
    click('taskbar.app.browser', { hesitate: 0.12, cursor: 'pointer' }),
    wait(0.75),

    // Minimize down into taskbar
    moveTo('browser.minimize', { duration: 0.65, cursor: 'arrow' }),
    click('browser.minimize', { hesitate: 0.14 }),
    wait(0.65),

    // Restore from taskbar
    moveTo('taskbar.app.browser', { duration: 0.6, cursor: 'pointer' }),
    click('taskbar.app.browser', { hesitate: 0.12, cursor: 'pointer' }),
    wait(0.75),

    // Close window
    moveTo('browser.close', { duration: 0.6, cursor: 'arrow' }),
    click('browser.close', { hesitate: 0.14 }),
    wait(0.7),
  ],
};

/**
 * Dedicated showcase of frame-driven window lifecycle animations:
 * Open from taskbar -> Minimize into taskbar -> Restore -> Close.
 */
export const WindowAnimDemo: React.FC<{ wallpaper?: WallpaperPreset }> = ({
  wallpaper = 'emerald',
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };

  const targets = useMemo(
    () => computeLayoutTargets(theme.desktop, [ANIM_WINDOW]),
    [],
  );
  const compiled = useMemo(
    () => compileTimeline(WINDOW_ANIM_SCENE, fps),
    [fps],
  );

  const taskbarClicks = compiled.clicks.filter(
    (c) => c.target === 'taskbar.app.browser',
  );
  const openAt = taskbarClicks[0]?.frame;
  const restoreAt = taskbarClicks[1]?.frame;
  const minimizeAt = compiled.clicks.find(
    (c) => c.target === 'browser.minimize',
  )?.frame;
  const closeAt = compiled.clicks.find(
    (c) => c.target === 'browser.close',
  )?.frame;

  const origin = getRectCenter(targets['taskbar.app.browser']);
  const winAnim = evaluateWindowAnimation(frame, fps, ANIM_WINDOW.rect, {
    openAt,
    minimizeAt,
    restoreAt,
    closeAt,
    origin,
  });

  const isRunning =
    openAt !== undefined &&
    frame >= openAt &&
    (closeAt === undefined || frame < closeAt);

  const isFocused =
    isRunning &&
    !(
      minimizeAt !== undefined &&
      frame >= minimizeAt &&
      (restoreAt === undefined || frame < restoreAt)
    );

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
    WINDOW_ANIM_SCENE.initialPointer,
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

  return (
    <Desktop camera={cam} wallpaper={wallpaper}>
      {winAnim.visible && (
        <Window
          id={ANIM_WINDOW.id}
          title={ANIM_WINDOW.title}
          appIcon={ANIM_WINDOW.appIcon}
          rect={ANIM_WINDOW.rect}
          focused={isFocused}
          hoveredControl={hoveredControl}
          pressedControl={pressedControl}
          opacity={winAnim.opacity}
          scale={winAnim.scale}
          offsetX={winAnim.offsetX}
          offsetY={winAnim.offsetY}
        >
          <BrowserApp
            urlText="https://winscene.dev"
            addressBarFocused={false}
            caretVisible={false}
            loadProgress={1}
            frame={frame}
            fps={fps}
          />
        </Window>
      )}

      <Taskbar
        runningApps={isRunning ? ['browser'] : []}
        focusedApp={isFocused ? 'browser' : null}
        hoveredTarget={pointer.hoveredTarget}
        pressedTarget={pointer.pressedTarget}
      />
      <ClickRings ripples={pointer.activeRipples} />
      <Pointer state={pointer} />
    </Desktop>
  );
};
