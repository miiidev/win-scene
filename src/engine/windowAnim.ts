import { getRectCenter } from './layout';
import { clamp, easeInOutCubic, easeOutCubic, lerp, settle } from './prng';
import type { Point, Rect } from './types';

export interface WindowAnimTransform {
  visible: boolean;
  opacity: number;
  scale: number;
  offsetX: number;
  offsetY: number;
}

export interface WindowLifecycleEvents {
  openAt?: number;
  minimizeAt?: number;
  restoreAt?: number;
  closeAt?: number;
  /** Origin point (e.g. taskbar icon center) to grow out of / minimize into */
  origin?: Point;
}

/**
 * Computes frame-driven open, minimize, restore, and close animations for a window.
 * Zero CSS transitions; uses damped spring `settle()` for open/restore.
 */
export function evaluateWindowAnimation(
  frame: number,
  fps: number,
  windowRect: Rect,
  events: WindowLifecycleEvents,
): WindowAnimTransform {
  const openDur = Math.max(8, Math.round(fps * 0.34));
  const minDur = Math.max(8, Math.round(fps * 0.28));
  const closeDur = Math.max(6, Math.round(fps * 0.22));

  const center = getRectCenter(windowRect);
  const dxToOrigin = events.origin ? events.origin.x - center.x : 0;
  const dyToOrigin = events.origin ? events.origin.y - center.y : 260;

  if (events.openAt !== undefined && frame < events.openAt) {
    return { visible: false, opacity: 0, scale: 0.2, offsetX: dxToOrigin, offsetY: dyToOrigin };
  }

  let opacity = 1;
  let scale = 1;
  let offsetX = 0;
  let offsetY = 0;

  // Open from taskbar icon
  if (events.openAt !== undefined && frame < events.openAt + openDur) {
    const t = clamp((frame - events.openAt) / openDur);
    const sp = settle(t);
    opacity = clamp(t * 2.2, 0, 1);
    scale = lerp(0.18, 1, sp);
    offsetX = lerp(dxToOrigin, 0, sp);
    offsetY = lerp(dyToOrigin, 0, sp);
    return { visible: true, opacity, scale, offsetX, offsetY };
  }

  // Minimize down into taskbar icon
  if (
    events.minimizeAt !== undefined &&
    frame >= events.minimizeAt &&
    (events.restoreAt === undefined || frame < events.restoreAt)
  ) {
    const t = clamp((frame - events.minimizeAt) / minDur);
    const e = easeInOutCubic(t);
    opacity = clamp(1 - t * 1.35, 0, 1);
    scale = lerp(1, 0.16, e);
    offsetX = lerp(0, dxToOrigin, e);
    offsetY = lerp(0, dyToOrigin, e);
    return { visible: opacity > 0.005, opacity, scale, offsetX, offsetY };
  }

  // Restore back out of taskbar icon
  if (
    events.restoreAt !== undefined &&
    frame >= events.restoreAt &&
    frame < events.restoreAt + openDur
  ) {
    const t = clamp((frame - events.restoreAt) / openDur);
    const sp = settle(t);
    opacity = clamp(t * 2.2, 0, 1);
    scale = lerp(0.16, 1, sp);
    offsetX = lerp(dxToOrigin, 0, sp);
    offsetY = lerp(dyToOrigin, 0, sp);
    return { visible: true, opacity, scale, offsetX, offsetY };
  }

  // Close with subtle scale-down & fade
  if (events.closeAt !== undefined && frame >= events.closeAt) {
    const t = clamp((frame - events.closeAt) / closeDur);
    const e = easeOutCubic(t);
    opacity = clamp(1 - t * 1.25, 0, 1);
    scale = lerp(1, 0.93, e);
    offsetY = lerp(0, 14, e);
    return { visible: opacity > 0.005, opacity, scale, offsetX: 0, offsetY };
  }

  return { visible: true, opacity: 1, scale: 1, offsetX: 0, offsetY: 0 };
}
