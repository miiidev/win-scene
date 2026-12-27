import React from 'react';
import { getPalette, theme, type ColorMode } from '../../theme';
import { CloseGlyph, SearchGlyph } from '../icons/Icons';

export type ExplorerItemKind = 'folder' | 'code' | 'video' | 'doc' | 'image';

export interface ExplorerItem {
  id: string;
  name: string;
  kind: ExplorerItemKind;
  modified: string;
  size: string;
}

export interface ExplorerTabStripProps {
  title?: string;
  colorMode?: ColorMode;
}

export interface ExplorerAppProps {
  path: string[];
  items: ExplorerItem[];
  selectedId?: string | null;
  hoveredId?: string | null;
  colorMode?: ColorMode;
}

/* -------------------------------------------------------------------------- */
/* Crisp Fluent 2 Vector Icons                                                */
/* -------------------------------------------------------------------------- */

const FolderIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M2 5.2C2 4.26 2.76 3.5 3.7 3.5H7.65L9.25 5.2H16.3C17.24 5.2 18 5.96 18 6.9V14.8C18 15.74 17.24 16.5 16.3 16.5H3.7C2.76 16.5 2 15.74 2 14.8V5.2Z"
      fill="#E5A00D"
    />
    <path
      d="M2 7.6H18V14.8C18 15.74 17.24 16.5 16.3 16.5H3.7C2.76 16.5 2 15.74 2 14.8V7.6Z"
      fill="#FCD34D"
    />
    <path
      d="M2 7.6H18V8.4H2V7.6Z"
      fill="#FEF3C7"
      fillOpacity="0.55"
    />
  </svg>
);

const ItemKindIcon: React.FC<{ kind: ExplorerItemKind; size?: number }> = ({
  kind,
  size = 18,
}) => {
  switch (kind) {
    case 'folder':
      return <FolderIcon size={size} />;

    case 'code':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M4.5 2.5H12.2L15.8 6.1V16.5C15.8 17.22 15.22 17.8 14.5 17.8H4.5C3.78 17.8 3.2 17.22 3.2 16.5V3.8C3.2 3.08 3.78 2.5 4.5 2.5Z"
            fill="#1D4ED8"
          />
          <path d="M12.2 2.5V6.1H15.8L12.2 2.5Z" fill="#93C5FD" />
          <path
            d="M7.6 10.1L5.8 11.8L7.6 13.5M11.4 10.1L13.2 11.8L11.4 13.5"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'video':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" fill="#7C3AED" />
          <path d="M8.3 7.3L13.1 10L8.3 12.7V7.3Z" fill="#FFFFFF" />
        </svg>
      );

    case 'image':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" fill="#0D9488" />
          <circle cx="7.2" cy="7.6" r="1.4" fill="#FEF08A" />
          <path
            d="M4 14.8L8.2 10.4L11.2 13L13.5 10.9L16 14.8H4Z"
            fill="#CCFBF1"
          />
        </svg>
      );

    case 'doc':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M4.5 2.5H12.2L15.8 6.1V16.5C15.8 17.22 15.22 17.8 14.5 17.8H4.5C3.78 17.8 3.2 17.22 3.2 16.5V3.8C3.2 3.08 3.78 2.5 4.5 2.5Z"
            fill="#0284C7"
          />
          <path d="M12.2 2.5V6.1H15.8L12.2 2.5Z" fill="#BAE6FD" />
          <line
            x1="6"
            y1="9.6"
            x2="13"
            y2="9.6"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="12.5"
            x2="11.4"
            y2="12.5"
            stroke="#E0F2FE"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

