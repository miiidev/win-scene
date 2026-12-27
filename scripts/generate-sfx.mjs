#!/usr/bin/env node
/**
 * Procedural royalty-free SFX generator for win-scene.
 * Generates 16-bit mono PCM WAV files at 44.1 kHz into public/sfx/:
 *   - public/sfx/click.wav (~45ms soft tactile mouse click)
 *   - public/sfx/key.wav   (~38ms soft low-profile mechanical keystroke)
 *
 * Usage:
 *   node scripts/generate-sfx.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SFX_DIR = path.join(ROOT_DIR, 'public', 'sfx');

const SAMPLE_RATE = 44100;

/** Deterministic Mulberry32 PRNG returning values in [-1, 1]. */
function createNoise(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const u = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return u * 2 - 1;
  };
}

/** Smooth raised-cosine fade-in / fade-out envelope at sample edges. */
function edgeEnvelope(i, totalSamples, fadeInMs, fadeOutMs) {
  const fadeInSamples = Math.max(1, Math.round((fadeInMs / 1000) * SAMPLE_RATE));
  const fadeOutSamples = Math.max(1, Math.round((fadeOutMs / 1000) * SAMPLE_RATE));
  let env = 1;
  if (i < fadeInSamples) {
    env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeInSamples);
  }
  const distFromEnd = totalSamples - 1 - i;
  if (distFromEnd < fadeOutSamples) {
    env *= 0.5 - 0.5 * Math.cos((Math.PI * distFromEnd) / fadeOutSamples);
  }
  return env;
}

/** Normalize samples to target peak amplitude (0..1). */
function normalize(samples, targetPeak = 0.72) {
  let maxAbs = 0;
  for (let i = 0; i < samples.length; i++) {
    const a = Math.abs(samples[i]);
    if (a > maxAbs) maxAbs = a;
  }
  if (maxAbs === 0) return samples;
  const gain = targetPeak / maxAbs;
  for (let i = 0; i < samples.length; i++) {
    samples[i] *= gain;
  }
  return samples;
}

/**
 * Soft tactile mouse click (~45ms):
 *   - Short band-limited filtered noise burst
 *   - Subtle 1.8 kHz tactile transient
 *   - Gentle low body + very quiet switch-release micro-tick
 */
function synthesizeClick() {
  const durationSec = 0.045;
  const totalSamples = Math.round(durationSec * SAMPLE_RATE);
  const samples = new Float64Array(totalSamples);
  const rand = createNoise(0x434c494b);

  // Simple one-pole bandpass state for smooth, non-harsh noise
  const lpAlpha = (2 * Math.PI * 3600) / (SAMPLE_RATE + 2 * Math.PI * 3600);
  const hpAlpha = SAMPLE_RATE / (SAMPLE_RATE + 2 * Math.PI * 900);
  let lp = 0;
  let hp = 0;
  let prevLp = 0;

  let phase1800 = 0;
  let phaseBody = 0;
  let phaseRel = 0;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;

    // Filtered noise burst
    const raw = rand();
    lp += lpAlpha * (raw - lp);
    hp = hpAlpha * (hp + lp - prevLp);
    prevLp = lp;

    const noiseEnv = Math.exp(-t / 0.0042);
    const noiseLayer = hp * noiseEnv * 0.55;

    // Subtle 1.8 kHz tactile transient (gentle downward pitch sweep)
    const fTransient = 1880 - 160 * Math.min(1, t / 0.012);
    phase1800 += (2 * Math.PI * fTransient) / SAMPLE_RATE;
    const transientEnv = Math.exp(-t / 0.0052);
    const transientLayer = Math.sin(phase1800) * transientEnv * 0.5;

    // Soft tactile body around 540 Hz
    const fBody = 580 - 90 * Math.min(1, t / 0.015);
    phaseBody += (2 * Math.PI * fBody) / SAMPLE_RATE;
    const bodyEnv = Math.exp(-t / 0.0085);
    const bodyLayer = Math.sin(phaseBody) * bodyEnv * 0.35;

    // Subtle switch release tick around 22ms
    let releaseLayer = 0;
    const tRel = t - 0.022;
    if (tRel >= 0) {
      phaseRel += (2 * Math.PI * 1450) / SAMPLE_RATE;
      releaseLayer = Math.sin(phaseRel) * Math.exp(-tRel / 0.0038) * 0.14;
    }

    const env = edgeEnvelope(i, totalSamples, 0.45, 6.0);
    samples[i] = (noiseLayer + transientLayer + bodyLayer + releaseLayer) * env;
  }

  return normalize(samples, 0.72);
}

