/**
 * Zero-asset Web Audio API tactile micro-sound synthesizer.
 * Generates soft marimba/chime feedback tones purely in memory (0 KB network cost)
 * and safely no-ops in SSR, jsdom tests, or when muted by the user.
 */

let sharedCtx: AudioContext | null = null;
let globalSoundEnabled = true;

export function setSoundEffectsEnabled(enabled: boolean): void {
  globalSoundEnabled = enabled;
}

export function isSoundEffectsEnabled(): boolean {
  return globalSoundEnabled;
}

function getAudioContext(): AudioContext | null {
  if (!globalSoundEnabled || typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    if (!sharedCtx) {
      sharedCtx = new Ctor();
    }
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  peakGain = 0.08,
  delaySec = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Graceful no-op if browser blocks autoplay
  }
}

/** Crisp soft woodblock tap when selecting a scene hotspot */
export function playTapTone(): void {
  playTone(587.33, 0.08, 'triangle', 0.055);
}

/** Ascending melodic chime that rises with Blind Recall combo streak */
export function playCorrectChime(combo = 1): void {
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const base = scale[Math.min(Math.max(0, combo - 1), scale.length - 1)];
  playTone(base, 0.14, 'sine', 0.075, 0);
  playTone(base * 1.25, 0.2, 'triangle', 0.065, 0.07);
}

/** Gentle low double-pulse when a recall guess misses */
export function playWrongBuzz(): void {
  playTone(220, 0.12, 'sawtooth', 0.035, 0);
  playTone(185, 0.16, 'sawtooth', 0.03, 0.09);
}

/** Warm 4-note harp arpeggio upon finishing a round or 5-minute lesson */
export function playCelebrationFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.28, 'triangle', 0.07, idx * 0.085);
  });
}
