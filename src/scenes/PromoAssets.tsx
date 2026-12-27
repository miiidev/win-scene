import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Pointer } from '../components/Pointer';
import { StartMenu } from '../components/StartMenu';
import { Taskbar } from '../components/Taskbar';
import { Wallpaper } from '../components/Wallpaper';
import { Window } from '../components/Window';
import { BrowserApp, BrowserTabStrip } from '../components/apps/BrowserApp';
import { theme } from '../theme';

/**
 * 2x2 four-moment showcase grid (1920x1080) for docs/demo.jpg.
 * Uses 100% original vector wallpapers & icons so it is safe to commit publicly.
 */
export const PromoHeroGrid: React.FC = () => {
  const tileStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
  };

  const badgeStyle: React.CSSProperties = {
    position: 'absolute',
    left: 16,
    top: 16,
    zIndex: 9000,
    padding: '6px 12px',
    borderRadius: 999,
    backgroundColor: 'rgba(10, 16, 32, 0.78)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.01em',
    backdropFilter: 'blur(12px)',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060A14',
        padding: 20,
        boxSizing: 'border-box',
        fontFamily: theme.fonts.ui,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        gap: 20,
      }}
    >
      {/* Panel 1: Dark Mode Start Menu + Taskbar */}
      <div style={tileStyle}>
        <div style={badgeStyle}>1 · Fluent 2 Start Menu &amp; Taskbar (Dark)</div>
        <Wallpaper preset="midnight" forceOriginal />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform: 'translate(-220px, -110px) scale(0.72)',
          }}
        >
          <StartMenu
            openProgress={1}
            hoveredTarget="start.app.browser"
            colorMode="dark"
          />
          <Taskbar
            startMenuOpen
            hoveredTarget="start.app.browser"
            colorMode="dark"
          />
          <Pointer
            state={{
              x: 724,
              y: 500,
              kind: 'pointer',
              press: 0,
              hoveredTarget: 'start.app.browser',
              pressedTarget: null,
              activeRipples: [],
            }}
          />
        </div>
      </div>

      {/* Panel 2: 4K Zoomed Seeded Human Typing */}
      <div style={tileStyle}>
        <div style={badgeStyle}>2 · Sharp 4K Zoom &amp; Seeded Human Typing</div>
        <Wallpaper preset="cobalt" forceOriginal />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform: 'translate(-235px, -30px) scale(1.22)',
          }}
        >
          <Window
            id="browser"
            title="New Tab"
            appIcon="browser"
            rect={{ x: 240, y: 78, width: 1440, height: 876 }}
            focused
            colorMode="light"
            seamlessTitleBar
            titleBarContent={
              <BrowserTabStrip
                title="New Tab"
                isLoading={false}
                isLoaded={false}
                frame={0}
                fps={60}
                colorMode="light"
              />
            }
          >
            <BrowserApp
              urlText="https://winscene.dev"
              addressBarFocused
              caretVisible
              loadProgress={0}
              frame={0}
              fps={60}
              colorMode="light"
            />
          </Window>
          <Pointer
            state={{
              x: 562,
              y: 138,
              kind: 'text',
              press: 0,
              hoveredTarget: 'browser.addressBar',
              pressedTarget: null,
              activeRipples: [],
            }}
          />
        </div>
      </div>

      {/* Panel 3: Loaded Integrated-Tab Browser (Light Mode) */}
      <div style={tileStyle}>
        <div style={badgeStyle}>3 · Integrated-Tab Browser &amp; 3D Camera</div>
        <Wallpaper preset="cobalt" forceOriginal />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform: 'translate(2px, 0px) scale(0.485)',
          }}
        >
          <Window
            id="browser"
            title="WinScene — 4K Desktop Demos"
            appIcon="browser"
            rect={{ x: 240, y: 68, width: 1440, height: 876 }}
            focused
            colorMode="light"
            seamlessTitleBar
            titleBarContent={
              <BrowserTabStrip
                title="WinScene — 4K Desktop Demos"
                isLoading={false}
                isLoaded
                frame={0}
                fps={60}
                colorMode="light"
              />
            }
          >
            <BrowserApp
              urlText="https://winscene.dev"
              addressBarFocused={false}
              caretVisible={false}
              loadProgress={1}
              frame={0}
              fps={60}
              colorMode="light"
            />
          </Window>
          <Taskbar
            runningApps={['browser']}
            focusedApp="browser"
            colorMode="light"
          />
        </div>
      </div>

      {/* Panel 4: Dark Mode Loaded Browser + 9:16 Vertical Framing */}
      <div style={tileStyle}>
        <div style={badgeStyle}>4 · Dark Mode + 16:9 &amp; 9:16 Ready</div>
        <Wallpaper preset="emerald" forceOriginal />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            transformOrigin: '0 0',
            transform: 'translate(2px, 0px) scale(0.485)',
          }}
        >
          <Window
            id="browser"
            title="WinScene — 4K Desktop Demos"
            appIcon="browser"
            rect={{ x: 240, y: 68, width: 1440, height: 876 }}
            focused
            colorMode="dark"
            seamlessTitleBar
            titleBarContent={
              <BrowserTabStrip
                title="WinScene — 4K Desktop Demos"
                isLoading={false}
                isLoaded
                frame={0}
                fps={60}
                colorMode="dark"
              />
            }
          >
            <BrowserApp
              urlText="https://winscene.dev"
              addressBarFocused={false}
              caretVisible={false}
              loadProgress={1}
              frame={0}
              fps={60}
              colorMode="dark"
            />
          </Window>
          <Taskbar
            runningApps={['browser']}
            focusedApp="browser"
            colorMode="dark"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * GitHub Social Preview card (1280x640) for Settings -> Social preview.
 */
