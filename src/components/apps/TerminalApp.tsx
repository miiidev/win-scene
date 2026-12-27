import React from 'react';
import { getPalette, theme, type ColorMode } from '../../theme';
import { TextCaret } from '../TextCaret';
import { CloseGlyph } from '../icons/Icons';

export type TerminalLineTone =
  | 'default'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warn';

export interface TerminalOutputLine {
  text: string;
  tone?: TerminalLineTone;
}

export interface TerminalSpinner {
  label: string;
  active: boolean;
}

export interface TerminalTabStripProps {
  title?: string;
  colorMode?: ColorMode;
}

export interface TerminalAppProps {
  promptDir?: string;
  commandText: string;
  caretVisible?: boolean;
  outputLines?: TerminalOutputLine[];
  streamingText?: string;
  spinner?: TerminalSpinner;
  frame: number;
  fps: number;
  colorMode?: ColorMode;
}

const BRAILLE_SPINNER_FRAMES = [
  '⠋',
  '⠙',
  '⠹',
  '⠸',
  '⠼',
  '⠴',
  '⠦',
  '⠧',
  '⠇',
  '⠏',
] as const;

const PowerShellIcon: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <rect x="1" y="2" width="14" height="12" rx="2.2" fill="#012456" />
    <rect
      x="1.4"
      y="2.4"
      width="13.2"
      height="11.2"
      rx="1.8"
      stroke="#38BDF8"
      strokeOpacity="0.45"
      strokeWidth="0.8"
    />
    <path
      d="M4.3 5.5L7.5 8L4.3 10.5"
      stroke="#FFFFFF"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="8.4"
      y1="10.5"
      x2="11.8"
      y2="10.5"
      stroke="#60CDFF"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  </svg>
);

const PlusGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
    <path
      d="M6 1.75V10.25M1.75 6H10.25"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const ChevronDownGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path
      d="M2.5 3.75L5 6.25L7.5 3.75"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function getTerminalSurface(colorMode: ColorMode) {
  if (colorMode === 'dark') {
    return {
      canvasBg: '#0C0C0C',
      canvasAccentBg: '#14171F',
      tabBg: '#0C0C0C',
      tabBorder: 'rgba(255, 255, 255, 0.08)',
      promptPrefix: '#60CDFF',
      promptPath: '#E5E7EB',
      promptArrow: '#60CDFF',
      commandText: '#F8FAFC',
      caretColor: '#60CDFF',
      headerText: 'rgba(203, 213, 225, 0.56)',
      tones: {
        default: '#E5E7EB',
        muted: '#8B949E',
        accent: '#60CDFF',
        success: '#4ADE80',
        warn: '#FBBF24',
      } as Record<TerminalLineTone, string>,
      streamBg: 'rgba(96, 205, 255, 0.05)',
      streamBorder: 'rgba(96, 205, 255, 0.22)',
      streamText: '#E2E8F0',
      spinnerGlyph: '#60CDFF',
      spinnerLabel: '#CBD5E1',
      scrollbarTrack: 'rgba(255, 255, 255, 0.03)',
      scrollbarThumb: 'rgba(255, 255, 255, 0.16)',
    };
  }

  return {
    canvasBg: '#F9FAFC',
    canvasAccentBg: '#F3F6FA',
    tabBg: '#F9FAFC',
    tabBorder: 'rgba(0, 0, 0, 0.08)',
    promptPrefix: '#0067C0',
    promptPath: '#1E293B',
    promptArrow: '#0067C0',
    commandText: '#0F172A',
    caretColor: '#0067C0',
    headerText: 'rgba(51, 65, 85, 0.62)',
    tones: {
      default: '#1E293B',
      muted: '#64748B',
      accent: '#0067C0',
      success: '#15803D',
      warn: '#B45309',
    } as Record<TerminalLineTone, string>,
    streamBg: 'rgba(0, 103, 192, 0.045)',
    streamBorder: 'rgba(0, 103, 192, 0.20)',
    streamText: '#1E293B',
    spinnerGlyph: '#0067C0',
    spinnerLabel: '#334155',
    scrollbarTrack: 'rgba(0, 0, 0, 0.03)',
    scrollbarThumb: 'rgba(0, 0, 0, 0.16)',
  };
}

/**
 * Integrated Windows 11 Terminal tab strip for `<Window titleBarContent={...} seamlessTitleBar />`.
 */
