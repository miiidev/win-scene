import { createRng, hashString } from './prng';
import type { CompiledTimeline, TypingSegment } from './types';

export interface TypingScheduleOptions {
  /** Average characters per second (default 15). */
  cps?: number;
  /** Convenience words-per-minute (1 wpm ~= 5 chars/min). Overrides cps if provided. */
  wpm?: number;
  /** Deterministic seed so identical renders always produce identical keystroke timing. */
  seed?: number;
}

const scheduleCache = new Map<string, number[]>();

export function resolveCps(opts: TypingScheduleOptions = {}): number {
  if (typeof opts.wpm === 'number' && opts.wpm > 0) {
    return (opts.wpm * 5) / 60;
  }
  return opts.cps ?? 15;
}

/**
 * Generates deterministic frame offsets (from startFrame) at which each character appears.
 * Models human cadence: log-normal per-key jitter, slight pause after spaces,
 * longer pause after punctuation, occasional brief think pause, and fast two-key bursts.
 */
export function scheduleTyping(
  text: string,
  opts: TypingScheduleOptions = {},
  fps = 60,
): number[] {
  const cps = resolveCps(opts);
  const seed = opts.seed ?? 0;
  const cacheKey = `${text}|${cps.toFixed(3)}|${seed}|${fps}`;
  const cached = scheduleCache.get(cacheKey);
  if (cached) return cached;

  const rng = createRng(hashString(text) ^ seed);
  const baseInterval = fps / Math.max(1, cps);
  const offsets: number[] = [];
  let t = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const prev = text[i - 1] ?? '';

    // Log-normal-like per-keystroke variation around base interval
    let dt = baseInterval * Math.exp((rng() - 0.5) * 0.9);

    if (prev === ' ') dt *= 1.35;
    if (/[.,!?;:/-]/.test(prev)) dt *= 1.9;
    if (ch === ' ' && rng() < 0.18) dt *= 1.75; // brief think between words
    if (rng() < 0.12) dt *= 0.45; // quick burst: two keys land close together

    t += i === 0 ? 0 : dt;
    offsets.push(t);
  }

  scheduleCache.set(cacheKey, offsets);
  return offsets;
}

/** Exact number of frames required to finish typing `text`. */
export function typingDurationFrames(
  text: string,
  opts: TypingScheduleOptions = {},
  fps = 60,
): number {
  const offsets = scheduleTyping(text, opts, fps);
  return offsets.length > 0 ? Math.ceil(offsets[offsets.length - 1]) + 1 : 0;
}

export interface TypedResult {
  shown: string;
  typing: boolean;
  done: boolean;
  charIndex: number;
  /** True on the exact frame a new character appeared */
  justTyped: boolean;
}

/** Evaluates how much of `text` has been typed at `frame`. */
export function evaluateTypedText(
  text: string,
  frame: number,
  startFrame: number,
  opts: TypingScheduleOptions = {},
  fps = 60,
): TypedResult {
  if (frame < startFrame) {
    return { shown: '', typing: false, done: false, charIndex: 0, justTyped: false };
  }

  const offsets = scheduleTyping(text, opts, fps);
  const rel = frame - startFrame;
  let n = 0;
  while (n < offsets.length && offsets[n] <= rel) {
    n++;
  }

  const prevRel = rel - 1;
  let prevN = 0;
  if (prevRel >= 0) {
    while (prevN < offsets.length && offsets[prevN] <= prevRel) {
      prevN++;
    }
  }

  return {
    shown: text.slice(0, n),
    typing: n > 0 && n < text.length,
    done: n >= text.length,
    charIndex: n,
    justTyped: n > prevN,
  };
}

/**
 * Word-by-word streaming text (for AI replies, terminal output, or live feeds).
 */
export function evaluateStreamedText(
  text: string,
  frame: number,
  startFrame: number,
  wps = 24,
  fps = 60,
): { shown: string; done: boolean } {
  if (frame < startFrame) return { shown: '', done: false };
  const parts = text.split(/(\s+)/);
  const wordsAllowed = Math.floor(((frame - startFrame) / Math.max(1, fps)) * wps) + 1;

  let count = 0;
  let out = '';
  for (const part of parts) {
    if (!/\s+/.test(part)) {
      if (count >= wordsAllowed) {
        return { shown: out, done: false };
      }
      count++;
    }
    out += part;
  }

  return { shown: out, done: true };
}

/**
 * Frame-driven caret blink (~530ms on, ~530ms off when idle; solid while actively typing).
 */
export function isCaretVisible(
  frame: number,
  typing: boolean,
  fps = 60,
): boolean {
  if (typing) return true;
  const halfCycle = Math.max(1, Math.round(fps * 0.53));
  return Math.floor(frame / halfCycle) % 2 === 0;
}

export interface TargetInputState {
  value: string;
  isFocused: boolean;
  isTyping: boolean;
  caretVisible: boolean;
  submitted: boolean;
  enterFrame: number | null;
  activeSegment: TypingSegment | null;
}

/**
 * Evaluates the current text, focus, caret, and submit state for any named
 * input target from a compiled timeline.
 */
export function evaluateTargetInput(
  compiled: CompiledTimeline,
  target: string,
  frame: number,
): TargetInputState {
  const segments = compiled.typingSegments.filter((s) => s.target === target);
  const clicksOnTarget = compiled.clicks.filter(
    (c) => c.target === target && c.frame <= frame,
  );
  const lastClickAny = compiled.clicks
    .filter((c) => c.frame <= frame)
    .slice(-1)[0];

  const isFocused =
    (lastClickAny !== undefined && lastClickAny.target === target) ||
    segments.some((s) => frame >= s.startFrame && frame <= s.endFrame);

  let value = '';
  let isTyping = false;
  let submitted = false;
  let enterFrame: number | null = null;
  let activeSegment: TypingSegment | null = null;

  for (const seg of segments) {
    if (frame < seg.startFrame) continue;
    const res = evaluateTypedText(
      seg.text,
      frame,
      seg.startFrame,
      { cps: seg.cps, seed: seg.seed },
      compiled.fps,
    );
    value = res.shown;
    isTyping = res.typing;
    activeSegment = seg;
    if (seg.enterFrame !== undefined && frame >= seg.enterFrame) {
      submitted = true;
      enterFrame = seg.enterFrame;
    }
  }

  const focusedNow =
    isFocused && !(submitted && clicksOnTarget.length > 0 && enterFrame !== null && frame >= enterFrame);

  return {
    value,
    isFocused: focusedNow,
    isTyping,
    caretVisible: focusedNow && isCaretVisible(frame, isTyping, compiled.fps),
    submitted,
    enterFrame,
    activeSegment,
  };
}