export const PromoSocialPreview: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070D1E',
        fontFamily: theme.fonts.ui,
        overflow: 'hidden',
      }}
    >
      <Wallpaper preset="midnight" forceOriginal />

      {/* Subtle dark vignette on left for crisp headline legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(95deg, rgba(6, 10, 22, 0.92) 0%, rgba(6, 10, 22, 0.72) 48%, rgba(6, 10, 22, 0.15) 100%)',
        }}
      />

      {/* Left copy */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: 0,
          bottom: 0,
          width: 560,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            alignSelf: 'flex-start',
            padding: '7px 14px',
            borderRadius: 999,
            backgroundColor: 'rgba(56, 189, 248, 0.16)',
            border: '1px solid rgba(56, 189, 248, 0.34)',
            color: '#7DD3FC',
            fontSize: 15,
            fontWeight: 600,
            marginBottom: 22,
          }}
        >
          Remotion + TypeScript · Open Source
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 72,
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: '-0.035em',
            lineHeight: 1.02,
          }}
        >
          WinScene
        </h1>

        <p
          style={{
            marginTop: 18,
            marginBottom: 30,
            fontSize: 24,
            lineHeight: 1.4,
            color: 'rgba(226, 232, 240, 0.88)',
            fontWeight: 400,
          }}
        >
          Windows 11 rebuilt in code. Ship razor-sharp 4K product demos in 16:9
          &amp; 9:16—no screen recording.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {['Pure Vector 4K', 'Curved Pointer', 'Seeded Typing', 'Light & Dark'].map(
            (pill) => (
              <span
                key={pill}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#E2E8F0',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {pill}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Right tilted 3D live desktop preview */}
      <div
        style={{
          position: 'absolute',
          right: -130,
          top: 56,
          width: 760,
          height: 540,
          perspective: 1800,
          zIndex: 5,
        }}
      >
        <div
          style={{
            width: 1440,
            height: 876,
            transformOrigin: '0 0',
            transform: 'scale(0.56) rotateY(-12deg) rotateX(5deg)',
          }}
        >
          <Window
            id="browser"
            title="WinScene — 4K Desktop Demos"
            appIcon="browser"
            rect={{ x: 0, y: 0, width: 1440, height: 876 }}
            focused
            colorMode="dark"
            seamlessTitleBar
            titleBarContent={
              <BrowserTabStrip
                title="WinScene — 4K Desktop Demos"
                isLoading={false}
                isLoaded
                frame={0}
                fps={60}
                colorMode="dark"
              />
            }
          >
            <BrowserApp
              urlText="https://winscene.dev"
              addressBarFocused={false}
              caretVisible={false}
              loadProgress={1}
              frame={0}
              fps={60}
              colorMode="dark"
            />
          </Window>
        </div>
      </div>
    </AbsoluteFill>
  );
};
