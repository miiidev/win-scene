import React, { useMemo } from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import type { CompiledTimeline } from '../engine/types';
import { scheduleTyping } from '../engine/typing';

export interface SoundEffectsProps {
  compiled: CompiledTimeline;
  enabled?: boolean;
  volume?: number;
}

const SFX_DURATION_FRAMES = 12;

export const SoundEffects: React.FC<SoundEffectsProps> = ({
  compiled,
  enabled = true,
  volume = 0.6,
}) => {
  const clickFrames = useMemo(() => {
    const unique = new Set<number>();
    for (const click of compiled.clicks) {
      const f = Math.round(click.frame);
      if (f >= 0) {
        unique.add(f);
      }
    }
    return Array.from(unique).sort((a, b) => a - b);
  }, [compiled]);

  const keyFrames = useMemo(() => {
    const unique = new Set<number>();
    for (const seg of compiled.typingSegments) {
      const offsets = scheduleTyping(
        seg.text,
        { cps: seg.cps, seed: seg.seed },
        compiled.fps,
      );
      for (const offset of offsets) {
        const f = Math.round(seg.startFrame + offset);
        if (f >= 0) {
          unique.add(f);
        }
      }
      if (seg.enterFrame !== undefined) {
        const enterF = Math.round(seg.enterFrame);
        if (enterF >= 0) {
          unique.add(enterF);
        }
      }
    }
    return Array.from(unique).sort((a, b) => a - b);
  }, [compiled]);

  if (!enabled || volume <= 0) {
    return null;
  }

  const clampedVolume = Math.max(0, Math.min(1, volume));
  const clickSrc = staticFile('sfx/click.wav');
  const keySrc = staticFile('sfx/key.wav');

  return (
    <>
      {clickFrames.map((frame) => (
        <Sequence
          key={`sfx-click-${frame}`}
          from={frame}
          durationInFrames={SFX_DURATION_FRAMES}
        >
          <Audio src={clickSrc} volume={clampedVolume} />
        </Sequence>
      ))}
      {keyFrames.map((frame) => (
        <Sequence
          key={`sfx-key-${frame}`}
          from={frame}
          durationInFrames={SFX_DURATION_FRAMES}
        >
          <Audio src={keySrc} volume={clampedVolume * 0.75} />
        </Sequence>
      ))}
    </>
  );
};
