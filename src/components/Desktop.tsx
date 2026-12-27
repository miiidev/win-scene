import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { cameraDrift } from '../engine/camera';
import type { CameraTransform, Size, WallpaperPreset } from '../engine/types';
import { LocalFontLoader, theme, type ColorMode } from '../theme';
import { Wallpaper } from './Wallpaper';

export interface DesktopProps {
  camera: CameraTransform;
  desktopSize?: Size;
  colorMode?: ColorMode;
  wallpaper?: WallpaperPreset;
  customWallpaper?: string;
  /** Subtle organic camera drift so held frames stay alive (default true) */
  drift?: boolean;
  children?: React.ReactNode;
}

/**
 * Virtual Windows 11 desktop stage in logical desktop coordinates (1920x1080),
 * transformed by the frame-driven 3D Camera so all vector/DOM UI renders sharp at 4K.
 */
export const Desktop: React.FC<DesktopProps> = ({
  camera,
  desktopSize = theme.desktop,
  colorMode = 'light',
  wallpaper = 'cobalt',
  customWallpaper,
  drift: enableDrift = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const d = enableDrift ? cameraDrift(frame, fps) : { dx: 0, dy: 0 };

  const hasTilt = Math.abs(camera.tiltX) > 0.001 || Math.abs(camera.tiltY) > 0.001;

  // Center-origin 3D transform matching desktop-kit's crisp perspective framing
  const stageTransform = hasTilt
    ? `translate(${width / 2}px, ${height / 2}px) rotateX(${camera.tiltX}deg) rotateY(${camera.tiltY}deg) scale(${camera.scale}) translate(${-camera.focusX + d.dx}px, ${-camera.focusY + d.dy}px)`
    : `translate(${camera.translateX + d.dx * camera.scale}px, ${camera.translateY + d.dy * camera.scale}px) scale(${camera.scale})`;

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        backgroundColor: '#070D1F',
        fontFamily: theme.fonts.ui,
        userSelect: 'none',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <LocalFontLoader />

      {/* Full-bleed seamless wallpaper layer for 9:16 portrait & 3D tilt margins */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          transformOrigin: 'center center',
          transform: `scale(${Math.max(1.04, Math.min(1.6, camera.scale))})`,
        }}
      >
        <Wallpaper
          preset={wallpaper}
          colorMode={colorMode}
          customWallpaper={customWallpaper}
        />
      </div>

      {/* 3D perspective stage */}
      <AbsoluteFill style={{ perspective: 2600 }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: desktopSize.width,
            height: desktopSize.height,
            transformOrigin: '0 0',
            transform: stageTransform,
            willChange: 'transform',
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
