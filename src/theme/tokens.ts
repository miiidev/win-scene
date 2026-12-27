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

export const theme = {
  desktop: {
    width: 1920,
    height: 1080,
  },
  fonts: {
    ui: inter.fontFamily,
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
  colors: {
    accent: '#0067C0',
    accentHover: '#1975C5',
    accentSoft: 'rgba(0, 103, 192, 0.12)',
    danger: '#C42B1C',
    dangerText: '#FFFFFF',

    textPrimary: '#1A1F2B',
    textSecondary: '#525E73',
    textMuted: '#7B879B',
    textOnDark: '#F8FAFC',

    windowSurface: 'rgba(247, 249, 252, 0.94)',
    windowTitleBar: 'rgba(238, 242, 249, 0.88)',
    windowContentBg: '#FFFFFF',
    windowBorder: 'rgba(15, 23, 42, 0.16)',
    windowInnerHighlight: 'rgba(255, 255, 255, 0.85)',

    controlHoverBg: 'rgba(15, 23, 42, 0.06)',
    controlActiveBg: 'rgba(15, 23, 42, 0.10)',
    divider: 'rgba(15, 23, 42, 0.09)',

    taskbarSurface: 'rgba(240, 244, 251, 0.84)',
    taskbarBorder: 'rgba(255, 255, 255, 0.65)',

    wallpaperBaseTop: '#0B1736',
    wallpaperBaseBottom: '#102A5C',
  },
  radii: {
    xs: 4,
    sm: 6,
    md: 8,
    window: 12,
    menu: 12,
    pill: 9999,
  },
  sizes: {
    titleBarHeight: 40,
    controlButtonWidth: 46,
    controlButtonHeight: 40,
    taskbarHeight: 48,
    windowBorderWidth: 1,
  },
  shadows: {
    windowFocused:
      '0 24px 64px rgba(5, 12, 30, 0.34), 0 8px 20px rgba(5, 12, 30, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.14)',
    windowUnfocused:
      '0 12px 32px rgba(5, 12, 30, 0.22), 0 4px 10px rgba(5, 12, 30, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.10)',
    floatingCard:
      '0 16px 40px rgba(5, 12, 30, 0.24), 0 0 0 1px rgba(15, 23, 42, 0.10)',
  },
} as const;

export type WinSceneTheme = typeof theme;