/**
 * Soft low-profile mechanical keystroke (~38ms):
 *   - Gentle thock body around 420 Hz
 *   - Crisp 2.2 kHz keycap tap transient
 *   - Subtle damped plastic noise
 */
function synthesizeKey() {
  const durationSec = 0.038;
  const totalSamples = Math.round(durationSec * SAMPLE_RATE);
  const samples = new Float64Array(totalSamples);
  const rand = createNoise(0x4b455953);

  // Soft low-pass filter on noise (~2.8 kHz)
  const lpAlpha = (2 * Math.PI * 2800) / (SAMPLE_RATE + 2 * Math.PI * 2800);
  const hpAlpha = SAMPLE_RATE / (SAMPLE_RATE + 2 * Math.PI * 650);
  let lp = 0;
  let hp = 0;
  let prevLp = 0;

  let phaseThock = 0;
  let phaseTap = 0;
  let phaseSub = 0;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;

    // Gentle thock around 420 Hz with slight pitch settle
    const fThock = 445 - 50 * Math.min(1, t / 0.016);
    phaseThock += (2 * Math.PI * fThock) / SAMPLE_RATE;
    const thockEnv = Math.exp(-t / 0.0095);
    const thockLayer = Math.sin(phaseThock) * thockEnv * 0.62;

    // Warm low-mid desk resonance (~210 Hz)
    phaseSub += (2 * Math.PI * 210) / SAMPLE_RATE;
    const subLayer = Math.sin(phaseSub) * Math.exp(-t / 0.011) * 0.22;

    // Crisp 2.2 kHz keycap tap transient
    const fTap = 2250 - 150 * Math.min(1, t / 0.008);
    phaseTap += (2 * Math.PI * fTap) / SAMPLE_RATE;
    const tapEnv = Math.exp(-t / 0.0034);
    const tapLayer = Math.sin(phaseTap) * tapEnv * 0.36;

    // Soft filtered plastic contact noise
    const raw = rand();
    lp += lpAlpha * (raw - lp);
    hp = hpAlpha * (hp + lp - prevLp);
    prevLp = lp;
    const noiseLayer = hp * Math.exp(-t / 0.0032) * 0.34;

    const env = edgeEnvelope(i, totalSamples, 0.5, 5.5);
    samples[i] = (thockLayer + subLayer + tapLayer + noiseLayer) * env;
  }

  return normalize(samples, 0.68);
}

/** Encode mono Float64Array [-1, 1] into a 16-bit PCM WAV Buffer. */
function encodeWav16(samples, sampleRate = SAMPLE_RATE) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0, 'ascii');
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8, 'ascii');

  buffer.write('fmt ', 12, 'ascii');
  buffer.writeUInt32LE(16, 16); // PCM fmt chunk size
  buffer.writeUInt16LE(1, 20); // AudioFormat = 1 (PCM)
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);

  buffer.write('data', 36, 'ascii');
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    buffer.writeInt16LE(int16, 44 + i * 2);
  }

  return buffer;
}

function main() {
  fs.mkdirSync(SFX_DIR, { recursive: true });

  const clickSamples = synthesizeClick();
  const clickPath = path.join(SFX_DIR, 'click.wav');
  fs.writeFileSync(clickPath, encodeWav16(clickSamples));

  const keySamples = synthesizeKey();
  const keyPath = path.join(SFX_DIR, 'key.wav');
  fs.writeFileSync(keyPath, encodeWav16(keySamples));

  console.log(`Generated ${clickPath} (${clickSamples.length} samples, ~${Math.round((clickSamples.length / SAMPLE_RATE) * 1000)}ms)`);
  console.log(`Generated ${keyPath} (${keySamples.length} samples, ~${Math.round((keySamples.length / SAMPLE_RATE) * 1000)}ms)`);
}

main();