const NavIcon: React.FC<{
  id: 'home' | 'desktop' | 'downloads' | 'documents' | 'projects';
}> = ({ id }) => {
  switch (id) {
    case 'home':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M2.5 7.4L8 2.6L13.5 7.4V13.2C13.5 13.64 13.14 14 12.7 14H9.6V10.2H6.4V14H3.3C2.86 14 2.5 13.64 2.5 13.2V7.4Z"
            fill="#3B82F6"
          />
        </svg>
      );
    case 'desktop':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="2" y="2.8" width="12" height="8.4" rx="1.4" fill="#0EA5E9" />
          <path
            d="M6.2 13.2H9.8M8 11.2V13.2"
            stroke="#64748B"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'downloads':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2.5V10.2M8 10.2L4.8 7M8 10.2L11.2 7"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="3.2"
            y1="13"
            x2="12.8"
            y2="13"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'documents':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="3" y="2" width="10" height="12" rx="1.6" fill="#6366F1" />
          <line x1="5.4" y1="6" x2="10.6" y2="6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="5.4" y1="8.8" x2="10.6" y2="8.8" stroke="#E0E7FF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="5.4" y1="11.4" x2="8.6" y2="11.4" stroke="#E0E7FF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'projects':
    default:
      return <FolderIcon size={16} />;
  }
};

const PlusGlyph: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 11,
}) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <path
      d="M6 1.75V10.25M1.75 6H10.25"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
  </svg>
);

const ArrowLeftGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M12.5 8H3.8M7.3 4.3L3.5 8L7.3 11.7"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRightGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M3.5 8H12.2M8.7 4.3L12.5 8L8.7 11.7"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowUpGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 12.5V3.8M4.3 7.3L8 3.5L11.7 7.3"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RefreshGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M12.4 7.8A4.6 4.6 0 1 1 11.2 4.7"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M11.6 2.5V5.1H9"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronRightGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path
      d="M3.7 2.4L6.5 5L3.7 7.6"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronDownGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path
      d="M2.5 3.7L5 6.3L7.5 3.7"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CutGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <circle cx="4.6" cy="11.6" r="1.8" stroke={color} strokeWidth="1.2" />
    <circle cx="11.4" cy="11.6" r="1.8" stroke={color} strokeWidth="1.2" />
    <path
      d="M5.9 10.2L11.4 3.2M10.1 10.2L4.6 3.2"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const CopyGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <rect
      x="5.5"
      y="5"
      width="7.5"
      height="8.5"
      rx="1.3"
      stroke={color}
      strokeWidth="1.2"
    />
    <path
      d="M10.5 5V3.8C10.5 3.08 9.92 2.5 9.2 2.5H4.3C3.58 2.5 3 3.08 3 3.8V10.2C3 10.92 3.58 11.5 4.3 11.5H5.5"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const PasteGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <rect
      x="3.2"
      y="3.8"
      width="9.6"
      height="10"
      rx="1.5"
      stroke={color}
      strokeWidth="1.2"
    />
    <rect
      x="5.8"
      y="2.2"
      width="4.4"
      height="2.4"
      rx="0.9"
      stroke={color}
      strokeWidth="1.2"
    />
  </svg>
);

const RenameGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <rect
      x="2.2"
      y="5.2"
      width="11.6"
      height="5.6"
      rx="1.2"
      stroke={color}
      strokeWidth="1.2"
    />
    <path
      d="M9.8 3.2V12.8M8.3 3.2H11.3M8.3 12.8H11.3"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const DeleteGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <path
      d="M2.8 4.5H13.2M6 4.5V3.1C6 2.66 6.36 2.3 6.8 2.3H9.2C9.64 2.3 10 2.66 10 3.1V4.5"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M4.2 4.5L4.8 12.6C4.85 13.22 5.36 13.7 5.98 13.7H10.02C10.64 13.7 11.15 13.22 11.2 12.6L11.8 4.5"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

