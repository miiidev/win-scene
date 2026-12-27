import React from 'react';
import { easeOutCubic } from '../engine/prng';
import type { PointerState, Rect } from '../engine/types';
import { theme } from '../theme';

/**
 * Renders crisp expanding vector rings at every active click location.
 */
export const ClickRings: React.FC<{
  ripples: PointerState['activeRipples'];
  color?: string;
}> = ({ ripples, color = theme.colors.accent }) => {
  if (ripples.length === 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    >
      {ripples.map((r, idx) => {
        const p = easeOutCubic(r.progress);
        const radius = 6 + p * 26;
        const opacity = (1 - p) * 0.72;
        return (
          <div
            key={`${idx}-${Math.round(r.x)}-${Math.round(r.y)}`}
            style={{
              position: 'absolute',
              left: r.x - radius,
              top: r.y - radius,
              width: radius * 2,
              height: radius * 2,
              borderRadius: '50%',
              border: `2px solid ${color}`,
              backgroundColor: `rgba(0, 103, 192, ${opacity * 0.16})`,
              opacity,
              boxSizing: 'border-box',
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Draws an animated marker sweep highlight over any named element Rect.
 */
export const HighlightOverlay: React.FC<{
  rect: Rect;
  progress: number;
  color?: string;
}> = ({ rect, progress, color = 'rgba(56, 189, 248, 0.25)' }) => {
  if (progress <= 0) return null;
  const p = easeOutCubic(progress);
  return (
    <div
      style={{
        position: 'absolute',
        left: rect.x - 4,
        top: rect.y - 4,
        width: (rect.width + 8) * p,
        height: rect.height + 8,
        borderRadius: theme.radii.sm,
        backgroundColor: color,
        border: `1.5px solid ${theme.colors.accent}`,
        pointerEvents: 'none',
        zIndex: 9990,
      }}
    />
  );
};

/**
 * Dims everything except a spotlighted Rect (useful for callouts in 16:9 or 9:16).
 */
export const SpotlightOverlay: React.FC<{
  rect: Rect;
  opacity: number;
  padding?: number;
}> = ({ rect, opacity, padding = 10 }) => {
  if (opacity <= 0.001) return null;
  return (
    <svg
      width={theme.desktop.width}
      height={theme.desktop.height}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9985,
        opacity,
      }}
    >
      <defs>
        <mask id="ws-spotlight-mask">
          <rect
            width={theme.desktop.width}
            height={theme.desktop.height}
            fill="white"
          />
          <rect
            x={rect.x - padding}
            y={rect.y - padding}
            width={rect.width + padding * 2}
            height={rect.height + padding * 2}
            rx={theme.radii.md}
            fill="black"
          />
        </mask>
      </defs>
      <rect
        width={theme.desktop.width}
        height={theme.desktop.height}
        fill="rgba(5, 10, 24, 0.58)"
        mask="url(#ws-spotlight-mask)"
      />
    </svg>
  );
};
