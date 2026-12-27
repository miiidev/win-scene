import React from 'react';
import { Img } from 'remotion';
import type { AppIconId } from '../../engine/types';
import { getLocalIconUrl } from '../../theme';

export type ExtendedIconId =
  | AppIconId
  | 'terminal'
  | 'code'
  | 'settings'
  | 'mail'
  | 'calendar'
  | 'photos'
  | 'music'
  | 'docs';

export const MinimizeGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <line
      x1="1"
      y1="5"
      x2="9"
      y2="5"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const MaximizeGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <rect
      x="1.2"
      y="1.2"
      width="7.6"
      height="7.6"
      rx="1.2"
      stroke={color}
      strokeWidth="1.2"
    />
  </svg>
);

export const RestoreGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <rect
      x="1.2"
      y="2.8"
      width="6"
      height="6"
      rx="1"
      stroke={color}
      strokeWidth="1.15"
    />
    <path
      d="M3.2 2.8V2C3.2 1.45 3.65 1 4.2 1H8C8.55 1 9 1.45 9 2V5.8C9 6.35 8.55 6.8 8 6.8H7.2"
      stroke={color}
      strokeWidth="1.15"
    />
  </svg>
);

export const CloseGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path
      d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Original geometric Start launcher mark (not a Microsoft logo).
 */
