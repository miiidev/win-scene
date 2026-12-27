import React from 'react';
import {
  TASKBAR_METRICS,
  TASKBAR_PINNED_APPS,
} from '../engine/layout';
import { getPalette, theme, type ColorMode } from '../theme';
import {
  AppIcon,
  BatteryGlyph,
  ChevronUpGlyph,
  SearchGlyph,
  StartLauncherIcon,
  VolumeGlyph,
  WifiGlyph,
} from './icons/Icons';

export interface TaskbarProps {
  /** Which app IDs currently have an open or minimized window */
  runningApps?: string[];
  /** Which app ID currently has the focused window */
  focusedApp?: string | null;
  /** Whether the Start menu is open */
  startMenuOpen?: boolean;
  /** Currently hovered named target from PointerState */
  hoveredTarget?: string | null;
  /** Currently pressed named target from PointerState */
  pressedTarget?: string | null;
  /** Light or Dark Fluent 2 appearance */
  colorMode?: ColorMode;
  /** Optional clock strings */
  timeLabel?: string;
  dateLabel?: string;
}

/**
 * Pixel-faithful Windows 11 Fluent 2 centered taskbar:
 * 48px height, acrylic surface + 1px top hairline, weather widget,
 * Start + 216px Search pill + 40px app buttons with Fluent running pills,
 * grouped Quick Settings tray, clock + notification badge + Show Desktop sliver.
 */
