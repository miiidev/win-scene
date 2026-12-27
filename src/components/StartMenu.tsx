import React from 'react';
import {
  START_MENU_METRICS,
  START_PINNED_APPS,
} from '../engine/layout';
import { clamp, lerp, settle } from '../engine/prng';
import { getPalette, theme, type ColorMode } from '../theme';
import { TextCaret } from './TextCaret';
import { AppIcon, PowerGlyph, SearchGlyph } from './icons/Icons';

export interface StartMenuProps {
  /** Animation progress in [0, 1] where 0 = hidden, 1 = fully open */
  openProgress: number;
  hoveredTarget?: string | null;
  pressedTarget?: string | null;
  colorMode?: ColorMode;
  /** Optional live search query typed into 'start.search' (filters Pinned apps in real time) */
  searchQuery?: string;
  searchFocused?: boolean;
  caretVisible?: boolean;
}

const RECOMMENDED_ITEMS = [
  { title: 'Q4 Launch Deck.pdf', meta: '24m ago', icon: 'docs' as const },
  { title: 'winscene-demo.ts', meta: '1h ago', icon: 'code' as const },
  { title: 'Product Roadmap', meta: 'Yesterday', icon: 'notes' as const },
  { title: 'Brand Guidelines', meta: 'Dec 24', icon: 'photos' as const },
];

/**
 * Pixel-faithful Windows 11 Fluent 2 floating Start menu:
 * 640x684px, 8px border radius, 12px above taskbar, acrylic surface,
 * Fluent search bar with bottom accent-blue focus cue, 6x2 pinned apps grid,
 * recommended recent items, and 64px user/power footer.
 */
export const StartMenu: React.FC<StartMenuProps> = ({
  openProgress,
  hoveredTarget = null,
  pressedTarget = null,
  colorMode = 'light',
  searchQuery = '',
  searchFocused = false,
  caretVisible = false,
}) => {
  const p = clamp(openProgress, 0, 1);
  if (p <= 0.005) return null;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const visibleApps = trimmedQuery
    ? START_PINNED_APPS.filter(
        (app) =>
          app.label.toLowerCase().includes(trimmedQuery) ||
          app.id.toLowerCase().includes(trimmedQuery),
      )
    : START_PINNED_APPS;

  const c = getPalette(colorMode);
  const springP = settle(p);
  const translateY = lerp(24, 0, springP);
  const scale = lerp(0.98, 1, springP);
  const opacity = clamp(p * 1.45, 0, 1);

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
        backgroundColor: c.startSurface,
        backdropFilter: 'blur(32px) saturate(160%)',
        boxShadow: c.shadowStartMenu,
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
      {/* Crisp 1px inner top bevel highlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: theme.radii.menu,
          boxShadow: `inset 0 1px 0 ${c.windowInnerHighlight}`,
          pointerEvents: 'none',
        }}
      />

      {/* Main upper body */}
      <div style={{ padding: `${searchTop}px ${paddingX}px 0` }}>
        {/* Windows 11 Start Search bar with Fluent focus cue */}
        <div
          style={{
            position: 'relative',
            height: searchHeight,
            borderRadius: 18,
            backgroundColor: c.inputBg,
            border: searchFocused
              ? `1.5px solid ${c.accent}`
              : `1px solid ${c.inputBorder}`,
            boxShadow: searchFocused
              ? `0 0 0 3px ${c.accentSoft}`
              : colorMode === 'light'
                ? '0 1px 3px rgba(0, 0, 0, 0.05)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 11,
            padding: '0 16px',
            boxSizing: 'border-box',
            overflow: 'hidden',
          }}
        >
          <SearchGlyph size={14} color={c.accent} />
          <span
            style={{
              fontSize: 13,
              color: searchQuery ? c.textPrimary : c.textMuted,
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'pre',
            }}
          >
            {searchQuery ||
              (searchFocused ? '' : 'Search for apps, settings, and documents')}
            <TextCaret visible={caretVisible} height={15} color={c.accent} />
          </span>
        </div>

        {/* Pinned / Best match header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 26,
            marginBottom: 12,
            padding: '0 12px',
          }}
        >
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: c.textPrimary,
            }}
          >
            {trimmedQuery ? `Best match (${visibleApps.length})` : 'Pinned'}
          </span>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 400,
              color: c.textPrimary,
              backgroundColor: c.inputBgIdle,
              border: `1px solid ${c.inputBorder}`,
              borderRadius: theme.radii.sm,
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
          {visibleApps.map((app) => {
            const targetName = `start.app.${app.id}`;
            const isHovered = hoveredTarget === targetName;
            const isPressed = pressedTarget === targetName;

            return (
              <div
                key={app.id}
                style={{
                  height: cellHeight,
                  borderRadius: theme.radii.sm,
                  backgroundColor: isPressed
                    ? c.startTilePress
                    : isHovered
                      ? c.startTileHover
                      : 'transparent',
                  boxShadow: isHovered
                    ? `inset 0 0 0 1px ${c.divider}`
                    : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: isPressed ? 'scale(0.95)' : 'scale(1)',
                }}
              >
                <AppIcon id={app.id} size={31} />
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 400,
                    color: c.textPrimary,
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
            padding: '0 12px',
          }}
        >
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: c.textPrimary,
            }}
          >
            Recommended
          </span>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 400,
              color: c.textPrimary,
              backgroundColor: c.inputBgIdle,
              border: `1px solid ${c.inputBorder}`,
              borderRadius: theme.radii.sm,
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
            gap: 8,
            padding: '0 6px',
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
                    fontSize: 12,
                    fontWeight: 500,
                    color: c.textPrimary,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: c.textSecondary,
                  }}
                >
                  {item.meta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distinct 64px Windows 11 Start footer bar */}
      <div
        style={{
          height: 64,
          padding: `0 ${paddingX + 8}px`,
          backgroundColor: c.startFooterSurface,
          borderTop: `1px solid ${c.divider}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 11,
            padding: '5px 10px',
            borderRadius: theme.radii.sm,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontSize: 11.5,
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
              fontSize: 12.5,
              fontWeight: 400,
              color: c.textPrimary,
            }}
          >
            Alex Morgan
          </span>
        </div>

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: theme.radii.sm,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <PowerGlyph color={c.textPrimary} />
        </div>
      </div>
    </div>
  );
};
