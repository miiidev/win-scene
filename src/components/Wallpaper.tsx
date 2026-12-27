import React from 'react';
import { Img, staticFile } from 'remotion';
import type { WallpaperPreset } from '../engine/types';
import { getLocalWallpaperUrl, type ColorMode } from '../theme';

export interface WallpaperProps {
  preset?: WallpaperPreset;
  colorMode?: ColorMode;
  /** Optional relative path inside public/, e.g. "custom/wallpaper.png" */
  customWallpaper?: string;
  /** Ignore synced local wallpapers and always render the original SVG wallpaper */
  forceOriginal?: boolean;
}

interface Palette {
  baseTop: string;
  baseBottom: string;
  glow1: string;
  glow2: string;
  ribbonA: [string, string, string];
  ribbonB: [string, string, string];
  ribbonC: [string, string, string];
  crest: string;
}

const PALETTES: Record<WallpaperPreset, Palette> = {
  cobalt: {
    baseTop: '#0B1736',
    baseBottom: '#102A5C',
    glow1: '#1D4ED8',
    glow2: '#0EA5E9',
    ribbonA: ['#38BDF8', '#2563EB', '#312E81'],
    ribbonB: ['#60A5FA', '#4F46E5', '#1E1B4B'],
    ribbonC: ['#7DD3FC', '#3B82F6', '#1E3A8A'],
    crest: '#E0F2FE',
  },
  midnight: {
    baseTop: '#070B19',
    baseBottom: '#131C3A',
    glow1: '#4338CA',
    glow2: '#0284C7',
    ribbonA: ['#818CF8', '#4F46E5', '#1E1B4B'],
    ribbonB: ['#38BDF8', '#1D4ED8', '#0F172A'],
    ribbonC: ['#A5B4FC', '#6366F1', '#1E1B4B'],
    crest: '#C7D2FE',
  },
  emerald: {
    baseTop: '#051F20',
    baseBottom: '#0B3B3C',
    glow1: '#0D9488',
    glow2: '#0284C7',
    ribbonA: ['#2DD4BF', '#0D9488', '#134E4A'],
    ribbonB: ['#34D399', '#059669', '#064E3B'],
    ribbonC: ['#67E8F9', '#0891B2', '#164E63'],
    crest: '#CCFBF1',
  },
  sunset: {
    baseTop: '#1E102E',
    baseBottom: '#431838',
    glow1: '#DB2777',
    glow2: '#F97316',
    ribbonA: ['#FB923C', '#E11D48', '#4C1D95'],
    ribbonB: ['#F472B6', '#9333EA', '#2E1065'],
    ribbonC: ['#FDBA74', '#EA580C', '#7C2D12'],
    crest: '#FFEDD5',
  },
  graphite: {
    baseTop: '#0E1117',
    baseBottom: '#1E2430',
    glow1: '#334155',
    glow2: '#475569',
    ribbonA: ['#94A3B8', '#475569', '#1E293B'],
    ribbonB: ['#64748B', '#334155', '#0F172A'],
    ribbonC: ['#CBD5E1', '#64748B', '#1E293B'],
    crest: '#E2E8F0',
  },
};

/**
 * Original vector desktop wallpaper built with layered SVG gradients and
 * translucent geometric ribbons. Scales cleanly to 4K+ with zero raster artifacts.
 */
export const Wallpaper: React.FC<WallpaperProps> = ({
  preset = 'cobalt',
  colorMode = 'light',
  customWallpaper,
  forceOriginal = false,
}) => {
  const p = PALETTES[preset];
  const resolvedWallpaperSrc = forceOriginal
    ? null
    : customWallpaper
      ? staticFile(customWallpaper)
      : getLocalWallpaperUrl(colorMode);

  if (resolvedWallpaperSrc) {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          backgroundColor: p.baseTop,
        }}
      >
        <Img
          src={resolvedWallpaperSrc}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: `linear-gradient(145deg, ${p.baseTop} 0%, ${p.baseBottom} 100%)`,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <defs>
          <radialGradient id={`ws-g1-${preset}`} cx="25%" cy="22%" r="60%">
            <stop offset="0%" stopColor={p.glow1} stopOpacity="0.55" />
            <stop offset="55%" stopColor={p.glow1} stopOpacity="0.18" />
            <stop offset="100%" stopColor={p.baseTop} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`ws-g2-${preset}`} cx="78%" cy="76%" r="58%">
            <stop offset="0%" stopColor={p.glow2} stopOpacity="0.48" />
            <stop offset="50%" stopColor={p.glow2} stopOpacity="0.16" />
            <stop offset="100%" stopColor={p.baseTop} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`ws-ra-${preset}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.ribbonA[0]} stopOpacity="0.88" />
            <stop offset="48%" stopColor={p.ribbonA[1]} stopOpacity="0.72" />
            <stop offset="100%" stopColor={p.ribbonA[2]} stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id={`ws-rb-${preset}`} x1="15%" y1="100%" x2="85%" y2="0%">
            <stop offset="0%" stopColor={p.ribbonB[0]} stopOpacity="0.82" />
            <stop offset="55%" stopColor={p.ribbonB[1]} stopOpacity="0.62" />
            <stop offset="100%" stopColor={p.ribbonB[2]} stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id={`ws-rc-${preset}`} x1="0%" y1="100%" x2="100%" y2="10%">
            <stop offset="0%" stopColor={p.ribbonC[0]} stopOpacity="0.76" />
            <stop offset="50%" stopColor={p.ribbonC[1]} stopOpacity="0.55" />
            <stop offset="100%" stopColor={p.ribbonC[2]} stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id={`ws-hi-${preset}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={p.crest} stopOpacity="0.42" />
            <stop offset="50%" stopColor={p.crest} stopOpacity="0.20" />
            <stop offset="100%" stopColor={p.crest} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill={`url(#ws-g1-${preset})`} />
        <rect width="1920" height="1080" fill={`url(#ws-g2-${preset})`} />

        <path
          d="M -120 790 C 260 440, 620 260, 1020 430 C 1360 575, 1650 380, 2060 140 L 2060 1160 L -120 1160 Z"
          fill={`url(#ws-rb-${preset})`}
          opacity="0.55"
        />
        <path
          d="M 160 1120 C 420 690, 740 420, 1180 480 C 1540 530, 1740 760, 2020 620 L 2020 1160 Z"
          fill={`url(#ws-ra-${preset})`}
          opacity="0.72"
        />
        <path
          d="M 380 1140 C 620 790, 880 560, 1260 630 C 1520 680, 1720 880, 1980 810 L 1980 1160 Z"
          fill={`url(#ws-rc-${preset})`}
          opacity="0.68"
        />

        <path
          d="M -80 760 C 310 410, 670 250, 1060 415 C 1410 562, 1680 370, 2040 130"
          fill="none"
          stroke={`url(#ws-hi-${preset})`}
          strokeWidth="3"
        />
        <path
          d="M 180 1100 C 450 675, 760 415, 1190 475 C 1540 524, 1740 748, 2010 612"
          fill="none"
          stroke={`url(#ws-hi-${preset})`}
          strokeWidth="2.5"
        />

        <circle
          cx="1460"
          cy="260"
          r="340"
          fill="none"
          stroke="rgba(224, 242, 254, 0.08)"
          strokeWidth="1.5"
        />
        <circle
          cx="1460"
          cy="260"
          r="520"
          fill="none"
          stroke="rgba(224, 242, 254, 0.05)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