function getExplorerSurface(colorMode: ColorMode) {
  if (colorMode === 'dark') {
    return {
      tabBg: '#272930',
      addressRowBg: '#272930',
      commandBarBg: '#202228',
      sidebarBg: '#1D1F25',
      contentBg: '#191B20',
      statusBarBg: '#1D1F25',
      addressBoxBg: '#1F2127',
      addressBoxBorder: 'rgba(255, 255, 255, 0.09)',
      rowHoverBg: 'rgba(255, 255, 255, 0.055)',
      rowSelectedBg: 'rgba(96, 205, 255, 0.14)',
      rowSelectedBorder: 'rgba(96, 205, 255, 0.36)',
      navActiveBg: 'rgba(255, 255, 255, 0.075)',
    };
  }

  return {
    tabBg: '#F9FAFC',
    addressRowBg: '#F9FAFC',
    commandBarBg: '#F5F6FA',
    sidebarBg: '#F7F8FB',
    contentBg: '#FFFFFF',
    statusBarBg: '#F5F6FA',
    addressBoxBg: '#FFFFFF',
    addressBoxBorder: 'rgba(0, 0, 0, 0.09)',
    rowHoverBg: 'rgba(0, 0, 0, 0.038)',
    rowSelectedBg: 'rgba(0, 103, 192, 0.10)',
    rowSelectedBorder: 'rgba(0, 103, 192, 0.30)',
    navActiveBg: 'rgba(0, 0, 0, 0.055)',
  };
}

function getItemTypeLabel(item: ExplorerItem): string {
  switch (item.kind) {
    case 'folder':
      return 'File folder';
    case 'code': {
      const lower = item.name.toLowerCase();
      if (lower.endsWith('.tsx') || lower.endsWith('.ts')) return 'TypeScript File';
      if (lower.endsWith('.json')) return 'JSON File';
      if (lower.endsWith('.css')) return 'CSS Stylesheet';
      return 'Source File';
    }
    case 'video':
      return 'MP4 Video';
    case 'image':
      return 'PNG Image';
    case 'doc':
    default: {
      const lower = item.name.toLowerCase();
      if (lower.endsWith('.md')) return 'Markdown File';
      if (lower.endsWith('.pdf')) return 'PDF Document';
      return 'Document';
    }
  }
}

const NAV_ITEMS: Array<{
  id: 'home' | 'desktop' | 'downloads' | 'documents' | 'projects';
  label: string;
}> = [
  { id: 'home', label: 'Home' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'downloads', label: 'Downloads' },
  { id: 'documents', label: 'Documents' },
  { id: 'projects', label: 'Projects' },
];

/**
 * Integrated Windows 11 File Explorer tab strip for `<Window titleBarContent={...} seamlessTitleBar />`.
 */