export const TerminalTabStrip: React.FC<TerminalTabStripProps> = ({
  title = 'Windows PowerShell',
  colorMode = 'dark',
}) => {
  const c = getPalette(colorMode);
  const surface = getTerminalSurface(colorMode);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 4,
        height: '100%',
        paddingTop: 6,
        boxSizing: 'border-box',
        fontFamily: theme.fonts.ui,
      }}
    >
      {/* Active rounded Windows Terminal tab */}
      <div
        style={{
          width: 236,
          height: 34,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          backgroundColor: surface.tabBg,
          boxShadow:
            colorMode === 'dark'
              ? `inset 0 1px 0 ${surface.tabBorder}`
              : '0 -1px 4px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
          padding: '0 10px 0 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minWidth: 0,
          }}
        >
          <PowerShellIcon size={15} />
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: c.textPrimary,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              letterSpacing: '-0.005em',
            }}
          >
            {title}
          </span>
        </div>

        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <CloseGlyph color={c.textSecondary} />
        </div>
      </div>

      {/* Windows Terminal split New Tab (+) + Profile dropdown */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 28,
          marginBottom: 3,
          borderRadius: 5,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
          }}
        >
          <PlusGlyph color={c.textSecondary} />
        </div>
        <div
          style={{
            width: 1,
            height: 14,
            backgroundColor: c.divider,
          }}
        />
        <div
          style={{
            width: 22,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
          }}
        >
          <ChevronDownGlyph color={c.textSecondary} />
        </div>
      </div>
    </div>
  );
};

/**
 * Pixel-faithful Windows 11 Terminal (PowerShell) surface.
 * 100% frame-driven, zero CSS transitions, Light & Dark mode support.
 */
export const TerminalApp: React.FC<TerminalAppProps> = ({
  promptDir = 'D:\\projects\\win-scene',
  commandText,
  caretVisible = true,
  outputLines = [],
  streamingText,
  spinner,
  frame,
  fps,
  colorMode = 'dark',
}) => {
  const surface = getTerminalSurface(colorMode);
  const safeFps = Math.max(1, fps);
  const spinnerIndex =
    Math.floor((Math.max(0, frame) / safeFps) * 10) %
    BRAILLE_SPINNER_FRAMES.length;
  const spinnerChar = BRAILLE_SPINNER_FRAMES[spinnerIndex];

  const hasOutputLines = outputLines.length > 0;
  const hasStreaming = Boolean(streamingText && streamingText.length > 0);
  const isSpinning = Boolean(spinner?.active);
  const hasAnyOutput = hasOutputLines || hasStreaming || isSpinning;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(180deg, ${surface.canvasBg} 0%, ${surface.canvasAccentBg} 100%)`,
        fontFamily: theme.fonts.mono,
        fontSize: 13.5,
        lineHeight: 1.58,
        color: surface.tones.default,
        position: 'relative',
        display: 'flex',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Main console viewport */}
      <div
        style={{
          flex: 1,
          padding: '16px 20px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {/* Subtle authentic PowerShell banner */}
        <div
          style={{
            color: surface.headerText,
            fontSize: 12,
            lineHeight: 1.45,
            marginBottom: 12,
          }}
        >
          <div>WinScene Shell v1.0</div>
          <div>TypeScript &amp; Remotion CLI — ready.</div>
        </div>

        {/* Active command prompt line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          <span style={{ color: surface.promptPrefix, fontWeight: 500 }}>
            PS{' '}
          </span>
          <span style={{ color: surface.promptPath }}>{promptDir}</span>
          <span style={{ color: surface.promptArrow, fontWeight: 500 }}>
            {'>'}{' '}
          </span>
          <span style={{ color: surface.commandText }}>{commandText}</span>
          {!hasAnyOutput && (
            <TextCaret
              visible={caretVisible}
              height={16}
              color={surface.caretColor}
            />
          )}
        </div>

        {/* Structured output lines */}
        {hasOutputLines && (
          <div
            style={{
              marginTop: 8,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {outputLines.map((line, index) => {
              const tone: TerminalLineTone = line.tone ?? 'default';
              return (
                <div
                  key={`${index}-${line.text.slice(0, 16)}`}
                  style={{
                    color: surface.tones[tone],
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    minHeight: '1.58em',
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        )}

        {/* Frame-driven Braille spinner line */}
        {isSpinning && spinner && (
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
            }}
          >
            <span
              style={{
                color: surface.spinnerGlyph,
                fontSize: 15,
                lineHeight: 1,
                fontWeight: 500,
                width: 14,
                display: 'inline-block',
                textAlign: 'center',
              }}
            >
              {spinnerChar}
            </span>
            <span style={{ color: surface.spinnerLabel }}>{spinner.label}</span>
          </div>
        )}

        {/* Live word-by-word streamed output block */}
        {hasStreaming && (
          <div
            style={{
              marginTop: 10,
              padding: '10px 14px',
              borderRadius: 6,
              backgroundColor: surface.streamBg,
              borderLeft: `2px solid ${surface.streamBorder}`,
              color: surface.streamText,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: 1.62,
            }}
          >
            {streamingText}
            {!isSpinning && (
              <TextCaret
                visible={caretVisible}
                height={15}
                color={surface.caretColor}
              />
            )}
          </div>
        )}
      </div>

      {/* Crisp Windows Terminal scrollbar rail */}
      <div
        style={{
          width: 10,
          height: '100%',
          backgroundColor: surface.scrollbarTrack,
          display: 'flex',
          justifyContent: 'center',
          padding: '8px 0',
          boxSizing: 'border-box',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 4,
            height: 76,
            borderRadius: 9999,
            backgroundColor: surface.scrollbarThumb,
          }}
        />
      </div>
    </div>
  );
};
