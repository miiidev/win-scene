import React, { useEffect, useState } from 'react';
import {
  cancelRender,
  continueRender,
  delayRender,
  getStaticFiles,
  staticFile,
} from 'remotion';
import type { ColorMode } from './tokens';

function hasPublicFile(relPath: string): boolean {
  const normalized = relPath.replace(/^\/+/, '');
  const files = getStaticFiles();
  return files.some(
    (f) => f.name === normalized || f.name === `/${normalized}`,
  );
}

/**
 * Returns a local custom wallpaper staticFile() URL if the user ran
 * `npm run sync-win11` or dropped a custom wallpaper into `public/custom/`.
 */
export function getLocalWallpaperUrl(colorMode: ColorMode = 'light'): string | null {
  const candidates =
    colorMode === 'dark'
      ? [
          'custom/wallpaper-dark.png',
          'custom/wallpaper-dark.jpg',
          'custom/wallpaper.png',
          'custom/wallpaper.jpg',
        ]
      : [
          'custom/wallpaper-light.png',
          'custom/wallpaper-light.jpg',
          'custom/wallpaper.png',
          'custom/wallpaper.jpg',
        ];

  for (const candidate of candidates) {
    if (hasPublicFile(candidate)) {
      return staticFile(candidate);
    }
  }
  return null;
}

/**
 * Returns a local custom UI font URL (e.g., synced SegUIVar.ttf) if present in `public/custom/fonts/`.
 */
export function getLocalUiFontUrl(): string | null {
  const candidates = [
    'custom/fonts/SegUIVar.ttf',
    'custom/fonts/custom-ui.woff2',
    'custom/fonts/custom-ui.ttf',
  ];
  for (const candidate of candidates) {
    if (hasPublicFile(candidate)) {
      return staticFile(candidate);
    }
  }
  return null;
}

/**
 * Returns a custom drop-in icon URL from `public/custom/icons/<id>.svg|.png` if present.
 */
export function getLocalIconUrl(id: string): string | null {
  for (const ext of ['svg', 'png']) {
    const rel = `custom/icons/${id}.${ext}`;
    if (hasPublicFile(rel)) {
      return staticFile(rel);
    }
  }
  return null;
}

/**
 * Loads `WinSceneLocalUI` (from `public/custom/fonts/SegUIVar.ttf` if synced)
 * using Remotion's `delayRender` so frame 0 never flashes a fallback font.
 */
export const LocalFontLoader: React.FC = () => {
  const fontUrl = getLocalUiFontUrl();
  const [handle] = useState(() =>
    fontUrl ? delayRender('Loading local UI font') : null,
  );

  useEffect(() => {
    if (!fontUrl || handle === null) return;
    let cancelled = false;

    const face = new FontFace('WinSceneLocalUI', `url(${fontUrl})`, {
      weight: '100 900',
      style: 'normal',
    });

    face
      .load()
      .then((loaded) => {
        if (!cancelled) {
          document.fonts.add(loaded);
          continueRender(handle);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          cancelRender(err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fontUrl, handle]);

  return null;
};
