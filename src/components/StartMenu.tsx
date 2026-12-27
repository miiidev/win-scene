import React from 'react';
import {
  START_MENU_METRICS,
  START_PINNED_APPS,
} from '../engine/layout';
import { clamp, lerp, settle } from '../engine/prng';
import { theme } from '../theme';
import { AppIcon, PowerGlyph, SearchGlyph } from './icons/Icons';

export interface StartMenuProps {
  /** Animation progress in [0, 1] where 0 = hidden, 1 = fully open */
  openProgress: number;
  hoveredTarget?: string | null;
  pressedTarget?: string | null;
}

const RECOMMENDED_ITEMS = [
  { title: 'Q4 Launch Deck.pdf', meta: '24m ago', icon: 'docs' as const },
  { title: 'winscene-demo.ts', meta: '1h ago', icon: 'code' as const },
  { title: 'Product Roadmap', meta: 'Yesterday', icon: 'notes' as const },
  { title: 'Brand Guidelines', meta: 'Dec 24', icon: 'photos' as const },
];

/**
 * Windows 11-style floating Start menu with search bar, 6x2 pinned apps grid,
 * recommended recent items, and user/power footer.
 * Strictly frame-driven via `openProgress`.
 */
export const StartMenu: React.FC<StartMenuProps> = ({
  openProgress,
  hoveredTarget = null,
  pressedTarget = null,
}) => {
  const p = clamp(openProgress, 0, 1);
  if (p <= 0.005) return null;

  const springP = settle(p);
  const translateY = lerp(26, 0, springP);
  const scale = lerp(0.975, 1, springP);
  const opacity = clamp(p * 1.4, 0, 1);

  const {
    width,
    height,
    marginBottom,
    paddingX,
    searchTop,
    searchHeight,
    cols,
    cellHeight,
    cellGapX,
    cellGapY,
  } = START_MENU_METRICS;

  const left = (theme.desktop.width - width) / 2;
  const top =
    theme.desktop.height - theme.sizes.taskbarHeight - marginBottom - height;

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        borderRadius: theme.radii.menu,
        backgroundColor: 'rgba(243, 246, 252, 0.93)',
        backdropFilter: 'blur(30px)',
        boxShadow:
          '0 28px 72px rgba(5, 12, 30, 0.36), 0 8px 20px rgba(5, 12, 30, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.12)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: 'center bottom',
        zIndex: 4900,
      }}
    >
      {/* Top specular highlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: theme.radii.menu,
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85)',
          pointerEvents: 'none',
        }}
      />

      {/* Main body */}
      <div style={{ padding: `${searchTop}px ${paddingX}px 0` }}>
        {/* Search bar */}
        <div
          style={{
            height: searchHeight,
            borderRadius: theme.radii.pill,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(15, 23, 42, 0.10)',
            boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 18px',
            boxSizing: 'border-box',
          }}
        >
          <SearchGlyph size={15} color={theme.colors.accent} />
          <span
            style={{
              fontSize: theme.fontSizes.md,
              color: theme.colors.textMuted,
            }}
          >
            Search for apps, settings, and documents
          </span>
        </div>

        {/* Pinned header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 26,
            marginBottom: 12,
            padding: '0 4px',
          }}
        >
          <span
            style={{
              fontSize: theme.fontSizes.base,
              fontWeight: 600,
              color: theme.colors.textPrimary,
            }}
          >
            Pinned
          </span>
          <span
            style={{
              fontSize: theme.fontSizes.xs,
              fontWeight: 500,
              color: theme.colors.textSecondary,
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              border: '1px solid rgba(15, 23, 42, 0.08)',
              borderRadius: theme.radii.xs,
              padding: '4px 10px',
            }}
          >
            All apps &rsaquo;
          </span>
        </div>

        {/* 6x2 Pinned apps grid matching start.app.<id> targets */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            columnGap: cellGapX,
            rowGap: cellGapY,
          }}
        >
          {START_PINNED_APPS.map((app) => {
            const targetName = `start.app.${app.id}`;
            const isHovered = hoveredTarget === targetName;
            const isPressed = pressedTarget === targetName;

            return (
              <div
                key={app.id}
                style={{
                  height: cellHeight,
                  borderRadius: theme.radii.md,
                  backgroundColor: isPressed
                    ? 'rgba(0, 103, 192, 0.14)'
                    : isHovered
                      ? 'rgba(255, 255, 255, 0.88)'
                      : 'transparent',
                  boxShadow: isHovered
                    ? '0 2px 8px rgba(15, 23, 42, 0.06), inset 0 0 0 1px rgba(15, 23, 42, 0.06)'
                    : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: isPressed ? 'scale(0.94)' : 'scale(1)',
                }}
              >
                <AppIcon id={app.id} size={32} />
                <span
                  style={{
                    fontSize: theme.fontSizes.sm,
                    fontWeight: 500,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {app.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Recommended section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 28,
            marginBottom: 14,
            padding: '0 4px',
          }}
        >
          <span
            style={{
              fontSize: theme.fontSizes.base,
              fontWeight: 600,
              color: theme.colors.textPrimary,
            }}
          >
            Recommended
          </span>
          <span
            style={{
              fontSize: theme.fontSizes.xs,
              fontWeight: 500,
              color: theme.colors.textSecondary,
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              border: '1px solid rgba(15, 23, 42, 0.08)',
              borderRadius: theme.radii.xs,
              padding: '4px 10px',
            }}
          >
            More &rsaquo;
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 10,
          }}
        >
          {RECOMMENDED_ITEMS.map((item) => (
            <div
              key={item.title}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 10px',
                borderRadius: theme.radii.sm,
              }}
            >
              <AppIcon id={item.icon} size={24} />
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span
                  style={{
                    fontSize: theme.fontSizes.sm,
                    fontWeight: 500,
                    color: theme.colors.textPrimary,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </span>
                <span
                  style={{
                    fontSize: theme.fontSizes.xs,
                    color: theme.colors.textMuted,
                  }}
                >
                  {item.meta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div
        style={{
          height: 62,
          padding: `0 ${paddingX}px`,
          backgroundColor: 'rgba(229, 235, 246, 0.72)',
          borderTop: `1px solid ${theme.colors.divider}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            AM
          </div>
          <span
            style={{
              fontSize: theme.fontSizes.md,
              fontWeight: 500,
              color: theme.colors.textPrimary,
            }}
          >
            Alex Morgan
          </span>
        </div>

        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: theme.radii.sm,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <PowerGlyph color={theme.colors.textPrimary} />
        </div>
      </div>
    </div>
  );
};
