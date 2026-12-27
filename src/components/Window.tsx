import React from 'react';
import type { AppIconId, Rect, WindowVisualState } from '../engine/types';
import { theme } from '../theme';
import {
  AppIcon,
  CloseGlyph,
  MaximizeGlyph,
  MinimizeGlyph,
  RestoreGlyph,
} from './icons/Icons';

export type WindowControlId = 'minimize' | 'maximize' | 'close';

export interface WindowProps {
  id: string;
  title: string;
  appIcon?: AppIconId;
  rect: Rect;
  focused?: boolean;
  state?: WindowVisualState;
  hoveredControl?: WindowControlId | null;
  pressedControl?: WindowControlId | null;
  /** Optional scale/opacity/translate overrides for frame-driven open/close/minimize animations */
  opacity?: number;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  children?: React.ReactNode;
}

/**
 * Windows 11-style vector/DOM window with mica-inspired title bar,
 * rounded corners, layered elevation shadow, and crisp window controls.
 * Strictly frame-driven (zero CSS transitions).
 */
export const Window: React.FC<WindowProps> = ({
  title,
  appIcon = 'spark',
  rect,
  focused = true,
  state = 'open',
  hoveredControl = null,
  pressedControl = null,
  opacity = 1,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
  children,
}) => {
  if (state === 'closed' || opacity <= 0.001) {
    return null;
  }

  const isMaximized = state === 'maximized';
  const radius = isMaximized ? 0 : theme.radii.window;
  const { titleBarHeight, controlButtonWidth, controlButtonHeight } = theme.sizes;

  const getControlStyle = (control: WindowControlId): React.CSSProperties => {
    const isHovered = hoveredControl === control;
    const isPressed = pressedControl === control;
    const isClose = control === 'close';

    let backgroundColor = 'transparent';
    if (isClose) {
      if (isPressed) backgroundColor = '#A52216';
      else if (isHovered) backgroundColor = theme.colors.danger;
    } else {
      if (isPressed) backgroundColor = theme.colors.controlActiveBg;
      else if (isHovered) backgroundColor = theme.colors.controlHoverBg;
    }

    return {
      width: controlButtonWidth,
      height: controlButtonHeight,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor,
      borderTopRightRadius: isClose ? radius : 0,
    };
  };

  const getGlyphColor = (control: WindowControlId): string => {
    if (
      control === 'close' &&
      (hoveredControl === 'close' || pressedControl === 'close')
    ) {
      return theme.colors.dangerText;
    }
    return focused ? theme.colors.textPrimary : theme.colors.textMuted;
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        borderRadius: radius,
        backgroundColor: theme.colors.windowSurface,
        boxShadow: focused
          ? theme.shadows.windowFocused
          : theme.shadows.windowUnfocused,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        opacity,
        transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Crisp inner top specular highlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: radius,
          boxShadow: `inset 0 1px 0 ${theme.colors.windowInnerHighlight}`,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Title bar */}
      <div
        style={{
          height: titleBarHeight,
          minHeight: titleBarHeight,
          backgroundColor: theme.colors.windowTitleBar,
          borderBottom: `1px solid ${theme.colors.divider}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: 14,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 0,
          }}
        >
          <AppIcon id={appIcon} size={17} />
          <span
            style={{
              fontSize: theme.fontSizes.md,
              fontWeight: 500,
              color: focused
                ? theme.colors.textPrimary
                : theme.colors.textSecondary,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </span>
        </div>

        {/* Window controls: Minimize, Maximize/Restore, Close */}
        <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <div style={getControlStyle('minimize')}>
            <MinimizeGlyph color={getGlyphColor('minimize')} />
          </div>
          <div style={getControlStyle('maximize')}>
            {isMaximized ? (
              <RestoreGlyph color={getGlyphColor('maximize')} />
            ) : (
              <MaximizeGlyph color={getGlyphColor('maximize')} />
            )}
          </div>
          <div style={getControlStyle('close')}>
            <CloseGlyph color={getGlyphColor('close')} />
          </div>
        </div>
      </div>

      {/* Window body */}
      <div
        style={{
          flex: 1,
          backgroundColor: theme.colors.windowContentBg,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};