export const ExplorerTabStrip: React.FC<ExplorerTabStripProps> = ({
  title = 'Projects',
  colorMode = 'light',
}) => {
  const c = getPalette(colorMode);
  const surface = getExplorerSurface(colorMode);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 6,
        height: '100%',
        paddingTop: 6,
        boxSizing: 'border-box',
        fontFamily: theme.fonts.ui,
      }}
    >
      {/* Active rounded File Explorer tab */}
      <div
        style={{
          width: 228,
          height: 34,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          backgroundColor: surface.tabBg,
          boxShadow:
            colorMode === 'dark'
              ? 'inset 0 1px 0 rgba(255, 255, 255, 0.08)'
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
          <FolderIcon size={15} />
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

      {/* New tab (+) button */}
      <div
        style={{
          width: 28,
          height: 28,
          marginBottom: 3,
          borderRadius: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <PlusGlyph color={c.textSecondary} />
      </div>
    </div>
  );
};

/**
 * Pixel-faithful Windows 11 Fluent 2 File Explorer.
 * Pure vector/DOM, zero CSS transitions, Light & Dark mode support.
 */
export const ExplorerApp: React.FC<ExplorerAppProps> = ({
  path,
  items,
  selectedId = null,
  hoveredId = null,
  colorMode = 'light',
}) => {
  const c = getPalette(colorMode);
  const surface = getExplorerSurface(colorMode);
  const currentFolder =
    path.length > 0 ? path[path.length - 1] : 'File Explorer';
  const hasSelection = Boolean(selectedId);
  const actionIconColor = hasSelection ? c.textPrimary : c.textMuted;

  const normalizedSegments = path.map((seg) => seg.toLowerCase());
  const activeNavId =
    NAV_ITEMS.find((nav) => normalizedSegments.includes(nav.label.toLowerCase()))
      ?.id ?? 'home';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: surface.contentBg,
        fontFamily: theme.fonts.ui,
        color: c.textPrimary,
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Address breadcrumb + Search row (seamlessly joined to tab strip) */}
      <div
        style={{
          height: 44,
          minHeight: 44,
          backgroundColor: surface.addressRowBg,
          borderBottom: `1px solid ${c.divider}`,
          padding: '0 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          boxSizing: 'border-box',
        }}
      >
        {/* Navigation buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeftGlyph color={c.textSecondary} />
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRightGlyph color={c.textMuted} />
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUpGlyph color={c.textSecondary} />
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RefreshGlyph color={c.textSecondary} />
          </div>
        </div>

        {/* Breadcrumb address bar */}
        <div
          style={{
            flex: 1,
            height: 30,
            borderRadius: 6,
            backgroundColor: surface.addressBoxBg,
            border: `1px solid ${surface.addressBoxBorder}`,
            padding: '0 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            minWidth: 0,
            boxSizing: 'border-box',
          }}
        >
          <FolderIcon size={14} />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              minWidth: 0,
              overflow: 'hidden',
            }}
          >
            {path.map((segment, index) => {
              const isLast = index === path.length - 1;
              return (
                <React.Fragment key={`${index}-${segment}`}>
                  {index > 0 && <ChevronRightGlyph color={c.textMuted} />}
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: isLast ? 500 : 400,
                      color: isLast ? c.textPrimary : c.textSecondary,
                      whiteSpace: 'nowrap',
                      padding: '1px 4px',
                      borderRadius: 4,
                    }}
                  >
                    {segment}
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Search box */}
        <div
          style={{
            width: 210,
            height: 30,
            borderRadius: 6,
            backgroundColor: surface.addressBoxBg,
            border: `1px solid ${surface.addressBoxBorder}`,
            padding: '0 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            boxSizing: 'border-box',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: c.textMuted,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Search {currentFolder}
          </span>
          <SearchGlyph color={c.textMuted} size={13} />
        </div>
      </div>

      {/* Fluent Command Bar */}
      <div
        style={{
          height: 44,
          minHeight: 44,
          backgroundColor: surface.commandBarBg,
          borderBottom: `1px solid ${c.divider}`,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {/* + New button */}
          <div
            style={{
              height: 30,
              padding: '0 10px',
              borderRadius: 5,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: c.controlHoverBg,
              fontSize: 12.5,
              fontWeight: 500,
              color: c.textPrimary,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 9999,
                border: `1.25px solid ${c.accent}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PlusGlyph color={c.accent} size={9} />
            </div>
            <span>New</span>
            <ChevronDownGlyph color={c.textSecondary} />
          </div>

          <div
            style={{
              width: 1,
              height: 18,
              backgroundColor: c.divider,
              margin: '0 4px',
            }}
          />

          {/* File action icons: Cut, Copy, Paste, Rename, Delete */}
          {[
            { id: 'cut', glyph: <CutGlyph color={actionIconColor} /> },
            { id: 'copy', glyph: <CopyGlyph color={actionIconColor} /> },
            { id: 'paste', glyph: <PasteGlyph color={c.textSecondary} /> },
            { id: 'rename', glyph: <RenameGlyph color={actionIconColor} /> },
            { id: 'delete', glyph: <DeleteGlyph color={actionIconColor} /> },
          ].map((btn) => (
            <div
              key={btn.id}
              style={{
                width: 32,
                height: 30,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {btn.glyph}
            </div>
          ))}
        </div>

        {/* Right-side Sort & View controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 12,
            color: c.textSecondary,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span>Sort</span>
            <ChevronDownGlyph color={c.textSecondary} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span>View</span>
            <ChevronDownGlyph color={c.textSecondary} />
          </div>
        </div>
      </div>

      {/* Main split body: Left Navigation Pane + Details List */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        {/* Left Navigation Pane */}
        <div
          style={{
            width: 196,
            minWidth: 196,
            backgroundColor: surface.sidebarBg,
            borderRight: `1px solid ${c.divider}`,
            padding: '10px 8px',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            boxSizing: 'border-box',
          }}
        >
          {NAV_ITEMS.map((nav) => {
            const isActive = nav.id === activeNavId;
            return (
              <div
                key={nav.id}
                style={{
                  position: 'relative',
                  height: 32,
                  borderRadius: 5,
                  padding: '0 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: isActive
                    ? surface.navActiveBg
                    : 'transparent',
                  fontSize: 12.5,
                  fontWeight: isActive ? 500 : 400,
                  color: isActive ? c.textPrimary : c.textSecondary,
                  boxSizing: 'border-box',
                }}
              >
                {isActive && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 8,
                      bottom: 8,
                      width: 3,
                      borderRadius: 9999,
                      backgroundColor: c.accent,
                    }}
                  />
                )}
                <NavIcon id={nav.id} />
                <span>{nav.label}</span>
              </div>
            );
          })}
        </div>

        {/* Details List */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: surface.contentBg,
            minWidth: 0,
            overflow: 'hidden',
          }}
        >
          {/* Column headers */}
          <div
            style={{
              height: 32,
              minHeight: 32,
              padding: '0 16px',
              borderBottom: `1px solid ${c.divider}`,
              display: 'grid',
              gridTemplateColumns: 'minmax(200px, 2.4fr) 150px 130px 86px',
              alignItems: 'center',
              gap: 12,
              fontSize: 11.5,
              fontWeight: 500,
              color: c.textSecondary,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span>Name</span>
              <ChevronDownGlyph color={c.textMuted} />
            </div>
            <div>Date modified</div>
            <div>Type</div>
            <div style={{ textAlign: 'right' }}>Size</div>
          </div>

          {/* File & Folder Rows */}
          <div
            style={{
              flex: 1,
              padding: '6px 8px',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              overflow: 'hidden',
              boxSizing: 'border-box',
            }}
          >
            {items.map((item) => {
              const isSelected = selectedId === item.id;
              const isHovered = hoveredId === item.id;

              let rowBg = 'transparent';
              if (isSelected) rowBg = surface.rowSelectedBg;
              else if (isHovered) rowBg = surface.rowHoverBg;

              return (
                <div
                  key={item.id}
                  style={{
                    height: 34,
                    minHeight: 34,
                    padding: '0 8px',
                    borderRadius: 5,
                    backgroundColor: rowBg,
                    boxShadow: isSelected
                      ? `inset 0 0 0 1px ${surface.rowSelectedBorder}`
                      : 'none',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 2.4fr) 150px 130px 86px',
                    alignItems: 'center',
                    gap: 12,
                    fontSize: 12.5,
                    boxSizing: 'border-box',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      minWidth: 0,
                    }}
                  >
                    <ItemKindIcon kind={item.kind} size={18} />
                    <span
                      style={{
                        color: c.textPrimary,
                        fontWeight: isSelected ? 500 : 400,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.name}
                    </span>
                  </div>

                  <div
                    style={{
                      color: c.textSecondary,
                      fontSize: 12,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.modified}
                  </div>

                  <div
                    style={{
                      color: c.textSecondary,
                      fontSize: 12,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {getItemTypeLabel(item)}
                  </div>

                  <div
                    style={{
                      color: c.textSecondary,
                      fontSize: 12,
                      textAlign: 'right',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.size}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Windows 11 Explorer Status Bar */}
      <div
        style={{
          height: 26,
          minHeight: 26,
          backgroundColor: surface.statusBarBg,
          borderTop: `1px solid ${c.divider}`,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 11.5,
          color: c.textSecondary,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </span>
          {hasSelection && (
            <>
              <span style={{ color: c.divider }}>|</span>
              <span>1 item selected</span>
            </>
          )}
        </div>
        <span style={{ fontSize: 11, color: c.textMuted }}>Details view</span>
      </div>
    </div>
  );
};
