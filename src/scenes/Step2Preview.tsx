import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Desktop } from '../components/Desktop';
import { ClickRings } from '../components/Overlays';
import { Pointer } from '../components/Pointer';
import { Window, type WindowControlId } from '../components/Window';
import { camera, click, moveTo, wait } from '../engine/actions';
import { evaluateCamera } from '../engine/camera';
import { computeLayoutTargets } from '../engine/layout';
import { evaluatePointer } from '../engine/pointer';
import { compileTimeline } from '../engine/timeline';
import type {
  SceneDefinition,
  TargetRegistry,
  WallpaperPreset,
  WindowLayoutSpec,
} from '../engine/types';
import { theme } from '../theme';

export interface Step2PreviewProps {
  wallpaper?: WallpaperPreset;
  customWallpaper?: string;
}

const DEMO_WINDOW: WindowLayoutSpec = {
  id: 'welcome',
  title: 'WinScene — Pointer & 3D Camera Demo',
  appIcon: 'spark',
  rect: {
    x: 420,
    y: 190,
    width: 1080,
    height: 660,
  },
  focused: true,
  state: 'open',
};

const STEP2_SCENE: SceneDefinition = {
  id: 'step2-pointer-demo',
  seed: 2026,
  desktop: theme.desktop,
  wallpaper: 'cobalt',
  initialPointer: { x: 560, y: 740 },
  timeline: [
    camera({ target: 'welcome.window', padding: 90, tiltX: 2.5, tiltY: -2, duration: 0 }),
    wait(0.35),

    // Curve to first interactive pill button and click with natural hesitation
    moveTo('demo.action.primary', { duration: 0.7, cursor: 'pointer' }),
    click('demo.action.primary', { hesitate: 0.16, cursor: 'pointer' }),
    wait(0.35),

    // Curve to secondary pill button (switches cursor & curves cleanly)
    moveTo('demo.action.secondary', { duration: 0.65, cursor: 'pointer' }),
    click('demo.action.secondary', { hesitate: 0.15, cursor: 'pointer' }),
    wait(0.3),

    // Push camera in on window controls with a slight 3D tilt while pointer curves up
    camera({ target: 'welcome.maximize', zoom: 2.25, tiltX: 1.5, tiltY: 2.5, duration: 0.8 }),
    moveTo('welcome.minimize', { duration: 0.72, cursor: 'arrow' }),
    click('welcome.minimize', { hesitate: 0.16 }),
    wait(0.22),

    moveTo('welcome.maximize', { duration: 0.32, cursor: 'arrow' }),
    click('welcome.maximize', { hesitate: 0.14 }),
    wait(0.22),

    moveTo('welcome.close', { duration: 0.32, cursor: 'arrow' }),
    click('welcome.close', { hesitate: 0.16 }),
    wait(0.7),
  ],
};

function buildStep2Targets(): TargetRegistry {
  const base = computeLayoutTargets(theme.desktop, [DEMO_WINDOW]);
  const content = base['welcome.content'];
  return {
    ...base,
    'demo.action.primary': {
      x: content.x + 52,
      y: content.y + 226,
      width: 224,
      height: 46,
    },
    'demo.action.secondary': {
      x: content.x + 292,
      y: content.y + 226,
      width: 224,
      height: 46,
    },
  };
}

