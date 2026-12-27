export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type TargetRegistry = Record<string, Rect>;

export type AppIconId = 'spark' | 'browser' | 'notes' | 'files';

export type WindowVisualState = 'open' | 'minimized' | 'maximized' | 'closed';

export type CursorKind = 'arrow' | 'pointer' | 'text';

export type WallpaperPreset =
  | 'cobalt'
  | 'midnight'
  | 'emerald'
  | 'sunset'
  | 'graphite';

export interface WindowLayoutSpec {
  id: string;
  title: string;
  appIcon: AppIconId;
  rect: Rect;
  focused?: boolean;
  state?: WindowVisualState;
}

export interface CameraTargetSpec {
  /** Named target in the layout registry (e.g., 'desktop', 'welcome.window', 'welcome.close') */
  target: string;
  /** Optional explicit zoom multiplier relative to fit-to-desktop */
  zoom?: number;
  /** Optional padding in desktop pixels around the framed target */
  padding?: number;
  /** 3D perspective tilt in degrees (tiltX > 0 lays top back; tiltY > 0 turns right away) */
  tiltX?: number;
  tiltY?: number;
}

export interface CameraTransform {
  /** Translation in viewport pixels */
  translateX: number;
  translateY: number;
  /** Uniform scale from desktop logical space to viewport pixels */
  scale: number;
  /** Center point in desktop coordinates being framed */
  focusX: number;
  focusY: number;
  /** 3D perspective tilts in degrees */
  tiltX: number;
  tiltY: number;
}

// ---------------------------------------------------------------------------
// Declarative Timeline Action Types
// ---------------------------------------------------------------------------

export interface MoveToAction {
  type: 'moveTo';
  target: string;
  /** Duration in seconds (if omitted, automatically scaled from distance) */
  duration?: number;
  /** Optional offset in desktop pixels from target center */
  offset?: Point;
  /** Arc bow multiplier (default 0.08; 0 = straight line) */
  arc?: number;
  /** Force arc bend direction: 1, -1, or 'auto' (seeded) */
  curveSide?: 1 | -1 | 'auto';
  /** Cursor shape when arriving at the target */
  cursor?: CursorKind;
}

export interface ClickAction {
  type: 'click';
  /** Optional target to click (if different from current pointer target, moves there first) */
  target?: string;
  /** Pre-click human hesitation in seconds (default 0.14s) */
  hesitate?: number;
  /** Cursor shape during click */
  cursor?: CursorKind;
  /** Optional offset from target center */
  offset?: Point;
}

export interface TypeAction {
  type: 'type';
  target: string;
  text: string;
  /** Characters per second (default 15, or pass wpm) */
  cps?: number;
  /** Words per minute convenience option (1 wpm ~= 5 chars/min) */
  wpm?: number;
  /** Press Enter after finishing typing */
  pressEnter?: boolean;
}

export interface WaitAction {
  type: 'wait';
  seconds: number;
}

export interface ScrollAction {
  type: 'scroll';
  target: string;
  /** Target scroll offset in pixels (vertical) */
  toY: number;
  /** Scroll duration in seconds (default 0.9s) */
  duration?: number;
}

export interface CameraAction extends CameraTargetSpec {
  type: 'camera';
  /** Transition duration in seconds (default 0.75s) */
  duration?: number;
  /** If false (default), camera glides concurrently with subsequent actions */
  blocking?: boolean;
}

export type TimelineAction =
  | MoveToAction
  | ClickAction
  | TypeAction
  | ScrollAction
  | WaitAction
  | CameraAction;

export interface SceneDefinition {
  id: string;
  seed: number;
  desktop?: Size;
  wallpaper?: WallpaperPreset;
  initialPointer?: Point;
  timeline: TimelineAction[];
}

export interface PointerKeyframe {
  frame: number;
  target: string;
  offset?: Point;
  /** Duration in frames for the incoming move (undefined = auto from distance) */
  moveFrames?: number;
  /** Hesitation in frames before click press lands */
  hesitateFrames?: number;
  /** Whether a click press occurs at `frame` */
  click?: boolean;
  arc?: number;
  curveSide?: 1 | -1 | 'auto';
  cursor?: CursorKind;
}

export interface CameraKeyframe {
  startFrame: number;
  endFrame: number;
  spec: CameraTargetSpec;
}

export interface ClickEvent {
  frame: number;
  target: string;
  offset?: Point;
}

export interface TypingSegment {
  target: string;
  text: string;
  startFrame: number;
  endFrame: number;
  enterFrame?: number;
  cps: number;
  seed: number;
}

export interface ScrollSegment {
  target: string;
  fromY: number;
  toY: number;
  startFrame: number;
  endFrame: number;
}

export interface CompiledTimeline {
  fps: number;
  seed: number;
  totalFrames: number;
  pointerKeys: PointerKeyframe[];
  cameraKeys: CameraKeyframe[];
  clicks: ClickEvent[];
  typingSegments: TypingSegment[];
  scrollSegments: ScrollSegment[];
}

export interface PointerState {
  x: number;
  y: number;
  kind: CursorKind;
  /** Click press amount in [0, 1] */
  press: number;
  /** Name of the target currently under the pointer (if any) */
  hoveredTarget: string | null;
  /** Name of the target actively being pressed (if any) */
  pressedTarget: string | null;
  /** Active click ripples for ClickRing overlay */
  activeRipples: Array<{ x: number; y: number; progress: number }>;
}