export const StartLauncherIcon: React.FC<{ size?: number }> = ({
  size = 24,
}) => {
  const customStart = getLocalIconUrl('start');
  if (customStart) {
    return (
      <Img
        src={customStart}
        style={{ width: size, height: size, objectFit: 'contain' }}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="ws-start-a" x1="2" y1="2" x2="22" y2="22">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="ws-start-b" x1="2" y1="2" x2="22" y2="22">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="8.5" height="8.5" rx="2.8" fill="url(#ws-start-a)" />
      <rect x="13" y="2.5" width="8.5" height="8.5" rx="2.8" fill="url(#ws-start-b)" opacity="0.88" />
      <rect x="2.5" y="13" width="8.5" height="8.5" rx="2.8" fill="url(#ws-start-b)" opacity="0.82" />
      <circle cx="17.25" cy="17.25" r="4.25" fill="url(#ws-start-a)" />
    </svg>
  );
};

export const SearchGlyph: React.FC<{ color?: string; size?: number }> = ({
  color = '#475569',
  size = 15,
}) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.8" stroke={color} strokeWidth="1.5" />
    <path
      d="M10.7 10.7L14 14"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const WifiGlyph: React.FC<{ color?: string }> = ({
  color = '#1E293B',
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M2.2 6.2C5.4 3.4 10.6 3.4 13.8 6.2"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M4.5 8.7C6.4 7 9.6 7 11.5 8.7"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <circle cx="8" cy="11.8" r="1.25" fill={color} />
  </svg>
);

export const VolumeGlyph: React.FC<{ color?: string }> = ({
  color = '#1E293B',
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 6.2H5.6L8.8 3.6V12.4L5.6 9.8H3C2.45 9.8 2 9.35 2 8.8V7.2C2 6.65 2.45 6.2 3 6.2Z"
      stroke={color}
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path
      d="M11.2 5.8C12.2 6.9 12.2 9.1 11.2 10.2"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M13 4.3C14.6 6.2 14.6 9.8 13 11.7"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </svg>
);

export const BatteryGlyph: React.FC<{ color?: string }> = ({
  color = '#1E293B',
}) => (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
    <rect
      x="1.5"
      y="4.2"
      width="13"
      height="7.6"
      rx="1.6"
      stroke={color}
      strokeWidth="1.25"
    />
    <rect x="3.2" y="5.9" width="8.6" height="4.2" rx="0.7" fill={color} />
    <rect x="15.3" y="6.4" width="1.5" height="3.2" rx="0.6" fill={color} />
  </svg>
);

export const ChevronUpGlyph: React.FC<{ color?: string }> = ({
  color = '#475569',
}) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      d="M3 7.5L6 4.5L9 7.5"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PowerGlyph: React.FC<{ color?: string }> = ({
  color = '#334155',
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 2.2V7.2"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M4.8 4.4C3.3 5.4 2.5 7.2 2.9 9.1C3.4 11.7 5.7 13.5 8.3 13.4C11.1 13.3 13.2 11 13.2 8.2C13.2 6.6 12.4 5.2 11.2 4.4"
      stroke={color}
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Original stand-in application icons (zero Microsoft/Google/third-party logos).
 */
export const AppIcon: React.FC<{ id: ExtendedIconId; size?: number }> = ({
  id,
  size = 20,
}) => {
  const customIcon = getLocalIconUrl(id);
  if (customIcon) {
    return (
      <Img
        src={customIcon}
        style={{ width: size, height: size, objectFit: 'contain' }}
      />
    );
  }
  switch (id) {
    case 'browser':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="ws-ic-browser" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill="url(#ws-ic-browser)" />
          <ellipse
            cx="12"
            cy="12"
            rx="4.6"
            ry="9.2"
            stroke="#E0F2FE"
            strokeWidth="1.4"
          />
          <line
            x1="2.8"
            y1="12"
            x2="21.2"
            y2="12"
            stroke="#E0F2FE"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case 'files':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 7C3 5.9 3.9 5 5 5H9.6L11.4 7H19C20.1 7 21 7.9 21 9V17.5C21 18.6 20.1 19.5 19 19.5H5C3.9 19.5 3 18.6 3 17.5V7Z"
            fill="#F59E0B"
          />
          <path
            d="M3 10.2H21V17.5C21 18.6 20.1 19.5 19 19.5H5C3.9 19.5 3 18.6 3 17.5V10.2Z"
            fill="#FBBF24"
          />
        </svg>
      );

    case 'notes':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="3" width="16" height="18" rx="3.2" fill="#0EA5E9" />
          <line x1="8" y1="9" x2="16" y2="9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="13" x2="14.5" y2="13" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="17" x2="12" y2="17" stroke="#BAE6FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'terminal':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#1E293B" />
          <path
            d="M7 9.5L10.5 12L7 14.5"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="12.5"
            y1="14.5"
            x2="17"
            y2="14.5"
            stroke="#E2E8F0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'code':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#4F46E5" />
          <path
            d="M9.5 8.5L6 12L9.5 15.5M14.5 8.5L18 12L14.5 15.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'settings':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" fill="#64748B" />
          <circle cx="12" cy="12" r="5" fill="#CBD5E1" />
          <circle cx="12" cy="12" r="2.5" fill="#334155" />
        </svg>
      );

    case 'mail':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="5" width="19" height="14" rx="3" fill="#0284C7" />
          <path
            d="M4 7L12 12.8L20 7"
            stroke="#E0F2FE"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4.5" width="18" height="16.5" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M3 7.5C3 5.84 4.34 4.5 6 4.5H18C19.66 4.5 21 5.84 21 7.5V9.5H3V7.5Z" fill="#EF4444" />
          <rect x="7" y="12.5" width="3.5" height="3.5" rx="0.8" fill="#3B82F6" />
          <rect x="13" y="12.5" width="3.5" height="3.5" rx="0.8" fill="#CBD5E1" />
        </svg>
      );

    case 'photos':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#14B8A6" />
          <circle cx="8.5" cy="9" r="2" fill="#FEF08A" />
          <path d="M4 18L10 12L14 15.5L17 13L20.5 18H4Z" fill="#0F766E" />
        </svg>
      );

    case 'music':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#EC4899" />
          <path
            d="M10 16V8.5L16.5 7V14.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="16" r="2" fill="#FFFFFF" />
          <circle cx="15" cy="14.5" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'docs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="2.5" width="16" height="19" rx="3" fill="#2563EB" />
          <line x1="8" y1="8.5" x2="16" y2="8.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="8" y1="12" x2="16" y2="12" stroke="#BFDBFE" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="8" y1="15.5" x2="13" y2="15.5" stroke="#BFDBFE" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'spark':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="ws-ic-spark" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#ws-ic-spark)" />
          <path
            d="M12 6.5L13.7 10.3L17.5 12L13.7 13.7L12 17.5L10.3 13.7L6.5 12L10.3 10.3L12 6.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
};
