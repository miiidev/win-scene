import React from 'react';
import {
  TASKBAR_METRICS,
  TASKBAR_PINNED_APPS,
} from '../engine/layout';
import { theme } from '../theme';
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
  /** Optional clock strings */
  timeLabel?: string;
  dateLabel?: string;
}

/**
 * Windows 11-style centered frosted taskbar with Start button, Search pill,
 * pinned/running app icons with active indicators, weather pill, and system tray.
 * 100% vector/DOM and frame-driven (zero CSS transitions).
 */
export const Taskbar: React.FC<TaskbarProps> = ({
  runningApps = [],
  focusedApp = null,
  startMenuOpen = false,
  hoveredTarget = null,
  pressedTarget = null,
  timeLabel = '2:45 PM',
  dateLabel = '12/27/2026',
}) => {
  const { height, buttonSize, searchPillWidth, searchPillHeight, itemGap } =
    TASKBAR_METRICS;

  const getBtnBg = (targetName: string, isActive: boolean): string => {
    if (pressedTarget === targetName) return 'rgba(15, 23, 42, 0.11)';
    if (hoveredTarget === targetName) return 'rgba(255, 255, 255, 0.72)';
    if (isActive) return 'rgba(255, 255, 255, 0.56)';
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
        backgroundColor: theme.colors.taskbarSurface,
        backdropFilter: 'blur(24px)',
        borderTop: `1px solid ${theme.colors.taskbarBorder}`,
        boxShadow: '0 -4px 24px rgba(5, 12, 30, 0.16)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        boxSizing: 'border-box',
        zIndex: 5000,
      }}
    >
      {/* Left: subtle weather widget pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 9,
          width: 220,
          paddingLeft: 4,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="15" cy="9" r="4.5" fill="#F59E0B" />
          <path
            d="M6.5 18.5H16C18 18.5 19.5 17.1 19.5 15.2C19.5 13.4 18.2 12 16.4 11.9C15.8 9.9 14 8.5 11.8 8.5C9.2 8.5 7.1 10.6 7.1 13.2C5.4 13.5 4.2 14.9 4.2 16.5C4.2 17.7 5.2 18.5 6.5 18.5Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="0.9"
          />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
          <span
            style={{
              fontSize: theme.fontSizes.sm,
              fontWeight: 600,
              color: theme.colors.textPrimary,
            }}
          >
            24°C
          </span>
          <span
            style={{
              fontSize: 10.5,
              color: theme.colors.textSecondary,
            }}
          >
            Mostly sunny
          </span>
        </div>
      </div>

      {/* Center: Start + Search + Pinned/Running Apps */}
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
            boxShadow: startMenuOpen
              ? 'inset 0 0 0 1px rgba(15, 23, 42, 0.08)'
              : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform:
              pressedTarget === 'taskbar.start' ? 'scale(0.92)' : 'scale(1)',
          }}
        >
          <StartLauncherIcon size={22} />
        </div>

        {/* Search pill */}
        <div
          style={{
            width: searchPillWidth,
            height: searchPillHeight,
            borderRadius: theme.radii.pill,
            backgroundColor:
              hoveredTarget === 'taskbar.search'
                ? 'rgba(255, 255, 255, 0.92)'
                : 'rgba(255, 255, 255, 0.72)',
            border: '1px solid rgba(15, 23, 42, 0.09)',
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            padding: '0 13px',
            boxSizing: 'border-box',
          }}
        >
          <SearchGlyph size={14} color={theme.colors.textSecondary} />
          <span
            style={{
              fontSize: theme.fontSizes.sm,
              color: theme.colors.textSecondary,
              fontWeight: 400,
            }}
          >
            Search
          </span>
        </div>

        {/* Pinned & running apps */}
        {TASKBAR_PINNED_APPS.map((appId) => {
          const targetName = `taskbar.app.${appId}`;
          const isRunning = runningApps.includes(appId);
          const isFocused = focusedApp === appId;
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
                boxShadow: isFocused
                  ? 'inset 0 0 0 1px rgba(15, 23, 42, 0.07)'
                  : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: isPressed ? 'scale(0.90)' : 'scale(1)',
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
                      ? theme.colors.accent
                      : 'rgba(71, 85, 105, 0.55)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Right: System Tray + Clock */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 10,
          width: 220,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            padding: '4px 6px',
            borderRadius: theme.radii.xs,
          }}
        >
          <ChevronUpGlyph color={theme.colors.textSecondary} />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 8px',
            borderRadius: theme.radii.xs,
            backgroundColor:
              hoveredTarget === 'taskbar.tray'
                ? 'rgba(255, 255, 255, 0.55)'
                : 'transparent',
          }}
        >
          <WifiGlyph color={theme.colors.textPrimary} />
          <VolumeGlyph color={theme.colors.textPrimary} />
          <BatteryGlyph color={theme.colors.textPrimary} />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            lineHeight: 1.25,
            paddingRight: 4,
          }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 500,
              color: theme.colors.textPrimary,
            }}
          >
            {timeLabel}
          </span>
          <span
            style={{
              fontSize: 11,
              color: theme.colors.textSecondary,
            }}
          >
            {dateLabel}
          </span>
        </div>
      </div>
    </div>
  );
};
