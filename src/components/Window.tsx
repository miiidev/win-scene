import React from 'react';
import type { AppIconId, Rect, WindowVisualState } from '../engine/types';
import { getPalette, theme, type ColorMode } from '../theme';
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
  colorMode?: ColorMode;
  /** Optional custom left/middle title bar content (e.g., integrated Windows 11 tab strip) */
  titleBarContent?: React.ReactNode;
  /** Hide the bottom border on the title bar when tabs seamlessly join the toolbar */
  seamlessTitleBar?: boolean;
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
 * Pixel-faithful Windows 11 Fluent 2 window:
 * 8px rounded corners, Mica title bar, 46x32 caption controls,
 * dual-stroke outer border + inner top bevel highlight, Light & Dark modes.
 * Strictly frame-driven (zero CSS transitions).
 */
export const Window: React.FC<WindowProps> = ({
  title,
  appIcon = 'spark',
  rect,
  focused = true,
  state = 'open',
  colorMode = 'light',
  titleBarContent,
  seamlessTitleBar = false,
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

  const c = getPalette(colorMode);
  const isMaximized = state === 'maximized';
  const radius = isMaximized ? 0 : theme.radii.window;
  const { titleBarHeight, controlButtonWidth, controlButtonHeight } = theme.sizes;

  const getControlStyle = (control: WindowControlId): React.CSSProperties => {
    const isHovered = hoveredControl === control;
    const isPressed = pressedControl === control;
    const isClose = control === 'close';

    let backgroundColor = 'transparent';
    if (isClose) {
      if (isPressed) backgroundColor = c.dangerPress;
      else if (isHovered) backgroundColor = c.danger;
    } else {
      if (isPressed) backgroundColor = c.controlActiveBg;
      else if (isHovered) backgroundColor = c.controlHoverBg;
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
      return c.dangerText;
    }
    return focused ? c.textPrimary : c.textMuted;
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
        backgroundColor: c.windowSurface,
        boxShadow: focused ? c.shadowWindowFocused : c.shadowWindowUnfocused,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        opacity,
        transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Crisp 1px inner top specular bevel */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: radius,
          boxShadow: `inset 0 1px 0 ${c.windowInnerHighlight}`,
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* Mica Title Bar */}
      <div
        style={{
          height: titleBarHeight,
          minHeight: titleBarHeight,
          backgroundColor: c.windowTitleBar,
          borderBottom: seamlessTitleBar ? 'none' : `1px solid ${c.divider}`,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          paddingLeft: titleBarContent ? 8 : 14,
          boxSizing: 'border-box',
        }}
      >
        {titleBarContent ? (
          <div
            style={{
              flex: 1,
              height: '100%',
              display: 'flex',
              alignItems: 'flex-end',
              minWidth: 0,
            }}
          >
            {titleBarContent}
          </div>
        ) : (
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              minWidth: 0,
            }}
          >
            <AppIcon id={appIcon} size={16} />
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 400,
                color: focused ? c.textPrimary : c.textSecondary,
                letterSpacing: '-0.005em',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </span>
          </div>
        )}

        {/* Windows 11 46x32 Caption Controls */}
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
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
          backgroundColor: c.windowContentBg,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};
