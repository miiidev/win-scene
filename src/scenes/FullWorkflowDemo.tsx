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
import {
  ExplorerApp,
  ExplorerTabStrip,
  type ExplorerItem,
} from '../components/apps/ExplorerApp';
import {
  TerminalApp,
  TerminalTabStrip,
  type TerminalOutputLine,
} from '../components/apps/TerminalApp';
import { camera, click, moveTo, type, wait } from '../engine/actions';
import { evaluateCamera } from '../engine/camera';
import { computeLayoutTargets, getRectCenter } from '../engine/layout';
import { evaluatePointer } from '../engine/pointer';
import { clamp } from '../engine/prng';
import { compileTimeline } from '../engine/timeline';
import { evaluateStreamedText, evaluateTargetInput } from '../engine/typing';
import { evaluateWindowAnimation } from '../engine/windowAnim';
import type {
  SceneDefinition,
  WallpaperPreset,
  WindowLayoutSpec,
} from '../engine/types';
import { theme, type ColorMode } from '../theme';

export interface FullWorkflowDemoProps {
  colorMode?: ColorMode;
  wallpaper?: WallpaperPreset;
  sound?: boolean;
}

const EXPLORER_WINDOW: WindowLayoutSpec = {
  id: 'files',
  title: 'win-scene',
  appIcon: 'files',
  rect: { x: 110, y: 120, width: 920, height: 640 },
  focused: false,
  state: 'open',
};

const TERMINAL_WINDOW: WindowLayoutSpec = {
  id: 'terminal',
  title: 'PowerShell',
  appIcon: 'spark',
  rect: { x: 470, y: 150, width: 1020, height: 670 },
  focused: true,
  state: 'open',
};

const BROWSER_WINDOW: WindowLayoutSpec = {
  id: 'browser',
  title: 'WinScene Browser',
  appIcon: 'browser',
  rect: { x: 260, y: 74, width: 1400, height: 874 },
  focused: true,
  state: 'open',
};

const PROJECT_FILES: ExplorerItem[] = [
  { id: 'src', name: 'src', kind: 'folder', modified: '12/27/2026 11:40 PM', size: '' },
  { id: 'scripts', name: 'scripts', kind: 'folder', modified: '12/27/2026 11:38 PM', size: '' },
  { id: 'demo', name: 'BrowserDemo.tsx', kind: 'code', modified: '12/27/2026 11:35 PM', size: '6 KB' },
  { id: 'skill', name: 'SKILL.md', kind: 'doc', modified: '12/27/2026 11:32 PM', size: '4 KB' },
  { id: 'render', name: 'winscene-4k.mp4', kind: 'video', modified: '12/27/2026 11:25 PM', size: '18.4 MB' },
];

const STREAM_SUMMARY =
  'Bundled 4 compositions in 1.2s — ready at http://localhost:3000 (16:9 & 9:16 4K)';

/**
 * Multi-app Windows 11 developer workflow (~16 seconds):
 * Explorer open in background -> Start search "term" -> Launch Windows Terminal ->
 * Run `npm run dev` with spinner + streamed output -> Switch to Browser via Taskbar ->
 * Type localhost:3000 -> Page loads + Snap Layouts preview!
 */
