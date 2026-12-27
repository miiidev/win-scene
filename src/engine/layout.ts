import { theme } from '../theme';
import type { Rect, Size, TargetRegistry, WindowLayoutSpec } from './types';

export const TASKBAR_PINNED_APPS = [
  'browser',
  'files',
  'notes',
  'terminal',
  'spark',
] as const;

export const START_PINNED_APPS = [
  { id: 'browser', label: 'Browser' },
  { id: 'files', label: 'Files' },
  { id: 'notes', label: 'Notes' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'code', label: 'Code' },
  { id: 'settings', label: 'Settings' },
  { id: 'mail', label: 'Mail' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'photos', label: 'Photos' },
  { id: 'spark', label: 'Studio' },
  { id: 'music', label: 'Music' },
  { id: 'docs', label: 'Docs' },
] as const;

export const START_MENU_METRICS = {
  width: 640,
  height: 676,
  marginBottom: 14,
  paddingX: 36,
  searchTop: 28,
  searchHeight: 40,
  gridTop: 126,
  cols: 6,
  cellHeight: 92,
  cellGapX: 8,
  cellGapY: 8,
} as const;

export const TASKBAR_METRICS = {
  height: theme.sizes.taskbarHeight,
  buttonSize: 40,
  searchPillWidth: 186,
  searchPillHeight: 32,
  itemGap: 6,
} as const;

export const BROWSER_CHROME_METRICS = {
  tabStripHeight: 38,
  toolbarHeight: 44,
  navButtonsWidth: 118,
  rightControlsWidth: 74,
  addressBarHeight: 32,
} as const;

/**
 * Computes deterministic bounding rectangles in logical desktop coordinates
 * for every named interactive element (desktop, taskbar, Start menu, windows, browser)
 * so scenes never hard-code coordinates.
 */
