import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Desktop } from '../components/Desktop';
import { Window } from '../components/Window';
import {
  computeCameraTransform,
  easeInOutCubic,
  interpolateCamera,
} from '../engine/camera';
import { computeLayoutTargets } from '../engine/layout';
import type { WindowLayoutSpec } from '../engine/types';
import { theme } from '../theme';

export interface Step1PreviewProps {
  customWallpaper?: string;
}

const WELCOME_WINDOW: WindowLayoutSpec = {
  id: 'welcome',
  title: 'WinScene — Desktop Canvas',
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

/**
 * Step 1 milestone preview:
 * - Original vector/SVG wallpaper
 * - One Win11-style window with title bar & controls
 * - Frame-driven camera that smoothly frames the window & zooms in on controls
 *   in both 16:9 and 9:16 viewports
 */
export const Step1Preview: React.FC<Step1PreviewProps> = ({
  customWallpaper,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const viewport = { width, height };
  const isPortrait = height > width;

  const targets = computeLayoutTargets(theme.desktop, [WELCOME_WINDOW]);

  // Camera keyframes (purely frame-driven, zero CSS transitions):
  // 0.0s -> 1.2s: Wide framing (full desktop in 16:9, or window in 9:16)
  // 1.2s -> 2.8s: Smooth push-in to frame the window cleanly
  // 3.0s -> 4.2s: Zoom in on the title bar controls to verify 4K vector sharpness
  const wideCam = computeCameraTransform(viewport, theme.desktop, targets, {
    target: isPortrait ? 'welcome.window' : 'desktop',
    padding: isPortrait ? 64 : 0,
  });

  const windowCam = computeCameraTransform(viewport, theme.desktop, targets, {
    target: 'welcome.window',
    padding: isPortrait ? 48 : 96,
  });

  const controlsCam = computeCameraTransform(viewport, theme.desktop, targets, {
    target: 'welcome.close',
    zoom: isPortrait ? 2.4 : 2.6,
  });

  let camera = wideCam;
  const t1Start = Math.round(1.0 * fps);
  const t1End = Math.round(2.4 * fps);
  const t2Start = Math.round(2.9 * fps);
  const t2End = Math.round(4.1 * fps);

  if (frame >= t1Start && frame < t1End) {
    const p = easeInOutCubic((frame - t1Start) / (t1End - t1Start));
    camera = interpolateCamera(wideCam, windowCam, p, viewport);
  } else if (frame >= t1End && frame < t2Start) {
    camera = windowCam;
  } else if (frame >= t2Start && frame < t2End) {
    const p = easeInOutCubic((frame - t2Start) / (t2End - t2Start));
    camera = interpolateCamera(windowCam, controlsCam, p, viewport);
  } else if (frame >= t2End) {
    camera = controlsCam;
  }

  return (
    <Desktop camera={camera} customWallpaper={customWallpaper}>
      <Window
        id={WELCOME_WINDOW.id}
        title={WELCOME_WINDOW.title}
        appIcon={WELCOME_WINDOW.appIcon}
        rect={WELCOME_WINDOW.rect}
        focused={WELCOME_WINDOW.focused}
        state={WELCOME_WINDOW.state}
      >
        <div
          style={{
            height: '100%',
            padding: '44px 52px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background:
              'linear-gradient(180deg, #FFFFFF 0%, #F6F8FC 100%)',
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
                letterSpacing: '0.01em',
                marginBottom: 20,
              }}
            >
              Step 1 · Vector Desktop Foundation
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
              Windows 11-style UI, drawn in code.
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
              Every surface, border, glyph, and shadow is pure vector and DOM—so
              camera zooms stay razor sharp at 4K in both 16:9 and 9:16.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 16,
            }}
          >
            {[
              {
                label: 'Render Pipeline',
                value: '100% Frame-Driven',
                meta: 'Zero CSS transitions',
              },
              {
                label: 'Camera Aspect',
                value: isPortrait ? '9:16 Portrait' : '16:9 Landscape',
                meta: `${width} × ${height} @ ${fps}fps`,
              },
              {
                label: 'Typography',
                value: 'Inter + JetBrains Mono',
                meta: 'Open fonts, no Segoe UI',
              },
            ].map((card) => (
              <div
                key={card.label}
                style={{
                  padding: '18px 20px',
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
                    marginBottom: 4,
                  }}
                >
                  {card.value}
                </div>
                <div
                  style={{
                    fontSize: theme.fontSizes.sm,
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
    </Desktop>
  );
};