export const FULL_WORKFLOW_SCENE: SceneDefinition = {
  id: 'full-workflow-demo',
  seed: 2027,
  desktop: theme.desktop,
  wallpaper: 'midnight',
  initialPointer: { x: 1260, y: 640 },
  timeline: [
    camera({ target: 'desktop', tiltX: 1.4, tiltY: -1.2, duration: 0 }),
    wait(0.35),

    // 1. Open Start & live-search "term"
    camera({ target: 'taskbar.start', zoom: 1.75, tiltX: 2, tiltY: -1, duration: 0.65 }),
    moveTo('taskbar.start', { duration: 0.55, cursor: 'pointer' }),
    click('taskbar.start', { hesitate: 0.12, cursor: 'pointer' }),
    wait(0.22),

    camera({ target: 'start.menu', padding: 72, tiltX: 1.5, tiltY: 1.2, duration: 0.65 }),
    moveTo('start.search', { duration: 0.45, cursor: 'text', offset: { x: -120, y: 0 } }),
    click('start.search', { hesitate: 0.1, cursor: 'text', offset: { x: -120, y: 0 } }),
    type('start.search', 'term', { wpm: 75 }),
    wait(0.25),

    // Click Terminal from taskbar (or filtered match)
    moveTo('taskbar.app.terminal', { duration: 0.52, cursor: 'pointer' }),
    click('taskbar.app.terminal', { hesitate: 0.12, cursor: 'pointer' }),
    wait(0.45),

    // 2. Type command in Windows Terminal
    camera({ target: 'terminal.window', padding: 78, tiltX: 1.6, tiltY: -1.4, duration: 0.7 }),
    type('terminal.content', 'npm run dev', { wpm: 74, pressEnter: true }),
    wait(1.85),

    // 3. Switch to Browser from Taskbar & load app
    moveTo('taskbar.app.browser', { duration: 0.58, cursor: 'pointer' }),
    click('taskbar.app.browser', { hesitate: 0.12, cursor: 'pointer' }),
    wait(0.45),

    camera({ target: 'browser.addressBar.text', zoom: 1.9, tiltX: 1.4, tiltY: -1.5, duration: 0.7 }),
    moveTo('browser.addressBar', { duration: 0.5, cursor: 'text', offset: { x: -410, y: 0 } }),
    click('browser.addressBar', { hesitate: 0.1, cursor: 'text', offset: { x: -410, y: 0 } }),
    type('browser.addressBar', 'http://localhost:3000', { wpm: 78, pressEnter: true }),

    wait(0.35),
    camera({ target: 'browser.window', padding: 62, tiltX: 1.5, tiltY: 1.2, duration: 0.85 }),
    wait(2.2),
  ],
};

