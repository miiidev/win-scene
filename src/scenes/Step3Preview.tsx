import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Desktop } from '../components/Desktop';
import { ClickRings } from '../components/Overlays';
import { Pointer } from '../components/Pointer';
import { TextCaret } from '../components/TextCaret';
import { Window } from '../components/Window';
import { camera, click, moveTo, type, wait } from '../engine/actions';
import { evaluateCamera } from '../engine/camera';
import { computeLayoutTargets } from '../engine/layout';
import { evaluatePointer } from '../engine/pointer';
import { compileTimeline } from '../engine/timeline';
import {
  evaluateStreamedText,
  evaluateTargetInput,
  scheduleTyping,
} from '../engine/typing';
import type {
  SceneDefinition,
  TargetRegistry,
  WallpaperPreset,
  WindowLayoutSpec,
} from '../engine/types';
import { theme } from '../theme';

export interface Step3PreviewProps {
  wallpaper?: WallpaperPreset;
  customWallpaper?: string;
}

const TYPING_WINDOW: WindowLayoutSpec = {
  id: 'typing',
  title: 'WinScene — Seeded Human Typing',
  appIcon: 'notes',
  rect: {
    x: 420,
    y: 190,
    width: 1080,
    height: 660,
  },
  focused: true,
  state: 'open',
};

const DEMO_URL = 'https://winscene.dev/launch-demo';
const STREAM_REPLY =
  'Connected to winscene.dev — every keystroke interval is deterministically seeded, so every 4K render is frame-for-frame identical.';

const STEP3_SCENE: SceneDefinition = {
  id: 'step3-typing-demo',
  seed: 4242,
  desktop: theme.desktop,
  wallpaper: 'midnight',
  initialPointer: { x: 1320, y: 740 },
  timeline: [
    camera({ target: 'typing.window', padding: 90, tiltX: 2, tiltY: -1.5, duration: 0 }),
    wait(0.35),

    // Curve to input field with I-beam cursor, hesitate, and click
    moveTo('demo.input.url', { duration: 0.65, cursor: 'text', offset: { x: -180, y: 0 } }),
    click('demo.input.url', { hesitate: 0.14, cursor: 'text', offset: { x: -180, y: 0 } }),

    // Smoothly push camera into the input bar as human typing begins
    camera({ target: 'demo.input.url', zoom: 1.7, tiltX: 1.8, tiltY: 1.6, duration: 0.8 }),
    type('demo.input.url', DEMO_URL, { wpm: 72, pressEnter: true }),

    // Pull back to frame the full window as the response streams in
    wait(0.2),
    camera({ target: 'typing.window', padding: 85, tiltX: 1.5, tiltY: -1.2, duration: 0.75 }),
    wait(2.0),
  ],
};

function buildStep3Targets(): TargetRegistry {
  const base = computeLayoutTargets(theme.desktop, [TYPING_WINDOW]);
  const content = base['typing.content'];
  return {
    ...base,
    'demo.input.url': {
      x: content.x + 52,
      y: content.y + 196,
      width: content.width - 104,
      height: 54,
    },
  };
}

