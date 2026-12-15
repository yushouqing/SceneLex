/**
 * Zero-asset procedural Ambient Study Soundscape synthesizer using Web Audio API.
 * Generates soothing Rain, Warm Cafe, or Forest Breeze background noise in real time
 * with 0 KB audio downloads and graceful cleanup.
 */

export type AmbientPreset = 'off' | 'rain' | 'cafe' | 'forest';

interface ActiveAmbient {
  ctx: AudioContext;
  gain: GainNode;
  sources: AudioBufferSourceNode[];
  lfo?: OscillatorNode;
}

let activeAmbient: ActiveAmbient | null = null;
let currentPreset: AmbientPreset = 'off';

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
  }
  return buffer;
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

export function stopAmbientSound(): void {
  currentPreset = 'off';
  if (!activeAmbient) return;
  const { ctx, sources, lfo } = activeAmbient;
  activeAmbient = null;
  try {
    sources.forEach((s) => {
      try { s.stop(); } catch { /* ignore */ }
    });
    try { lfo?.stop(); } catch { /* ignore */ }
    if (ctx.state !== 'closed') {
      ctx.close().catch(() => {});
    }
  } catch {
    // ignore cleanup errors
  }
}

export function getAmbientPreset(): AmbientPreset {
  return currentPreset;
}

export function setAmbientSound(preset: AmbientPreset, volume = 0.18): boolean {
  stopAmbientSound();
  if (preset === 'off' || typeof window === 'undefined') return true;

  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return false;

  try {
    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, Math.min(0.4, volume)), ctx.currentTime + 0.6);
    masterGain.connect(ctx.destination);

    const sources: AudioBufferSourceNode[] = [];
    let lfo: OscillatorNode | undefined;

    if (preset === 'rain') {
      // Soft steady rainfall: band-passed pink noise + warm low brown murmur
      const pink = ctx.createBufferSource();
      pink.buffer = createPinkNoiseBuffer(ctx, 5);
      pink.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1100;
      bp.Q.value = 0.55;
      pink.connect(bp);
      bp.connect(masterGain);
      pink.start();
      sources.push(pink);

      const brown = ctx.createBufferSource();
      brown.buffer = createBrownNoiseBuffer(ctx, 5);
      brown.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
      const lowGain = ctx.createGain();
      lowGain.gain.value = 0.45;
      brown.connect(lp);
      lp.connect(lowGain);
      lowGain.connect(masterGain);
      brown.start();
      sources.push(brown);
    } else if (preset === 'cafe') {
      // Warm cozy coffeehouse room murmur: low-passed brown noise + gentle mid resonance
      const brown = ctx.createBufferSource();
      brown.buffer = createBrownNoiseBuffer(ctx, 6);
      brown.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 460;
      brown.connect(lp);
      lp.connect(masterGain);
      brown.start();
      sources.push(brown);

      const pink = ctx.createBufferSource();
      pink.buffer = createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;
      const mid = ctx.createBiquadFilter();
      mid.type = 'bandpass';
      mid.frequency.value = 650;
      mid.Q.value = 1.2;
      const midGain = ctx.createGain();
      midGain.gain.value = 0.25;
      pink.connect(mid);
      mid.connect(midGain);
      midGain.connect(masterGain);
      pink.start();
      sources.push(pink);
    } else if (preset === 'forest') {
      // Gentle swaying breeze through leaves: slowly LFO-modulated bandpass pink noise
      const pink = ctx.createBufferSource();
      pink.buffer = createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620;
      bp.Q.value = 0.9;

      lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);
      lfo.start();

      pink.connect(bp);
      bp.connect(masterGain);
      pink.start();
      sources.push(pink);
    }

    activeAmbient = { ctx, gain: masterGain, sources, lfo };
    currentPreset = preset;
    return true;
  } catch {
    return false;
  }
}
