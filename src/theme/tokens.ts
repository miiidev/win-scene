import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const jetbrainsMono = loadJetBrainsMono('normal', {
  weights: ['400', '500'],
  subsets: ['latin'],
});

export type ColorMode = 'light' | 'dark';

export interface FluentPalette {
  accent: string;
  accentHover: string;
  accentText: string;
  accentSoft: string;
  danger: string;
  dangerPress: string;
  dangerText: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnDark: string;

  /** Windows 11 Mica window chrome & title bar */
  windowSurface: string;
  windowTitleBar: string;
  windowContentBg: string;
  windowBorder: string;
  windowInnerHighlight: string;

  /** Windows 11 Acrylic Taskbar & Start Menu */
  taskbarSurface: string;
  taskbarBorder: string;
  taskbarHover: string;
  taskbarActive: string;
  taskbarPress: string;

  startSurface: string;
  startFooterSurface: string;
  startTileHover: string;
  startTilePress: string;

  inputBg: string;
  inputBgIdle: string;
  inputBorder: string;

  controlHoverBg: string;
  controlActiveBg: string;
  divider: string;

  wallpaperBaseTop: string;
  wallpaperBaseBottom: string;

  shadowWindowFocused: string;
  shadowWindowUnfocused: string;
  shadowStartMenu: string;
}

export const lightPalette: FluentPalette = {
  accent: '#0067C0',
  accentHover: '#1975C5',
  accentText: '#FFFFFF',
  accentSoft: 'rgba(0, 103, 192, 0.10)',
  danger: '#C42B1C',
  dangerPress: '#B32719',
  dangerText: '#FFFFFF',

  textPrimary: '#1A1A1A',
  textSecondary: '#5D5D5D',
  textMuted: '#767676',
  textOnDark: '#FFFFFF',

  windowSurface: 'rgba(243, 243, 243, 0.96)',
  windowTitleBar: 'rgba(235, 240, 248, 0.94)',
  windowContentBg: '#FFFFFF',
  windowBorder: 'rgba(0, 0, 0, 0.14)',
  windowInnerHighlight: 'rgba(255, 255, 255, 0.92)',

  taskbarSurface: 'rgba(243, 246, 252, 0.84)',
  taskbarBorder: 'rgba(255, 255, 255, 0.72)',
  taskbarHover: 'rgba(255, 255, 255, 0.72)',
  taskbarActive: 'rgba(255, 255, 255, 0.56)',
  taskbarPress: 'rgba(0, 0, 0, 0.06)',

  startSurface: 'rgba(242, 245, 251, 0.92)',
  startFooterSurface: 'rgba(229, 234, 243, 0.78)',
  startTileHover: 'rgba(255, 255, 255, 0.82)',
  startTilePress: 'rgba(0, 0, 0, 0.05)',

  inputBg: '#FFFFFF',
  inputBgIdle: 'rgba(255, 255, 255, 0.78)',
  inputBorder: 'rgba(0, 0, 0, 0.09)',

  controlHoverBg: 'rgba(0, 0, 0, 0.05)',
  controlActiveBg: 'rgba(0, 0, 0, 0.09)',
  divider: 'rgba(0, 0, 0, 0.075)',

  wallpaperBaseTop: '#0B1736',
  wallpaperBaseBottom: '#102A5C',

  shadowWindowFocused:
    '0 32px 64px rgba(0, 0, 0, 0.28), 0 2px 21px rgba(0, 0, 0, 0.14), 0 0 0 1px rgba(0, 0, 0, 0.14)',
  shadowWindowUnfocused:
    '0 14px 32px rgba(0, 0, 0, 0.18), 0 2px 10px rgba(0, 0, 0, 0.10), 0 0 0 1px rgba(0, 0, 0, 0.10)',
  shadowStartMenu:
    '0 32px 64px rgba(0, 0, 0, 0.30), 0 2px 21px rgba(0, 0, 0, 0.16), 0 0 0 1px rgba(0, 0, 0, 0.12)',
};

