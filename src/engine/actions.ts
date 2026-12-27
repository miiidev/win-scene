import type {
  CameraAction,
  ClickAction,
  MoveToAction,
  ScrollAction,
  TypeAction,
  WaitAction,
} from './types';

export function moveTo(
  target: string,
  opts: Omit<MoveToAction, 'type' | 'target'> = {},
): MoveToAction {
  return { type: 'moveTo', target, ...opts };
}

export function click(
  target?: string,
  opts: Omit<ClickAction, 'type' | 'target'> = {},
): ClickAction {
  return { type: 'click', target, ...opts };
}

export function type(
  target: string,
  text: string,
  opts: Omit<TypeAction, 'type' | 'target' | 'text'> = {},
): TypeAction {
  return { type: 'type', target, text, ...opts };
}

export function scroll(
  target: string,
  toY: number,
  opts: Omit<ScrollAction, 'type' | 'target' | 'toY'> = {},
): ScrollAction {
  return { type: 'scroll', target, toY, ...opts };
}

export function wait(seconds: number): WaitAction {
  return { type: 'wait', seconds };
}

export function camera(
  opts: Omit<CameraAction, 'type'>,
): CameraAction {
  return { type: 'camera', ...opts };
}
