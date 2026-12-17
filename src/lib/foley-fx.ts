/**
 * SceneLex 6.0 Procedural World Foley Engine (0 KB audio downloads).
 * Synthesizes subtle, realistic 120–240ms physical micro-soundscapes via Web Audio API
 * matched to the semantic object clicked in the 3D clay diorama (water splash, espresso steam,
 * acoustic guitar chord, camera shutter, keyboard tap, airport chime, clock tick, page turn, etc.).
 */

import { isSoundEffectsEnabled } from './sound-fx';

type FoleyCategory =
  | 'water'
  | 'steam'
  | 'chop'
  | 'guitar'
  | 'camera'
  | 'keyboard'
  | 'bell'
  | 'paper'
  | 'door'
  | 'airplane'
  | 'heartbeat'
  | 'wind'
  | 'clay';

let foleyCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined' || !isSoundEffectsEnabled()) return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    if (!foleyCtx || foleyCtx.state === 'closed') {
      foleyCtx = new AudioCtx();
    }
    if (foleyCtx.state === 'suspended') {
      foleyCtx.resume().catch(() => {});
    }
    return foleyCtx;
  } catch {
    return null;
  }
}

export function classifyFoleyCategory(word: string, sceneSlug = ''): FoleyCategory {
  const text = `${word} ${sceneSlug}`.toLowerCase();
  if (/\b(sink|rinse|wash|water|bath|shower|ocean|sea|swim|kayak|dish|faucet|rain|soup)\b/.test(text)) return 'water';
  if (/\b(espresso|coffee|latte|tea|kettle|steam|microwave|oven|stove|preheat|fry|pan|iron)\b/.test(text)) return 'steam';
  if (/\b(chop|cut|knife|board|slice|peel|bread|vegetable|fruit|cook|blender)\b/.test(text)) return 'chop';
  if (/\b(guitar|music|piano|concert|song|band|violin|drum|hobby|sing)\b/.test(text)) return 'guitar';
  if (/\b(camera|photo|tripod|picture|lens|selfie|scan|qr)\b/.test(text)) return 'camera';
  if (/\b(keyboard|laptop|monitor|webcam|computer|mouse|type|code|server|password|2fa|phishing|spreadsheet)\b/.test(text))
    return 'keyboard';
  if (/\b(alarm|clock|bell|timer|reception|check-in|hotel|doorbell|phone|call|ring|schedule|deadline)\b/.test(text))
    return 'bell';
  if (/\b(book|textbook|paper|resume|letter|outline|citation|draft|rubric|passport|menu|newspaper|calendar|notes|binder|sketchbook|map)\b/.test(text))
    return 'paper';
  if (/\b(refrigerator|freezer|cabinet|drawer|closet|door|trunk|washer|dishwasher|locker|parcel|box)\b/.test(text))
    return 'door';
  if (/\b(airport|gate|boarding|flight|plane|customs|baggage|security|terminal|airline)\b/.test(text))
    return 'airplane';
  if (/\b(clinic|health|doctor|nurse|medicine|prescription|hospital|insurance|copay|blood|heart)\b/.test(text))
    return 'heartbeat';
  if (/\b(weather|wind|breeze|cloud|storm|mountain|snow|hike|trail|forest|tent|park|sky|cosmos|star)\b/.test(text))
    return 'wind';
  return 'clay';
}

function playFilteredNoise(
  ctx: AudioContext,
  duration: number,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  peakGain: number
) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqStart, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), ctx.currentTime + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(peakGain, ctx.currentTime + Math.min(0.02, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start();
  src.stop(ctx.currentTime + duration + 0.02);
}

function playTone(
  ctx: AudioContext,
  type: OscillatorType,
  freqStart: number,
  freqEnd: number,
  startOffset: number,
  duration: number,
  peakGain: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, t0);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + duration);
  }
  gain.gain.setValueAtTime(0.0008, t0);
  gain.gain.linearRampToValueAtTime(peakGain, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

/**
 * Triggers a gentle, non-intrusive 120–240ms real-world Foley cue paired to the clicked word.
 */
export function playObjectFoley(word: string, sceneSlug = ''): FoleyCategory {
  const category = classifyFoleyCategory(word, sceneSlug);
  const ctx = getCtx();
  if (!ctx) return category;

  try {
    switch (category) {
      case 'water':
        playFilteredNoise(ctx, 0.17, 'bandpass', 900, 1900, 0.06);
        playTone(ctx, 'sine', 620, 980, 0.04, 0.09, 0.045);
        break;
      case 'steam':
        playFilteredNoise(ctx, 0.22, 'highpass', 2400, 1400, 0.055);
        break;
      case 'chop':
        playTone(ctx, 'triangle', 260, 110, 0, 0.055, 0.09);
        playTone(ctx, 'triangle', 280, 120, 0.085, 0.055, 0.075);
        break;
      case 'guitar':
        playTone(ctx, 'triangle', 329.6, 329.6, 0, 0.24, 0.055);
        playTone(ctx, 'triangle', 440, 440, 0.03, 0.22, 0.05);
        playTone(ctx, 'triangle', 554.4, 554.4, 0.06, 0.2, 0.045);
        break;
      case 'camera':
        playFilteredNoise(ctx, 0.045, 'bandpass', 3200, 1800, 0.09);
        playTone(ctx, 'square', 900, 320, 0.04, 0.04, 0.04);
        break;
      case 'keyboard':
        playTone(ctx, 'triangle', 1200, 480, 0, 0.032, 0.06);
        playTone(ctx, 'triangle', 1350, 520, 0.055, 0.032, 0.05);
        break;
      case 'bell':
        playTone(ctx, 'sine', 1046.5, 1046.5, 0, 0.22, 0.055);
        playTone(ctx, 'sine', 1568, 1568, 0.04, 0.18, 0.035);
        break;
      case 'paper':
        playFilteredNoise(ctx, 0.13, 'bandpass', 1800, 3200, 0.05);
        break;
      case 'door':
        playTone(ctx, 'sine', 165, 95, 0, 0.09, 0.08);
        playTone(ctx, 'triangle', 340, 210, 0.06, 0.05, 0.045);
        break;
      case 'airplane':
        // Warm airport PA two-tone chime (E5 -> C5)
        playTone(ctx, 'sine', 659.3, 659.3, 0, 0.14, 0.055);
        playTone(ctx, 'sine', 523.3, 523.3, 0.11, 0.18, 0.055);
        break;
      case 'heartbeat':
        playTone(ctx, 'sine', 120, 75, 0, 0.07, 0.08);
        playTone(ctx, 'sine', 110, 70, 0.1, 0.08, 0.065);
        break;
      case 'wind':
        playFilteredNoise(ctx, 0.24, 'bandpass', 520, 920, 0.05);
        break;
      default:
        // Soft tactile matte-clay pop
        playTone(ctx, 'sine', 420, 640, 0, 0.075, 0.05);
        break;
    }
  } catch {
    // Ignore audio context edge failures
  }
  return category;
}