export const darkPalette: FluentPalette = {
  accent: '#60CDFF',
  accentHover: '#7CD6FF',
  accentText: '#000000',
  accentSoft: 'rgba(96, 205, 255, 0.14)',
  danger: '#C42B1C',
  dangerPress: '#B32719',
  dangerText: '#FFFFFF',

  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.74)',
  textMuted: 'rgba(255, 255, 255, 0.54)',
  textOnDark: '#FFFFFF',

  windowSurface: 'rgba(32, 32, 32, 0.96)',
  windowTitleBar: 'rgba(28, 32, 40, 0.96)',
  windowContentBg: '#202020',
  windowBorder: 'rgba(255, 255, 255, 0.09)',
  windowInnerHighlight: 'rgba(255, 255, 255, 0.07)',

  taskbarSurface: 'rgba(28, 30, 36, 0.84)',
  taskbarBorder: 'rgba(255, 255, 255, 0.08)',
  taskbarHover: 'rgba(255, 255, 255, 0.08)',
  taskbarActive: 'rgba(255, 255, 255, 0.06)',
  taskbarPress: 'rgba(255, 255, 255, 0.04)',

  startSurface: 'rgba(34, 37, 44, 0.92)',
  startFooterSurface: 'rgba(24, 26, 32, 0.86)',
  startTileHover: 'rgba(255, 255, 255, 0.07)',
  startTilePress: 'rgba(255, 255, 255, 0.04)',

  inputBg: '#2B2D34',
  inputBgIdle: 'rgba(255, 255, 255, 0.07)',
  inputBorder: 'rgba(255, 255, 255, 0.09)',

  controlHoverBg: 'rgba(255, 255, 255, 0.07)',
  controlActiveBg: 'rgba(255, 255, 255, 0.11)',
  divider: 'rgba(255, 255, 255, 0.08)',

  wallpaperBaseTop: '#070B19',
  wallpaperBaseBottom: '#101B3B',

  shadowWindowFocused:
    '0 32px 64px rgba(0, 0, 0, 0.56), 0 2px 21px rgba(0, 0, 0, 0.34), 0 0 0 1px rgba(255, 255, 255, 0.09)',
  shadowWindowUnfocused:
    '0 14px 32px rgba(0, 0, 0, 0.38), 0 2px 10px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.06)',
  shadowStartMenu:
    '0 32px 64px rgba(0, 0, 0, 0.58), 0 2px 21px rgba(0, 0, 0, 0.36), 0 0 0 1px rgba(255, 255, 255, 0.09)',
};

export function getPalette(mode: ColorMode = 'light'): FluentPalette {
  return mode === 'dark' ? darkPalette : lightPalette;
}

export const theme = {
  desktop: {
    width: 1920,
    height: 1080,
  },
  fonts: {
    ui: `'WinSceneLocalUI', ${inter.fontFamily}`,
    mono: jetbrainsMono.fontFamily,
  },
  fontSizes: {
    xs: 11,
    sm: 12,
    md: 13,
    base: 14,
    lg: 18,
    xl: 24,
    hero: 34,
  },
  colors: lightPalette,
  /** Exact Windows 11 Fluent 2 corner radii */
  radii: {
    xs: 4,
    sm: 4,
    md: 6,
    window: 8,
    menu: 8,
    pill: 9999,
  },
  /** Exact Windows 11 desktop & caption metrics */
  sizes: {
    titleBarHeight: 40,
    controlButtonWidth: 46,
    controlButtonHeight: 32,
    taskbarHeight: 48,
    windowBorderWidth: 1,
  },
  shadows: {
    windowFocused: lightPalette.shadowWindowFocused,
    windowUnfocused: lightPalette.shadowWindowUnfocused,
    floatingCard: lightPalette.shadowStartMenu,
  },
} as const;

export type WinSceneTheme = typeof theme;
