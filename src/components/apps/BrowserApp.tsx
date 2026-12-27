import React from 'react';
import { Img, staticFile } from 'remotion';
import { BROWSER_CHROME_METRICS } from '../../engine/layout';
import { clamp, easeOutCubic, lerp } from '../../engine/prng';
import { getPalette, theme, type ColorMode } from '../../theme';
import { TextCaret } from '../TextCaret';
import { AppIcon, CloseGlyph } from '../icons/Icons';

export interface BrowserTabStripProps {
  title: string;
  isLoading: boolean;
  isLoaded: boolean;
  frame: number;
  fps: number;
  colorMode?: ColorMode;
}

/**
 * Integrated Windows 11 Fluent tab strip that sits inside the Window's 40px Mica title bar.
 */
export const BrowserTabStrip: React.FC<BrowserTabStripProps> = ({
  title,
  isLoading,
  isLoaded,
  frame,
  fps,
  colorMode = 'light',
}) => {
  const c = getPalette(colorMode);
  const spinAngle = ((frame / Math.max(1, fps)) * 360 * 1.4) % 360;
  const activeTabBg = colorMode === 'dark' ? '#2B2E36' : '#F9FAFC';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 6,
        height: '100%',
        paddingTop: 6,
        boxSizing: 'border-box',
      }}
    >
      {/* Active rounded tab seamlessly joined to toolbar */}
      <div
        style={{
          width: 244,
          height: 34,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          backgroundColor: activeTabBg,
          boxShadow:
            colorMode === 'dark'
              ? 'inset 0 1px 0 rgba(255,255,255,0.08)'
              : '0 -1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)',
          padding: '0 12px',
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
          {isLoading ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              style={{ transform: `rotate(${spinAngle}deg)`, flexShrink: 0 }}
            >
              <circle cx="8" cy="8" r="5.5" stroke={c.divider} strokeWidth="1.8" />
              <path
                d="M8 2.5A5.5 5.5 0 0 1 13.5 8"
                stroke={c.accent}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <AppIcon id={isLoaded ? 'spark' : 'browser'} size={15} />
          )}

          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: c.textPrimary,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </span>
        </div>

        <div
          style={{
            width: 18,
            height: 18,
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

      {/* New Tab (+) button */}
      <div
        style={{
          width: 28,
          height: 28,
          marginBottom: 3,
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path
            d="M6 1.5V10.5M1.5 6H10.5"
            stroke={c.textSecondary}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export interface BrowserAppProps {
  /** Current text inside the address bar */
  urlText: string;
  /** Whether the address bar is focused */
  addressBarFocused: boolean;
  /** Whether the text caret is visible */
  caretVisible: boolean;
  /** Page load progress in [0, 1] (0 = New Tab, 0..1 = loading, 1 = loaded) */
  loadProgress: number;
  /** Current frame for spinning reload indicator (zero CSS animation) */
  frame: number;
  fps: number;
  colorMode?: ColorMode;
  hoveredTarget?: string | null;
  /** Optional captured real website screenshot (e.g. from `npm run capture`) with smooth scrollY */
  capturedPage?: {
    src: string;
    scrollY?: number;
  };
}

/**
 * Pure vector/DOM Windows 11-style Fluent browser toolbar + New Tab + loaded web page.
 * Sharp at any zoom level at 4K. Supports both Light and Dark Fluent 2 modes.
 */
export const BrowserApp: React.FC<BrowserAppProps> = ({
  urlText,
  addressBarFocused,
  caretVisible,
  loadProgress,
  frame,
  fps,
  colorMode = 'light',
  hoveredTarget = null,
  capturedPage,
}) => {
  const c = getPalette(colorMode);
  const isDark = colorMode === 'dark';
  const isLoading = loadProgress > 0 && loadProgress < 1;
  const isLoaded = loadProgress >= 0.72;
  const pageReveal = isLoaded
    ? easeOutCubic(clamp((loadProgress - 0.72) / 0.28))
    : 0;

  const spinAngle = ((frame / Math.max(1, fps)) * 360 * 1.4) % 360;
  const { toolbarHeight, addressBarHeight } = BROWSER_CHROME_METRICS;
  const toolbarBg = isDark ? '#2B2E36' : '#F9FAFC';
  const omniboxIdleBg = isDark ? '#1E2027' : '#EEF2F7';

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: c.windowContentBg,
      }}
    >
      {/* Fluent Navigation & Address Toolbar */}
      <div
        style={{
          position: 'relative',
          height: toolbarHeight,
          minHeight: toolbarHeight,
          backgroundColor: toolbarBg,
          borderBottom: `1px solid ${c.divider}`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 10px',
          boxSizing: 'border-box',
        }}
      >
        {/* Back / Forward / Reload buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, width: 94 }}>
          <div
            style={{
              width: 30,
              height: 28,
              borderRadius: theme.radii.sm,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke={isLoaded ? c.textPrimary : c.textMuted}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            style={{
              width: 30,
              height: 28,
              borderRadius: theme.radii.sm,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke={c.textMuted}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            style={{
              width: 30,
              height: 28,
              borderRadius: theme.radii.sm,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isLoading ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                style={{ transform: `rotate(${spinAngle}deg)` }}
              >
                <circle cx="8" cy="8" r="5.5" stroke={c.divider} strokeWidth="1.8" />
                <path
                  d="M8 2.5A5.5 5.5 0 0 1 13.5 8"
                  stroke={c.accent}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M12.8 8A4.8 4.8 0 1 1 11.4 4.6"
                  stroke={c.textPrimary}
                  strokeWidth="1.45"
                  strokeLinecap="round"
                />
                <path
                  d="M11.6 2.5V5H9.1"
                  stroke={c.textPrimary}
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        </div>

        {/* Omnibox / Address Bar */}
        <div
          style={{
            flex: 1,
            height: addressBarHeight,
            borderRadius: 15,
            backgroundColor: addressBarFocused ? c.inputBg : omniboxIdleBg,
            border: addressBarFocused
              ? `2px solid ${c.accent}`
              : hoveredTarget === 'browser.addressBar'
                ? `1px solid ${c.windowBorder}`
                : `1px solid ${c.inputBorder}`,
            boxShadow: addressBarFocused
              ? `0 0 0 3px ${c.accentSoft}`
              : 'none',
            padding: '0 13px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              minWidth: 0,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              {isLoaded ? (
                <>
                  <rect
                    x="3.5"
                    y="7"
                    width="9"
                    height="6.5"
                    rx="1.5"
                    stroke={isDark ? '#34D399' : '#0F766E'}
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.5 7V5.2C5.5 3.8 6.6 2.8 8 2.8C9.4 2.8 10.5 3.8 10.5 5.2V7"
                    stroke={isDark ? '#34D399' : '#0F766E'}
                    strokeWidth="1.4"
                  />
                </>
              ) : (
                <>
                  <circle cx="8" cy="8" r="5.5" stroke={c.textSecondary} strokeWidth="1.3" />
                  <ellipse cx="8" cy="8" rx="2.5" ry="5.2" stroke={c.textSecondary} strokeWidth="1.15" />
                  <line x1="2.8" y1="8" x2="13.2" y2="8" stroke={c.textSecondary} strokeWidth="1.15" />
                </>
              )}
            </svg>

            <span
              style={{
                fontSize: 13,
                fontFamily: theme.fonts.ui,
                color: urlText ? c.textPrimary : c.textMuted,
                display: 'flex',
                alignItems: 'center',
                whiteSpace: 'pre',
              }}
            >
              {urlText ||
                (addressBarFocused ? '' : 'Search or enter web address')}
              <TextCaret visible={caretVisible} height={16} color={c.accent} />
            </span>
          </div>

          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 2.4L9.7 5.8L13.5 6.3L10.7 9L11.4 12.8L8 11L4.6 12.8L5.3 9L2.5 6.3L6.3 5.8L8 2.4Z"
              stroke={c.textSecondary}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Right toolbar controls & profile avatar */}
        <div
          style={{
            width: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 10,
            paddingRight: 4,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontSize: 11,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            A
          </div>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <circle cx="3" cy="8" r="1.2" fill={c.textSecondary} />
            <circle cx="8" cy="8" r="1.2" fill={c.textSecondary} />
            <circle cx="13" cy="8" r="1.2" fill={c.textSecondary} />
          </svg>
        </div>

        {/* Loading progress bar */}
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: 2.5,
              width: `${clamp(loadProgress, 0, 1) * 100}%`,
              background: `linear-gradient(90deg, #38BDF8 0%, ${c.accent} 100%)`,
            }}
          />
        )}
      </div>

      {/* Browser Viewport */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: isDark ? '#14171F' : '#FFFFFF',
        }}
      >
        {/* New Tab start page */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: isDark
              ? 'linear-gradient(180deg, #1B1F2A 0%, #14171F 100%)'
              : 'linear-gradient(180deg, #F8FAFC 0%, #EFF4FA 100%)',
            opacity: 1 - pageReveal,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <AppIcon id="browser" size={34} />
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: c.textPrimary,
                letterSpacing: '-0.02em',
              }}
            >
              Start Page
            </span>
          </div>

          <div
            style={{
              width: 480,
              height: 44,
              borderRadius: theme.radii.pill,
              backgroundColor: c.inputBg,
              border: `1px solid ${c.divider}`,
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              color: c.textMuted,
              fontSize: theme.fontSizes.base,
              boxSizing: 'border-box',
            }}
          >
            Search the web or type a URL...
          </div>

          <div style={{ display: 'flex', gap: 18, marginTop: 28 }}>
            {[
              { id: 'spark' as const, label: 'WinScene' },
              { id: 'code' as const, label: 'Docs' },
              { id: 'notes' as const, label: 'Changelog' },
              { id: 'files' as const, label: 'Assets' },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  width: 78,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: c.inputBg,
                    border: `1px solid ${c.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <AppIcon id={item.id} size={22} />
                </div>
                <span
                  style={{
                    fontSize: theme.fontSizes.xs,
                    color: c.textSecondary,
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Loaded web page: either real captured site or built-in vector winscene.dev */}
        {pageReveal > 0.005 && capturedPage ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              opacity: pageReveal,
              backgroundColor: isDark ? '#0F131C' : '#FFFFFF',
            }}
          >
            <Img
              src={staticFile(capturedPage.src)}
              style={{
                width: '100%',
                display: 'block',
                transform: `translateY(${-(capturedPage.scrollY ?? 0)}px)`,
              }}
            />
          </div>
        ) : pageReveal > 0.005 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: isDark
                ? 'radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.14), transparent 45%), linear-gradient(180deg, #0F131C 0%, #151A26 100%)'
                : 'radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.14), transparent 45%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
              opacity: pageReveal,
              transform: `translateY(${lerp(16, 0, pageReveal)}px)`,
              display: 'flex',
              flexDirection: 'column',
              padding: '24px 48px 34px',
              boxSizing: 'border-box',
            }}
          >
            {/* Site Navbar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: 20,
                borderBottom: `1px solid ${c.divider}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <AppIcon id="spark" size={24} />
                <span
                  style={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: c.textPrimary,
                    letterSpacing: '-0.02em',
                  }}
                >
                  winscene.dev
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  fontSize: theme.fontSizes.sm,
                  fontWeight: 500,
                  color: c.textSecondary,
                }}
              >
                <span>Timeline API</span>
                <span>Components</span>
                <span>4K Export</span>
                <span
                  style={{
                    padding: '7px 14px',
                    borderRadius: theme.radii.sm,
                    backgroundColor: c.accent,
                    color: c.accentText,
                    fontWeight: 600,
                  }}
                >
                  Get Started
                </span>
              </div>
            </div>

            {/* Hero split */}
            <div
              style={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: '1.15fr 0.85fr',
                gap: 36,
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '5px 12px',
                    borderRadius: theme.radii.pill,
                    backgroundColor: c.accentSoft,
                    color: c.accent,
                    fontSize: theme.fontSizes.xs,
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  ● Built with Remotion + TypeScript
                </div>

                <h1
                  style={{
                    margin: 0,
                    fontSize: 38,
                    fontWeight: 700,
                    color: c.textPrimary,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.12,
                  }}
                >
                  Scripted 4K desktop demos, zero screen recording.
                </h1>

                <p
                  style={{
                    marginTop: 14,
                    marginBottom: 24,
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: c.textSecondary,
                  }}
                >
                  Target every button, menu, and input by name. Render razor-sharp
                  16:9 and 9:16 product videos with natural curved cursor motion
                  and seeded human typing.
                </p>

                <div style={{ display: 'flex', gap: 12 }}>
                  <div
                    style={{
                      padding: '11px 20px',
                      borderRadius: theme.radii.md,
                      backgroundColor: c.accent,
                      color: c.accentText,
                      fontSize: theme.fontSizes.base,
                      fontWeight: 600,
                      boxShadow: '0 6px 18px rgba(0, 103, 192, 0.25)',
                    }}
                  >
                    Render 4K Demo
                  </div>
                  <div
                    style={{
                      padding: '11px 20px',
                      borderRadius: theme.radii.md,
                      backgroundColor: c.inputBg,
                      color: c.textPrimary,
                      border: `1px solid ${c.windowBorder}`,
                      fontSize: theme.fontSizes.base,
                      fontWeight: 600,
                    }}
                  >
                    View Timeline API
                  </div>
                </div>
              </div>

              {/* Crisp code card */}
              <div
                style={{
                  borderRadius: 10,
                  backgroundColor: '#0B1120',
                  padding: '20px 22px',
                  boxShadow: '0 20px 44px rgba(0, 0, 0, 0.28)',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  fontFamily: theme.fonts.mono,
                  fontSize: 12.5,
                  lineHeight: 1.75,
                  color: '#E2E8F0',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    marginBottom: 14,
                    color: '#94A3B8',
                    fontSize: 11,
                  }}
                >
                  <span style={{ color: '#38BDF8' }}>●</span>
                  <span>browserDemo.ts</span>
                </div>
                <div>
                  <span style={{ color: '#94A3B8' }}>// Declarative named targets</span>
                </div>
                <div>
                  <span style={{ color: '#38BDF8' }}>moveTo</span>(
                  <span style={{ color: '#A5F3FC' }}>'taskbar.start'</span>),
                </div>
                <div>
                  <span style={{ color: '#38BDF8' }}>click</span>(
                  <span style={{ color: '#A5F3FC' }}>'taskbar.start'</span>),
                </div>
                <div>
                  <span style={{ color: '#38BDF8' }}>click</span>(
                  <span style={{ color: '#A5F3FC' }}>'start.app.browser'</span>),
                </div>
                <div>
                  <span style={{ color: '#38BDF8' }}>type</span>(
                  <span style={{ color: '#A5F3FC' }}>'browser.addressBar'</span>,{' '}
                  <span style={{ color: '#86EFAC' }}>'https://winscene.dev'</span>),
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
