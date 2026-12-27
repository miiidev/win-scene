import { getRectCenter } from './layout';
import { clamp, hashString, lerp, naturalTravelEase } from './prng';
import type {
  CursorKind,
  Point,
  PointerKeyframe,
  PointerState,
  Rect,
  TargetRegistry,
} from './types';

function resolveKeyPoint(
  key: PointerKeyframe,
  targets: TargetRegistry,
  fallback: Point,
): Point {
  const rect = targets[key.target];
  if (!rect) return fallback;
  const center = getRectCenter(rect);
  return {
    x: center.x + (key.offset?.x ?? 0),
    y: center.y + (key.offset?.y ?? 0),
  };
}

function pointInRect(x: number, y: number, rect: Rect): boolean {
  return (
    x >= rect.x &&
    x <= rect.x + rect.width &&
    y >= rect.y &&
    y <= rect.y + rect.height
  );
}

/**
 * Finds the most specific interactive named target under (x, y).
 * Ignores broad layout containers like 'desktop', '*.window', '*.content'.
 */
function findHoveredTarget(
  x: number,
  y: number,
  targets: TargetRegistry,
): string | null {
  let bestName: string | null = null;
  let bestArea = Infinity;

  for (const [name, rect] of Object.entries(targets)) {
    if (
      name === 'desktop' ||
      name.endsWith('.window') ||
      name.endsWith('.content') ||
      name.endsWith('.titleBar')
    ) {
      continue;
    }
    if (pointInRect(x, y, rect)) {
      const area = rect.width * rect.height;
      if (area < bestArea) {
        bestArea = area;
        bestName = name;
      }
    }
  }

  return bestName;
}

/**
 * Evaluates the pointer's position, cursor shape, click press impulse,
 * active hover target, and click ripples at a given frame.
 *
 * Motion characteristics:
 * - Waits at its previous position until it needs to leave
 * - Travels along a smooth curved arc (never a straight ruler line)
 * - Uses natural cubic-bezier deceleration into the target
 * - Arrives slightly early and hesitates briefly before clicking
 */
export function evaluatePointer(
  frame: number,
  fps: number,
  seed: number,
  keys: PointerKeyframe[],
  targets: TargetRegistry,
  initialPointer: Point = { x: 960, y: 540 },
): PointerState {
  if (keys.length === 0) {
    const hoveredTarget = findHoveredTarget(
      initialPointer.x,
      initialPointer.y,
      targets,
    );
    return {
      x: initialPointer.x,
      y: initialPointer.y,
      kind: 'arrow',
      press: 0,
      hoveredTarget,
      pressedTarget: null,
      activeRipples: [],
    };
  }

  const resolvedPoints: Point[] = [];
  let lastPoint = initialPointer;
  for (const k of keys) {
    const pt = resolveKeyPoint(k, targets, lastPoint);
    resolvedPoints.push(pt);
    lastPoint = pt;
  }

  let x = resolvedPoints[0].x;
  let y = resolvedPoints[0].y;
  let kind: CursorKind = keys[0].cursor ?? 'arrow';

  const defaultHesitate = Math.max(3, Math.round(fps * 0.14));

  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    const pa = resolvedPoints[i - 1];
    const pb = resolvedPoints[i];

    const hesitate = b.click ? (b.hesitateFrames ?? defaultHesitate) : 0;
    const arrive = Math.max(a.frame, b.frame - hesitate);
    const dist = Math.hypot(pb.x - pa.x, pb.y - pa.y);

    // Compute natural travel duration if not explicitly set
    const autoDur = Math.round(
      clamp(0.24 + dist / 1850, 0.24, 0.95) * fps,
    );
    const maxAvail = Math.max(1, arrive - a.frame);
    const dur = Math.min(b.moveFrames ?? autoDur, maxAvail);
    const leave = arrive - dur;

    if (frame < leave) {
      break;
    }

    if (frame <= arrive && dist > 0.5) {
      const t = naturalTravelEase(clamp((frame - leave) / Math.max(1, dur)));
      const side =
        b.curveSide && b.curveSide !== 'auto'
          ? b.curveSide
          : hashString(`${seed}:${a.frame}:${b.frame}:${b.target}`) % 2 === 0
            ? 1
            : -1;
      const arcStrength = b.arc ?? 0.08;
      const bow = Math.sin(Math.PI * t) * dist * arcStrength * side;
      const nx = -(pb.y - pa.y) / dist;
      const ny = (pb.x - pa.x) / dist;

      x = lerp(pa.x, pb.x, t) + nx * bow;
      y = lerp(pa.y, pb.y, t) + ny * bow;
      kind = t > 0.65 ? (b.cursor ?? 'arrow') : (a.cursor ?? 'arrow');
      break;
    }

    x = pb.x;
    y = pb.y;
    kind = b.cursor ?? 'arrow';
  }

  // Click press impulse and expanding ClickRing ripples
  let press = 0;
  let pressedTarget: string | null = null;
  const activeRipples: Array<{ x: number; y: number; progress: number }> = [];

  const pressPre = Math.max(1, Math.round(fps * 0.025));
  const pressPost = Math.max(4, Math.round(fps * 0.14));
  const rippleDuration = Math.max(10, Math.round(fps * 0.38));

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (!k.click) continue;

    if (frame >= k.frame - pressPre && frame < k.frame + pressPost) {
      const peak = k.frame + pressPre * 0.8;
      const distFromPeak = Math.abs(frame - peak);
      const halfSpan = (pressPre + pressPost) * 0.55;
      const p = clamp(1 - distFromPeak / halfSpan);
      if (p > press) {
        press = p;
        pressedTarget = k.target;
      }
    }

    if (frame >= k.frame && frame <= k.frame + rippleDuration) {
      const pt = resolvedPoints[i];
      activeRipples.push({
        x: pt.x,
        y: pt.y,
        progress: clamp((frame - k.frame) / rippleDuration),
      });
    }
  }

  const hoveredTarget = findHoveredTarget(x, y, targets);

  return {
    x,
    y,
    kind,
    press,
    hoveredTarget,
    pressedTarget: press > 0.15 ? pressedTarget : null,
    activeRipples,
  };
}