export const Step2Preview: React.FC<Step2PreviewProps> = ({
  wallpaper = 'cobalt',
  customWallpaper,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };

  const targets = useMemo(() => buildStep2Targets(), []);
  const compiled = useMemo(() => compileTimeline(STEP2_SCENE, fps), [fps]);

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
    STEP2_SCENE.initialPointer,
  );

  const clicksSoFar = compiled.clicks.filter((c) => c.frame <= frame);
  const lastClicked =
    clicksSoFar.length > 0 ? clicksSoFar[clicksSoFar.length - 1].target : 'none';

  const hoveredControl: WindowControlId | null =
    pointer.hoveredTarget === 'welcome.minimize'
      ? 'minimize'
      : pointer.hoveredTarget === 'welcome.maximize'
        ? 'maximize'
        : pointer.hoveredTarget === 'welcome.close'
          ? 'close'
          : null;

  const pressedControl: WindowControlId | null =
    pointer.pressedTarget === 'welcome.minimize'
      ? 'minimize'
      : pointer.pressedTarget === 'welcome.maximize'
        ? 'maximize'
        : pointer.pressedTarget === 'welcome.close'
          ? 'close'
          : null;

  const primaryHovered = pointer.hoveredTarget === 'demo.action.primary';
  const primaryPressed = pointer.pressedTarget === 'demo.action.primary';
  const secondaryHovered = pointer.hoveredTarget === 'demo.action.secondary';
  const secondaryPressed = pointer.pressedTarget === 'demo.action.secondary';

  return (
    <Desktop
      camera={cam}
      wallpaper={wallpaper}
      customWallpaper={customWallpaper}
    >
      <Window
        id={DEMO_WINDOW.id}
        title={DEMO_WINDOW.title}
        appIcon={DEMO_WINDOW.appIcon}
        rect={DEMO_WINDOW.rect}
        focused={DEMO_WINDOW.focused}
        state={DEMO_WINDOW.state}
        hoveredControl={hoveredControl}
        pressedControl={pressedControl}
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
                marginBottom: 18,
              }}
            >
              Step 2 · Curved Pointer, Hesitation & 3D Camera
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: theme.fontSizes.hero,
                fontWeight: 700,
                color: theme.colors.textPrimary,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
              }}
            >
              Natural hand motion, targeting by name.
            </h1>

            <p
              style={{
                marginTop: 14,
                marginBottom: 0,
                fontSize: theme.fontSizes.base,
                lineHeight: 1.6,
                color: theme.colors.textSecondary,
                maxWidth: 640,
              }}
            >
              The cursor travels on a seeded arc, decelerates smoothly into each
              named target, hesitates briefly before clicking, and emits crisp
              vector feedback.
            </p>

            {/* Named interactive buttons matching demo.action.primary & demo.action.secondary */}
            <div style={{ display: 'flex', gap: 16, marginTop: 34 }}>
              <div
                style={{
                  width: 224,
                  height: 46,
                  borderRadius: theme.radii.md,
                  backgroundColor: primaryPressed
                    ? '#004E93'
                    : primaryHovered
                      ? theme.colors.accentHover
                      : theme.colors.accent,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: theme.fontSizes.base,
                  fontWeight: 600,
                  transform: primaryPressed ? 'scale(0.97)' : 'scale(1)',
                  boxShadow: '0 4px 12px rgba(0, 103, 192, 0.28)',
                }}
              >
                Launch Action
              </div>

              <div
                style={{
                  width: 224,
                  height: 46,
                  borderRadius: theme.radii.md,
                  backgroundColor: secondaryPressed
                    ? '#E2E8F0'
                    : secondaryHovered
                      ? '#EEF2F8'
                      : '#FFFFFF',
                  color: theme.colors.textPrimary,
                  border: `1px solid ${theme.colors.windowBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: theme.fontSizes.base,
                  fontWeight: 600,
                  transform: secondaryPressed ? 'scale(0.97)' : 'scale(1)',
                }}
              >
                Inspect Target
              </div>
            </div>
          </div>

          {/* Live deterministic telemetry bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 16,
            }}
          >
            {[
              {
                label: 'Pointer Position',
                value: `${Math.round(pointer.x)}, ${Math.round(pointer.y)}`,
                meta: `cursor: ${pointer.kind}`,
              },
              {
                label: 'Hovered Target',
                value: pointer.hoveredTarget ?? '—',
                meta: pointer.pressedTarget
                  ? `pressing: ${pointer.pressedTarget}`
                  : 'idle / hovering',
              },
              {
                label: 'Completed Clicks',
                value: `${clicksSoFar.length} / ${compiled.clicks.length}`,
                meta: `last: ${lastClicked}`,
              },
            ].map((card) => (
              <div
                key={card.label}
                style={{
                  padding: '16px 18px',
                  borderRadius: theme.radii.md,
                  backgroundColor: '#FFFFFF',
                  border: `1px solid ${theme.colors.divider}`,
                }}
              >
                <div
                  style={{
                    fontSize: theme.fontSizes.xs,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: theme.colors.textMuted,
                    marginBottom: 6,
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    fontSize: theme.fontSizes.base,
                    fontWeight: 600,
                    color: theme.colors.textPrimary,
                    fontFamily: theme.fonts.mono,
                    marginBottom: 4,
                  }}
                >
                  {card.value}
                </div>
                <div
                  style={{
                    fontSize: theme.fontSizes.xs,
                    color: theme.colors.textSecondary,
                    fontFamily: theme.fonts.mono,
                  }}
                >
                  {card.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Window>

      <ClickRings ripples={pointer.activeRipples} />
      <Pointer state={pointer} />
    </Desktop>
  );
};