export function computeLayoutTargets(
  desktop: Size,
  windows: WindowLayoutSpec[],
): TargetRegistry {
  const targets: TargetRegistry = {
    desktop: {
      x: 0,
      y: 0,
      width: desktop.width,
      height: desktop.height,
    },
  };

  // --- Taskbar targets ---
  const tbY = desktop.height - TASKBAR_METRICS.height;
  targets.taskbar = {
    x: 0,
    y: tbY,
    width: desktop.width,
    height: TASKBAR_METRICS.height,
  };

  // Center cluster: [Start(40)] [gap] [Search(186)] [gap] [5 apps * 40 + 4 * gap]
  const { buttonSize, searchPillWidth, itemGap } = TASKBAR_METRICS;
  const appCount = TASKBAR_PINNED_APPS.length;
  const clusterWidth =
    buttonSize +
    itemGap +
    searchPillWidth +
    itemGap +
    appCount * buttonSize +
    (appCount - 1) * itemGap;

  let curX = (desktop.width - clusterWidth) / 2;
  const btnY = tbY + (TASKBAR_METRICS.height - buttonSize) / 2;

  targets['taskbar.start'] = {
    x: curX,
    y: btnY,
    width: buttonSize,
    height: buttonSize,
  };
  curX += buttonSize + itemGap;

  targets['taskbar.search'] = {
    x: curX,
    y: tbY + (TASKBAR_METRICS.height - TASKBAR_METRICS.searchPillHeight) / 2,
    width: searchPillWidth,
    height: TASKBAR_METRICS.searchPillHeight,
  };
  curX += searchPillWidth + itemGap;

  for (const appId of TASKBAR_PINNED_APPS) {
    targets[`taskbar.app.${appId}`] = {
      x: curX,
      y: btnY,
      width: buttonSize,
      height: buttonSize,
    };
    curX += buttonSize + itemGap;
  }

  targets['taskbar.tray'] = {
    x: desktop.width - 230,
    y: tbY,
    width: 222,
    height: TASKBAR_METRICS.height,
  };

  // --- Start menu targets ---
  const smX = (desktop.width - START_MENU_METRICS.width) / 2;
  const smY = tbY - START_MENU_METRICS.marginBottom - START_MENU_METRICS.height;

  targets['start.menu'] = {
    x: smX,
    y: smY,
    width: START_MENU_METRICS.width,
    height: START_MENU_METRICS.height,
  };

  targets['start.search'] = {
    x: smX + START_MENU_METRICS.paddingX,
    y: smY + START_MENU_METRICS.searchTop,
    width: START_MENU_METRICS.width - START_MENU_METRICS.paddingX * 2,
    height: START_MENU_METRICS.searchHeight,
  };

  const gridWidth = START_MENU_METRICS.width - START_MENU_METRICS.paddingX * 2;
  const cellWidth =
    (gridWidth - (START_MENU_METRICS.cols - 1) * START_MENU_METRICS.cellGapX) /
    START_MENU_METRICS.cols;

  START_PINNED_APPS.forEach((app, idx) => {
    const col = idx % START_MENU_METRICS.cols;
    const row = Math.floor(idx / START_MENU_METRICS.cols);
    targets[`start.app.${app.id}`] = {
      x:
        smX +
        START_MENU_METRICS.paddingX +
        col * (cellWidth + START_MENU_METRICS.cellGapX),
      y:
        smY +
        START_MENU_METRICS.gridTop +
        row * (START_MENU_METRICS.cellHeight + START_MENU_METRICS.cellGapY),
      width: cellWidth,
      height: START_MENU_METRICS.cellHeight,
    };
  });

  // --- Window & Browser targets ---
  const { titleBarHeight, controlButtonWidth, controlButtonHeight } = theme.sizes;

  for (const win of windows) {
    const r: Rect =
      win.state === 'maximized'
        ? {
            x: 0,
            y: 0,
            width: desktop.width,
            height: desktop.height - theme.sizes.taskbarHeight,
          }
        : win.rect;

    targets[`${win.id}.window`] = r;
    targets[`${win.id}.titleBar`] = {
      x: r.x,
      y: r.y,
      width: r.width,
      height: titleBarHeight,
    };
    targets[`${win.id}.content`] = {
      x: r.x,
      y: r.y + titleBarHeight,
      width: r.width,
      height: Math.max(0, r.height - titleBarHeight),
    };

    const rightEdge = r.x + r.width;
    targets[`${win.id}.close`] = {
      x: rightEdge - controlButtonWidth,
      y: r.y,
      width: controlButtonWidth,
      height: controlButtonHeight,
    };
    targets[`${win.id}.maximize`] = {
      x: rightEdge - controlButtonWidth * 2,
      y: r.y,
      width: controlButtonWidth,
      height: controlButtonHeight,
    };
    targets[`${win.id}.minimize`] = {
      x: rightEdge - controlButtonWidth * 3,
      y: r.y,
      width: controlButtonWidth,
      height: controlButtonHeight,
    };

    // Browser-specific named targets
    if (win.id === 'browser' || win.appIcon === 'browser') {
      const toolbarY = r.y + titleBarHeight;
      const addrY =
        toolbarY +
        (BROWSER_CHROME_METRICS.toolbarHeight -
          BROWSER_CHROME_METRICS.addressBarHeight) /
          2;
      targets[`${win.id}.addressBar`] = {
        x: r.x + BROWSER_CHROME_METRICS.navButtonsWidth,
        y: addrY,
        width:
          r.width -
          BROWSER_CHROME_METRICS.navButtonsWidth -
          BROWSER_CHROME_METRICS.rightControlsWidth,
        height: BROWSER_CHROME_METRICS.addressBarHeight,
      };
      targets[`${win.id}.addressBar.text`] = {
        x: r.x + BROWSER_CHROME_METRICS.navButtonsWidth,
        y: addrY,
        width: 440,
        height: BROWSER_CHROME_METRICS.addressBarHeight,
      };
      targets[`${win.id}.reload`] = {
        x: r.x + 80,
        y: toolbarY + 6,
        width: 30,
        height: 32,
      };
      targets[`${win.id}.viewport`] = {
        x: r.x,
        y: toolbarY + BROWSER_CHROME_METRICS.toolbarHeight,
        width: r.width,
        height: Math.max(
          0,
          r.height - titleBarHeight - BROWSER_CHROME_METRICS.toolbarHeight,
        ),
      };
    }
  }

  return targets;
}

export function getRectCenter(rect: Rect): { x: number; y: number } {
  return {
    x: rect.x + rect.width / 2,
    y: rect.y + rect.height / 2,
  };
}