export const FullWorkflowDemo: React.FC<FullWorkflowDemoProps> = ({
  colorMode = 'dark',
  wallpaper,
  sound = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };
  const effectiveWallpaper: WallpaperPreset =
    wallpaper ?? (colorMode === 'dark' ? 'midnight' : 'cobalt');

  const targets = useMemo(
    () =>
      computeLayoutTargets(theme.desktop, [
        EXPLORER_WINDOW,
        TERMINAL_WINDOW,
        BROWSER_WINDOW,
      ]),
    [],
  );
  const compiled = useMemo(
    () => compileTimeline(FULL_WORKFLOW_SCENE, fps),
    [fps],
  );

  const startClickFrame =
    compiled.clicks.find((c) => c.target === 'taskbar.start')?.frame ?? Infinity;
  const terminalLaunchFrame =
    compiled.clicks.find((c) => c.target === 'taskbar.app.terminal')?.frame ??
    Infinity;
  const browserLaunchFrame =
    compiled.clicks.find((c) => c.target === 'taskbar.app.browser')?.frame ??
    Infinity;

  // Start menu progress + live search state
  const menuAnimDur = Math.max(8, Math.round(fps * 0.26));
  const menuCloseDur = Math.max(6, Math.round(fps * 0.16));
  let startMenuProgress = 0;
  if (frame >= startClickFrame && frame < terminalLaunchFrame) {
    startMenuProgress = clamp((frame - startClickFrame) / menuAnimDur);
  } else if (frame >= terminalLaunchFrame) {
    startMenuProgress = clamp(1 - (frame - terminalLaunchFrame) / menuCloseDur);
  }
  const startMenuOpen = startMenuProgress > 0.05;
  const startSearch = evaluateTargetInput(compiled, 'start.search', frame);

  // Window lifecycle animations
  const terminalAnim = evaluateWindowAnimation(frame, fps, TERMINAL_WINDOW.rect, {
    openAt: terminalLaunchFrame,
    origin: getRectCenter(targets['taskbar.app.terminal']),
  });
  const browserAnim = evaluateWindowAnimation(frame, fps, BROWSER_WINDOW.rect, {
    openAt: browserLaunchFrame,
    origin: getRectCenter(targets['taskbar.app.browser']),
  });

  // Terminal command & streaming build output
  const termInput = evaluateTargetInput(compiled, 'terminal.content', frame);
  const termDoneAt = termInput.enterFrame ?? Infinity;
  const spinDur = Math.round(fps * 0.85);
  const isSpinning = frame >= termDoneAt && frame < termDoneAt + spinDur;
  const buildDone = frame >= termDoneAt + spinDur;

  const outputLines: TerminalOutputLine[] = [];
  if (frame >= termDoneAt + Math.round(fps * 0.15)) {
    outputLines.push({ text: '> win-scene@0.1.0 dev', tone: 'muted' });
  }
  if (buildDone) {
    outputLines.push({ text: '✓ TypeScript check passed (0 errors)', tone: 'success' });
    outputLines.push({ text: '✓ Fluent 2 vector stage ready', tone: 'accent' });
  }

  const streamed = buildDone
    ? evaluateStreamedText(STREAM_SUMMARY, frame, termDoneAt + spinDur + 6, 26, fps)
    : { shown: '', done: false };

  // Browser URL & page load
  const addrInput = evaluateTargetInput(compiled, 'browser.addressBar', frame);
  const loadDur = Math.max(12, Math.round(fps * 0.85));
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
    FULL_WORKFLOW_SCENE.initialPointer,
  );

  const runningApps: string[] = ['files'];
  if (frame >= terminalLaunchFrame) runningApps.push('terminal');
  if (frame >= browserLaunchFrame) runningApps.push('browser');

  const focusedApp = startMenuOpen
    ? null
    : frame >= browserLaunchFrame
      ? 'browser'
      : frame >= terminalLaunchFrame
        ? 'terminal'
        : 'files';

  const getHoveredCtrl = (winId: string): WindowControlId | null =>
    pointer.hoveredTarget === `${winId}.minimize`
      ? 'minimize'
      : pointer.hoveredTarget === `${winId}.maximize`
        ? 'maximize'
        : pointer.hoveredTarget === `${winId}.close`
          ? 'close'
          : null;

  return (
    <Desktop
      camera={cam}
      colorMode={colorMode}
      wallpaper={effectiveWallpaper}
    >
      {/* Background File Explorer */}
      <Window
        id={EXPLORER_WINDOW.id}
        title={EXPLORER_WINDOW.title}
        appIcon="files"
        rect={EXPLORER_WINDOW.rect}
        focused={focusedApp === 'files'}
        colorMode={colorMode}
        seamlessTitleBar
        titleBarContent={
          <ExplorerTabStrip title="win-scene" colorMode={colorMode} />
        }
        hoveredControl={getHoveredCtrl('files')}
      >
        <ExplorerApp
          path={['This PC', 'Projects', 'win-scene']}
          items={PROJECT_FILES}
          selectedId="demo"
          colorMode={colorMode}
        />
      </Window>

      {/* Windows Terminal */}
      {terminalAnim.visible && (
        <Window
          id={TERMINAL_WINDOW.id}
          title="PowerShell"
          appIcon="spark"
          rect={TERMINAL_WINDOW.rect}
          focused={focusedApp === 'terminal'}
          colorMode={colorMode}
          seamlessTitleBar
          titleBarContent={
            <TerminalTabStrip title="PowerShell" colorMode={colorMode} />
          }
          hoveredControl={getHoveredCtrl('terminal')}
          opacity={terminalAnim.opacity}
          scale={terminalAnim.scale}
          offsetX={terminalAnim.offsetX}
          offsetY={terminalAnim.offsetY}
        >
          <TerminalApp
            promptDir="D:\projects\win-scene"
            commandText={termInput.value}
            caretVisible={focusedApp === 'terminal' && !termInput.submitted && termInput.caretVisible}
            outputLines={outputLines}
            streamingText={streamed.shown}
            spinner={{ label: 'Starting Remotion Studio & bundling scenes…', active: isSpinning }}
            frame={frame}
            fps={fps}
            colorMode={colorMode}
          />
        </Window>
      )}

      {/* Browser Window (comes to front when launched from Taskbar) */}
      {browserAnim.visible && (
        <Window
          id={BROWSER_WINDOW.id}
          title="WinScene"
          appIcon="browser"
          rect={BROWSER_WINDOW.rect}
          focused={focusedApp === 'browser'}
          colorMode={colorMode}
          seamlessTitleBar
          titleBarContent={
            <BrowserTabStrip
              title={loadProgress >= 0.85 ? 'WinScene — localhost:3000' : 'New Tab'}
              isLoading={loadProgress > 0 && loadProgress < 1}
              isLoaded={loadProgress >= 0.72}
              frame={frame}
              fps={fps}
              colorMode={colorMode}
            />
          }
          hoveredControl={getHoveredCtrl('browser')}
          opacity={browserAnim.opacity}
          scale={browserAnim.scale}
          offsetX={browserAnim.offsetX}
          offsetY={browserAnim.offsetY}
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

      <StartMenu
        openProgress={startMenuProgress}
        hoveredTarget={startMenuOpen ? pointer.hoveredTarget : null}
        pressedTarget={startMenuOpen ? pointer.pressedTarget : null}
        colorMode={colorMode}
        searchQuery={startSearch.value}
        searchFocused={startSearch.isFocused}
        caretVisible={startSearch.caretVisible}
      />

      <Taskbar
        runningApps={runningApps}
        focusedApp={focusedApp}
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