export const Taskbar: React.FC<TaskbarProps> = ({
  runningApps = [],
  focusedApp = null,
  startMenuOpen = false,
  hoveredTarget = null,
  pressedTarget = null,
  colorMode = 'light',
  timeLabel = '2:45 PM',
  dateLabel = '12/27/2026',
}) => {
  const c = getPalette(colorMode);
  const { height, buttonSize, searchPillWidth, searchPillHeight, itemGap } =
    TASKBAR_METRICS;

  const getBtnBg = (targetName: string, isActive: boolean): string => {
    if (pressedTarget === targetName) return c.taskbarPress;
    if (hoveredTarget === targetName) return c.taskbarHover;
    if (isActive) return c.taskbarActive;
    return 'transparent';
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        bottom: 0,
        width: theme.desktop.width,
        height,
        backgroundColor: c.taskbarSurface,
        backdropFilter: 'blur(28px) saturate(160%)',
        borderTop: `1px solid ${c.taskbarBorder}`,
        boxShadow:
          colorMode === 'dark'
            ? '0 -4px 24px rgba(0, 0, 0, 0.36)'
            : '0 -4px 20px rgba(0, 0, 0, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 6px 0 12px',
        boxSizing: 'border-box',
        zIndex: 5000,
      }}
    >
      {/* Left: Windows 11 Weather / Widgets entry */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 9,
          width: 224,
          padding: '4px 8px',
          borderRadius: theme.radii.sm,
          boxSizing: 'border-box',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="15" cy="9" r="4.4" fill="#F59E0B" />
          <path
            d="M6.5 18.5H16C18 18.5 19.5 17.1 19.5 15.2C19.5 13.4 18.2 12 16.4 11.9C15.8 9.9 14 8.5 11.8 8.5C9.2 8.5 7.1 10.6 7.1 13.2C5.4 13.5 4.2 14.9 4.2 16.5C4.2 17.7 5.2 18.5 6.5 18.5Z"
            fill="#FFFFFF"
            stroke={colorMode === 'dark' ? '#94A3B8' : '#CBD5E1'}
            strokeWidth="0.85"
          />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: c.textPrimary,
            }}
          >
            24°C
          </span>
          <span
            style={{
              fontSize: 11,
              color: c.textSecondary,
            }}
          >
            Mostly sunny
          </span>
        </div>
      </div>

      {/* Center: Start + Search pill + Pinned/Running Apps */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: itemGap,
        }}
      >
        {/* Start button */}
        <div
          style={{
            width: buttonSize,
            height: buttonSize,
            borderRadius: theme.radii.sm,
            backgroundColor: getBtnBg('taskbar.start', startMenuOpen),
            boxShadow:
              startMenuOpen || hoveredTarget === 'taskbar.start'
                ? `inset 0 0 0 1px ${c.divider}`
                : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform:
              pressedTarget === 'taskbar.start' ? 'scale(0.90)' : 'scale(1)',
          }}
        >
          <StartLauncherIcon size={22} />
        </div>

        {/* Windows 11 Search pill (216x32, radius 16) */}
        <div
          style={{
            width: searchPillWidth,
            height: searchPillHeight,
            borderRadius: 16,
            backgroundColor:
              hoveredTarget === 'taskbar.search' ? c.inputBg : c.inputBgIdle,
            border: `1px solid ${c.inputBorder}`,
            boxShadow:
              colorMode === 'light'
                ? '0 1px 2px rgba(0, 0, 0, 0.04)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <SearchGlyph size={14} color={c.textSecondary} />
            <span
              style={{
                fontSize: 12.5,
                color: c.textSecondary,
                fontWeight: 400,
              }}
            >
              Search
            </span>
          </div>
          {/* Subtle search highlight mini-glyph */}
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: c.accentSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: c.accent,
              }}
            />
          </div>
        </div>

        {/* Pinned & running apps */}
        {TASKBAR_PINNED_APPS.map((appId) => {
          const targetName = `taskbar.app.${appId}`;
          const isRunning = runningApps.includes(appId);
          const isFocused = focusedApp === appId;
          const isHovered = hoveredTarget === targetName;
          const isPressed = pressedTarget === targetName;

          return (
            <div
              key={appId}
              style={{
                position: 'relative',
                width: buttonSize,
                height: buttonSize,
                borderRadius: theme.radii.sm,
                backgroundColor: getBtnBg(targetName, isFocused),
                boxShadow:
                  isFocused || isHovered
                    ? `inset 0 0 0 1px ${c.divider}`
                    : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: isPressed ? 'scale(0.88)' : 'scale(1)',
              }}
            >
              <AppIcon id={appId} size={23} />

              {/* Windows 11 active/running indicator pill */}
              {isRunning && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 2,
                    width: isFocused ? 16 : 6,
                    height: 3,
                    borderRadius: 99,
                    backgroundColor: isFocused
                      ? c.accent
                      : colorMode === 'dark'
                        ? 'rgba(255, 255, 255, 0.45)'
                        : 'rgba(0, 0, 0, 0.42)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Hidden Icons + Grouped Quick Settings Pill + Clock + Show Desktop sliver */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 4,
          width: 224,
        }}
      >
        <div
          style={{
            width: 28,
            height: 36,
            borderRadius: theme.radii.sm,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronUpGlyph color={c.textSecondary} />
        </div>

        {/* Grouped Quick Settings tray button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            height: 36,
            padding: '0 8px',
            borderRadius: theme.radii.sm,
            backgroundColor:
              hoveredTarget === 'taskbar.tray' ? c.taskbarHover : 'transparent',
          }}
        >
          <WifiGlyph color={c.textPrimary} />
          <VolumeGlyph color={c.textPrimary} />
          <BatteryGlyph color={c.textPrimary} />
        </div>

        {/* Clock & Date */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            justifyContent: 'center',
            height: 36,
            padding: '0 8px',
            borderRadius: theme.radii.sm,
            lineHeight: 1.25,
          }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 400,
              color: c.textPrimary,
            }}
          >
            {timeLabel}
          </span>
          <span
            style={{
              fontSize: 11,
              color: c.textPrimary,
            }}
          >
            {dateLabel}
          </span>
        </div>

        {/* Subtle far-right Windows 11 "Show desktop" divider sliver */}
        <div
          style={{
            width: 1,
            height: 20,
            backgroundColor: c.divider,
            marginLeft: 2,
          }}
        />
      </div>
    </div>
  );
};
