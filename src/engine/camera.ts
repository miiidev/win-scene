import { clamp, easeInOutCubic, lerp } from './prng';
import type {
  CameraKeyframe,
  CameraTargetSpec,
  CameraTransform,
  Rect,
  Size,
  TargetRegistry,
} from './types';

/**
 * Computes a camera transform that frames any named target cleanly in both
 * landscape (16:9) and portrait (9:16) viewports at any resolution (1080p, 4K),
 * with optional 3D perspective tilt.
 */
export function computeCameraTransform(
  viewport: Size,
  desktop: Size,
  targets: TargetRegistry,
  spec: CameraTargetSpec,
): CameraTransform {
  const desktopRect: Rect = targets.desktop ?? {
    x: 0,
    y: 0,
    width: desktop.width,
    height: desktop.height,
  };
  const rect = targets[spec.target] ?? desktopRect;

  const desktopFitScale = Math.min(
    viewport.width / desktop.width,
    viewport.height / desktop.height,
  );
  const desktopCoverScale = Math.max(
    viewport.width / desktop.width,
    viewport.height / desktop.height,
  );

  const focusX = rect.x + rect.width / 2;
  const focusY = rect.y + rect.height / 2;

  let scale: number;

  if (typeof spec.zoom === 'number') {
    scale = desktopFitScale * spec.zoom;
  } else if (spec.target === 'desktop') {
    scale = desktopCoverScale;
  } else {
    const padding = spec.padding ?? 80;
    const paddedWidth = Math.max(1, rect.width + padding * 2);
    const paddedHeight = Math.max(1, rect.height + padding * 2);
    scale = Math.min(
      viewport.width / paddedWidth,
      viewport.height / paddedHeight,
    );
  }

  const halfVisibleW = viewport.width / (2 * scale);
  const halfVisibleH = viewport.height / (2 * scale);

  const clampedFocusX =
    halfVisibleW * 2 >= desktop.width
      ? focusX
      : clamp(focusX, halfVisibleW, desktop.width - halfVisibleW);

  const clampedFocusY =
    halfVisibleH * 2 >= desktop.height
      ? focusY
      : clamp(focusY, halfVisibleH, desktop.height - halfVisibleH);

  const translateX = viewport.width / 2 - clampedFocusX * scale;
  const translateY = viewport.height / 2 - clampedFocusY * scale;

  return {
    translateX,
    translateY,
    scale,
    focusX: clampedFocusX,
    focusY: clampedFocusY,
    tiltX: spec.tiltX ?? 0,
    tiltY: spec.tiltY ?? 0,
  };
}

/**
 * Smoothly interpolates between two camera states using log-scale zoom
 * so push-ins feel optically uniform, plus smooth 3D tilt interpolation.
 */
export function interpolateCamera(
  from: CameraTransform,
  to: CameraTransform,
  progress: number,
  viewport: Size,
): CameraTransform {
  const t = clamp(progress, 0, 1);
  const scale = Math.exp(lerp(Math.log(from.scale), Math.log(to.scale), t));
  const focusX = lerp(from.focusX, to.focusX, t);
  const focusY = lerp(from.focusY, to.focusY, t);
  const tiltX = lerp(from.tiltX, to.tiltX, t);
  const tiltY = lerp(from.tiltY, to.tiltY, t);

  return {
    scale,
    focusX,
    focusY,
    tiltX,
    tiltY,
    translateX: viewport.width / 2 - focusX * scale,
    translateY: viewport.height / 2 - focusY * scale,
  };
}

/**
 * Evaluates a compiled list of CameraKeyframes at the given frame.
 */
export function evaluateCamera(
  frame: number,
  keys: CameraKeyframe[],
  viewport: Size,
  desktop: Size,
  targets: TargetRegistry,
): CameraTransform {
  if (keys.length === 0) {
    return computeCameraTransform(viewport, desktop, targets, {
      target: 'desktop',
    });
  }

  if (frame <= keys[0].startFrame) {
    return computeCameraTransform(viewport, desktop, targets, keys[0].spec);
  }

  let current = computeCameraTransform(viewport, desktop, targets, keys[0].spec);

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const targetPose = computeCameraTransform(
      viewport,
      desktop,
      targets,
      key.spec,
    );

    if (frame <= key.startFrame) {
      return current;
    }

    if (frame < key.endFrame && key.endFrame > key.startFrame) {
      const p = easeInOutCubic(
        (frame - key.startFrame) / (key.endFrame - key.startFrame),
      );
      return interpolateCamera(current, targetPose, p, viewport);
    }

    current = targetPose;
  }

  return current;
}

/**
 * Tiny organic drift (secondary motion) so held frames stay alive.
 */
export function cameraDrift(frame: number, fps: number): { dx: number; dy: number } {
  const sec = frame / Math.max(1, fps);
  return {
    dx: Math.sin(sec * 0.62) * 2.5,
    dy: Math.cos(sec * 0.47) * 1.8,
  };
}

export { easeInOutCubic };
