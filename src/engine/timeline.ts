import { clamp, easeInOutCubic, lerp } from './prng';
import { resolveCps, typingDurationFrames } from './typing';
import type {
  CameraKeyframe,
  ClickEvent,
  CompiledTimeline,
  PointerKeyframe,
  SceneDefinition,
  ScrollSegment,
  TypingSegment,
} from './types';

/**
 * Compiles a declarative seconds-based SceneDefinition into exact frame intervals
 * for pointer paths, click events, seeded human typing, smooth scrolls, and camera moves.
 */
export function compileTimeline(
  scene: SceneDefinition,
  fps: number,
): CompiledTimeline {
  const secToFrames = (s: number) => Math.max(0, Math.round(s * fps));

  const pointerKeys: PointerKeyframe[] = [
    {
      frame: 0,
      target: 'desktop',
      offset: scene.initialPointer
        ? {
            x: scene.initialPointer.x - (scene.desktop?.width ?? 1920) / 2,
            y: scene.initialPointer.y - (scene.desktop?.height ?? 1080) / 2,
          }
        : { x: -340, y: 220 },
      cursor: 'arrow',
    },
  ];

  const cameraKeys: CameraKeyframe[] = [];
  const clicks: ClickEvent[] = [];
  const typingSegments: TypingSegment[] = [];
  const scrollSegments: ScrollSegment[] = [];
  const lastScrollByTarget = new Map<string, number>();

  let cursorFrame = 0;
  let lastTarget = 'desktop';
  let maxFrame = 0;
  let typingIndex = 0;

  for (const action of scene.timeline) {
    switch (action.type) {
      case 'wait': {
        cursorFrame += secToFrames(action.seconds);
        break;
      }

      case 'camera': {
        const dur = secToFrames(action.duration ?? 0.75);
        const startFrame = cursorFrame;
        const endFrame = cursorFrame + dur;
        cameraKeys.push({
          startFrame,
          endFrame,
          spec: {
            target: action.target,
            zoom: action.zoom,
            padding: action.padding,
            tiltX: action.tiltX,
            tiltY: action.tiltY,
          },
        });
        if (action.blocking) {
          cursorFrame = endFrame;
        }
        maxFrame = Math.max(maxFrame, endFrame);
        break;
      }

      case 'moveTo': {
        const dur =
          action.duration !== undefined
            ? secToFrames(action.duration)
            : secToFrames(0.55);
        const arriveFrame = cursorFrame + dur;
        pointerKeys.push({
          frame: arriveFrame,
          target: action.target,
          offset: action.offset,
          moveFrames: dur,
          arc: action.arc,
          curveSide: action.curveSide,
          cursor: action.cursor,
        });
        cursorFrame = arriveFrame;
        lastTarget = action.target;
        break;
      }

      case 'click': {
        const target = action.target ?? lastTarget;
        const hesitateFrames = secToFrames(action.hesitate ?? 0.14);
        const needsMove = target !== lastTarget;
        const moveFrames = needsMove ? secToFrames(0.45) : 0;
        const clickFrame = cursorFrame + moveFrames + hesitateFrames;

        pointerKeys.push({
          frame: clickFrame,
          target,
          offset: action.offset,
          moveFrames: needsMove ? moveFrames : undefined,
          hesitateFrames,
          click: true,
          cursor: action.cursor,
        });

        clicks.push({
          frame: clickFrame,
          target,
          offset: action.offset,
        });

        // Short natural release settle after click
        cursorFrame = clickFrame + secToFrames(0.12);
        lastTarget = target;
        break;
      }

      case 'type': {
        const cps = resolveCps({ cps: action.cps, wpm: action.wpm });
        const segSeed = (scene.seed + typingIndex * 7919) | 0;
        typingIndex++;

        const startFrame = cursorFrame;
        const dur = typingDurationFrames(
          action.text,
          { cps, seed: segSeed },
          fps,
        );
        const endFrame = startFrame + dur;
        const enterDelay = action.pressEnter ? secToFrames(0.18) : 0;
        const enterFrame = action.pressEnter ? endFrame + enterDelay : undefined;

        typingSegments.push({
          target: action.target,
          text: action.text,
          startFrame,
          endFrame,
          enterFrame,
          cps,
          seed: segSeed,
        });

        cursorFrame = enterFrame ?? endFrame;
        break;
      }

      case 'scroll': {
        const dur = secToFrames(action.duration ?? 0.9);
        const fromY = lastScrollByTarget.get(action.target) ?? 0;
        const startFrame = cursorFrame;
        const endFrame = cursorFrame + dur;

        scrollSegments.push({
          target: action.target,
          fromY,
          toY: action.toY,
          startFrame,
          endFrame,
        });

        lastScrollByTarget.set(action.target, action.toY);
        cursorFrame = endFrame;
        break;
      }
    }

    maxFrame = Math.max(maxFrame, cursorFrame);
  }

  return {
    fps,
    seed: scene.seed,
    totalFrames: Math.max(1, maxFrame),
    pointerKeys,
    cameraKeys,
    clicks,
    typingSegments,
    scrollSegments,
  };
}

/**
 * Evaluates the vertical scroll offset (in pixels) for a named target at `frame`.
 */
export function evaluateScroll(
  compiled: CompiledTimeline,
  target: string,
  frame: number,
): number {
  let y = 0;
  for (const seg of compiled.scrollSegments) {
    if (seg.target !== target) continue;
    if (frame < seg.startFrame) break;
    if (frame >= seg.endFrame) {
      y = seg.toY;
    } else {
      const t = easeInOutCubic(
        clamp((frame - seg.startFrame) / Math.max(1, seg.endFrame - seg.startFrame)),
      );
      y = lerp(seg.fromY, seg.toY, t);
      break;
    }
  }
  return y;
}