export const Step3Preview: React.FC<Step3PreviewProps> = ({
  wallpaper = 'midnight',
  customWallpaper,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };

  const targets = useMemo(() => buildStep3Targets(), []);
  const compiled = useMemo(() => compileTimeline(STEP3_SCENE, fps), [fps]);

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
    STEP3_SCENE.initialPointer,
  );

  const inputState = evaluateTargetInput(compiled, 'demo.input.url', frame);

  // Compute seeded per-character intervals for the cadence visualizer
  const intervals = useMemo(() => {
    const seg = compiled.typingSegments[0];
    if (!seg) return [];
    const offsets = scheduleTyping(
      seg.text,
      { cps: seg.cps, seed: seg.seed },
      fps,
    );
    return offsets.map((o, i) => (i === 0 ? 4 : o - offsets[i - 1]));
  }, [compiled, fps]);

  const reply =
    inputState.enterFrame !== null
      ? evaluateStreamedText(
          STREAM_REPLY,
          frame,
          inputState.enterFrame + Math.round(fps * 0.12),
          22,
          fps,
        )
      : { shown: '', done: false };

  return (
    <Desktop
      camera={cam}
      wallpaper={wallpaper}
      customWallpaper={customWallpaper}
    >
      <Window
        id={TYPING_WINDOW.id}
        title={TYPING_WINDOW.title}
        appIcon={TYPING_WINDOW.appIcon}
        rect={TYPING_WINDOW.rect}
        focused={TYPING_WINDOW.focused}
        state={TYPING_WINDOW.state}
      >
        <div
          style={{
            height: '100%',
            padding: '44px 52px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F6F8FC 100%)',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 12px',
                borderRadius: theme.radii.pill,
                backgroundColor: theme.colors.accentSoft,
                color: theme.colors.accent,
                fontSize: theme.fontSizes.sm,
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              Step 3 · Seeded Human-Rhythm Typing (seed: {STEP3_SCENE.seed})
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 30,
                fontWeight: 700,
                color: theme.colors.textPrimary,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
              }}
            >
              Natural typing cadence, 100% deterministic.
            </h1>

            {/* Named URL input field matching demo.input.url */}
            <div
              style={{
                marginTop: 32,
                height: 54,
                borderRadius: theme.radii.md,
                backgroundColor: '#FFFFFF',
                border: inputState.isFocused
                  ? `2px solid ${theme.colors.accent}`
                  : `1px solid ${theme.colors.windowBorder}`,
                boxShadow: inputState.isFocused
                  ? '0 0 0 4px rgba(0, 103, 192, 0.14)'
                  : '0 2px 6px rgba(15, 23, 42, 0.04)',
                padding: '0 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: 17,
                  color: inputState.value
                    ? theme.colors.textPrimary
                    : theme.colors.textMuted,
                  display: 'flex',
                  alignItems: 'center',
                  whiteSpace: 'pre',
                }}
              >
                {inputState.value || (inputState.isFocused ? '' : 'Click to type a URL...')}
                <TextCaret visible={inputState.caretVisible} height={21} />
              </div>

              <div
                style={{
                  padding: '4px 10px',
                  borderRadius: theme.radii.xs,
                  backgroundColor: inputState.submitted
                    ? '#DCFCE7'
                    : '#F1F5F9',
                  color: inputState.submitted
                    ? '#166534'
                    : theme.colors.textSecondary,
                  fontSize: theme.fontSizes.xs,
                  fontWeight: 600,
                  fontFamily: theme.fonts.mono,
                }}
              >
                {inputState.submitted
                  ? 'ENTER ↵'
                  : inputState.isTyping
                    ? 'TYPING'
                    : inputState.isFocused
                      ? 'FOCUSED'
                      : 'IDLE'}
              </div>
            </div>

            {/* Streamed response area after Enter */}
            <div
              style={{
                marginTop: 22,
                minHeight: 82,
                padding: '16px 20px',
                borderRadius: theme.radii.md,
                backgroundColor: reply.shown ? '#F0F7FF' : '#F8FAFC',
                border: `1px solid ${
                  reply.shown ? 'rgba(0, 103, 192, 0.22)' : theme.colors.divider
                }`,
                fontSize: theme.fontSizes.base,
                lineHeight: 1.55,
                color: reply.shown
                  ? theme.colors.textPrimary
                  : theme.colors.textMuted,
              }}
            >
              {reply.shown || 'Pressing Enter triggers word-by-word streamed output...'}
            </div>
          </div>

          {/* Seeded keystroke cadence visualizer */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: theme.radii.md,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${theme.colors.divider}`,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontSize: theme.fontSizes.xs,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: theme.colors.textMuted,
                }}
              >
                Per-Keystroke Cadence (bursts · word beats · punctuation pauses)
              </span>
              <span
                style={{
                  fontSize: theme.fontSizes.xs,
                  fontFamily: theme.fonts.mono,
                  color: theme.colors.textSecondary,
                }}
              >
                {inputState.value.length} / {DEMO_URL.length} chars · 72 WPM
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 5,
                height: 44,
              }}
            >
              {intervals.map((dt, idx) => {
                const typedAlready = idx < inputState.value.length;
                const isLatest = idx === inputState.value.length - 1;
                const h = Math.max(8, Math.min(44, dt * 3.2));
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: h,
                      borderRadius: 3,
                      backgroundColor: isLatest
                        ? '#38BDF8'
                        : typedAlready
                          ? theme.colors.accent
                          : '#E2E8F0',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Window>

      <ClickRings ripples={pointer.activeRipples} />
      <Pointer state={pointer} />
    </Desktop>
  );
};
