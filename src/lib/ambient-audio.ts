/**
 * Zero-asset procedural Ambient Study Soundscape synthesizer using Web Audio API.
 *
 * Studio-tuned acoustic design:
 * - Warm master bus: sub-rumble highpass -> body lowshelf -> silky ear-safe highshelf -> gentle compressor.
 * - Properly RMS-normalized 8s seamless noise buffers (stereo decorrelated L/R channels).
 * - Organic evolving soundscapes: drifting multi-rate LFOs, stereo pan travel, and soft stochastic acoustic events.
 * - 0 KB downloads, smooth crossfaded fades, full cleanup on switch/unmount.
 */

export type AmbientPreset =
  | 'off'
  | 'rain'
  | 'cafe'
  | 'forest'
  | 'ocean'
  | 'fireplace'
  | 'thunder'
  | 'night'
  | 'stream'
  | 'train'
  | 'library'
  | 'wind'
  | 'fan'
  | 'singingbowl';

export const AMBIENT_PRESET_IDS: readonly AmbientPreset[] = [
  'off',
  'rain',
  'cafe',
  'forest',
  'ocean',
  'fireplace',
  'thunder',
  'night',
  'stream',
  'train',
  'library',
  'wind',
  'fan',
  'singingbowl',
];

interface ActiveAmbient {
  ctx: AudioContext;
  gain: GainNode;
  sources: AudioBufferSourceNode[];
  oscillators: OscillatorNode[];
  timers: Array<ReturnType<typeof setInterval> | ReturnType<typeof setTimeout>>;
}

let activeAmbient: ActiveAmbient | null = null;
let currentPreset: AmbientPreset = 'off';
let currentVolume = 0.62;

function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 0.62;
  return Math.max(0.05, Math.min(1.0, volume));
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Normalizes a stereo AudioBuffer so every channel has a consistent target RMS loudness,
 * preventing quiet presets after filtering.
 */
function normalizeBuffer(buffer: AudioBuffer, targetRms: number, peakLimit = 0.92): AudioBuffer {
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    let sumSq = 0;
    for (let i = 0; i < data.length; i++) {
      sumSq += data[i] * data[i];
    }
    const rms = Math.sqrt(sumSq / Math.max(1, data.length));
    if (rms < 1e-6) continue;
    const scale = targetRms / rms;
    for (let i = 0; i < data.length; i++) {
      const v = data[i] * scale;
      // Soft clip via tanh so peaks stay silky and never crackle
      data[i] = Math.abs(v) > peakLimit ? Math.tanh(v) * peakLimit : v;
    }
  }
  return buffer;
}

/**
 * Smoothly crossfades the tail into the head of a noise buffer so loops never click.
 */
function makeSeamlessLoop(buffer: AudioBuffer, fadeSamples = 2048): AudioBuffer {
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    const len = data.length;
    const fade = Math.min(fadeSamples, Math.floor(len / 8));
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      data[i] = data[i] * t + data[len - fade + i] * (1 - t);
    }
  }
  return buffer;
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 8): AudioBuffer {
  const length = Math.max(1024, Math.floor(ctx.sampleRate * seconds));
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
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
    }
  }
  return makeSeamlessLoop(normalizeBuffer(buffer, 0.24));
}

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 8): AudioBuffer {
  const length = Math.max(1024, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      // Gentle DC leak prevents drift
      data[i] = last;
    }
  }
  return makeSeamlessLoop(normalizeBuffer(buffer, 0.28));
}

/**
 * Generates warm organic wood-crackle snaps (softer exponential envelopes, zero harsh white spikes).
 */
function createWarmCrackleBuffer(ctx: AudioContext, seconds = 8): AudioBuffer {
  const length = Math.max(1024, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let i = 0;
    while (i < length) {
      if (Math.random() < 0.00045) {
        const amp = rand(0.32, 0.85);
        const burst = Math.floor(rand(45, 160));
        let last = 0;
        for (let k = 0; k < burst && i + k < length; k++) {
          const env = Math.sin((k / Math.min(8, burst)) * Math.PI * 0.5) * Math.exp(-k / (burst * 0.34));
          const raw = Math.random() * 2 - 1;
          // 1-pole low-pass inside crackle keeps snaps warm and woody
          last = last * 0.55 + raw * 0.45;
          data[i + k] = last * amp * (k < 8 ? env : Math.exp(-k / (burst * 0.34)));
        }
        i += burst;
      } else {
        i += 1;
      }
    }
  }
  return makeSeamlessLoop(buffer, 1024);
}

/**
 * Creates a soft stereo-panned node if supported, falling back to a plain GainNode.
 */
function createPanner(ctx: AudioContext, pan = 0): AudioNode & { pan?: AudioParam } {
  if (typeof ctx.createStereoPanner === 'function') {
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    return p;
  }
  return ctx.createGain();
}

function addLfo(
  ctx: AudioContext,
  oscillators: OscillatorNode[],
  freq: number,
  amount: number,
  target: AudioParam,
  type: OscillatorType = 'sine'
): OscillatorNode {
  const lfo = ctx.createOscillator();
  lfo.type = type;
  lfo.frequency.value = freq;
  const mod = ctx.createGain();
  mod.gain.value = amount;
  lfo.connect(mod);
  mod.connect(target);
  lfo.start();
  oscillators.push(lfo);
  return lfo;
}

function connectLoop(
  ctx: AudioContext,
  buffer: AudioBuffer,
  dest: AudioNode,
  sources: AudioBufferSourceNode[],
  playbackRate = 1
): AudioBufferSourceNode {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  if (playbackRate !== 1 && src.playbackRate) {
    src.playbackRate.value = playbackRate;
  }
  src.connect(dest);
  src.start(0);
  sources.push(src);
  return src;
}

/**
 * Builds a warm, fatigue-free master processing chain so every preset sounds full, lush, and silky.
 */
function createMasterBus(ctx: AudioContext, targetVolume: number): { input: AudioNode; gain: GainNode } {
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 34;

  const warmShelf = ctx.createBiquadFilter();
  warmShelf.type = 'lowshelf';
  warmShelf.frequency.value = 210;
  warmShelf.gain.value = 2.5;

  const silkShelf = ctx.createBiquadFilter();
  silkShelf.type = 'highshelf';
  silkShelf.frequency.value = 3800;
  silkShelf.gain.value = -5.5;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(targetVolume, ctx.currentTime + 0.35);

  hp.connect(warmShelf);
  warmShelf.connect(silkShelf);

  if (typeof ctx.createDynamicsCompressor === 'function') {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 24;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.02;
    comp.release.value = 0.25;
    silkShelf.connect(comp);
    comp.connect(masterGain);
  } else {
    silkShelf.connect(masterGain);
  }

  masterGain.connect(ctx.destination);
  return { input: hp, gain: masterGain };
}

export function stopAmbientSound(): void {
  currentPreset = 'off';
  if (!activeAmbient) return;
  const { ctx, sources, oscillators, timers } = activeAmbient;
  activeAmbient = null;
  try {
    timers.forEach((id) => {
      clearInterval(id as ReturnType<typeof setInterval>);
      clearTimeout(id as ReturnType<typeof setTimeout>);
    });
    sources.forEach((s) => {
      try { s.stop(); } catch { /* ignore */ }
    });
    oscillators.forEach((o) => {
      try { o.stop(); } catch { /* ignore */ }
    });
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

export function setAmbientVolume(volume: number): void {
  currentVolume = clampVolume(volume);
  if (!activeAmbient) return;
  const { ctx, gain } = activeAmbient;
  try {
    gain.gain.setTargetAtTime(currentVolume, ctx.currentTime, 0.06);
  } catch {
    // ignore audio param errors in minimal mocks
  }
}

export function setAmbientSound(preset: AmbientPreset, volume = currentVolume): boolean {
  stopAmbientSound();
  currentVolume = clampVolume(volume);
  if (preset === 'off' || typeof window === 'undefined') return true;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return false;

  try {
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      ctx.resume().catch(() => {});
    }

    const { input: bus, gain: masterGain } = createMasterBus(ctx, currentVolume);
    const sources: AudioBufferSourceNode[] = [];
    const oscillators: OscillatorNode[] = [];
    const timers: Array<ReturnType<typeof setInterval> | ReturnType<typeof setTimeout>> = [];
    const session: ActiveAmbient = { ctx, gain: masterGain, sources, oscillators, timers };
    activeAmbient = session;
    currentPreset = preset;

    const isAlive = () => activeAmbient === session && ctx.state !== 'closed';

    if (preset === 'rain') {
      // Cozy stereo window rain: warm indoor bed + breathing rain sheet + soft glass raindrops
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const rainSheet = ctx.createBiquadFilter();
      rainSheet.type = 'lowpass';
      rainSheet.frequency.value = 1950;
      const sheetGain = ctx.createGain();
      sheetGain.gain.value = 0.72;
      rainSheet.connect(sheetGain);
      sheetGain.connect(bus);
      addLfo(ctx, oscillators, 0.11, 520, rainSheet.frequency);
      addLfo(ctx, oscillators, 0.075, 0.2, sheetGain.gain);
      connectLoop(ctx, pink, rainSheet, sources);

      const indoorBody = ctx.createBiquadFilter();
      indoorBody.type = 'lowpass';
      indoorBody.frequency.value = 360;
      const bodyGain = ctx.createGain();
      bodyGain.gain.value = 0.65;
      indoorBody.connect(bodyGain);
      bodyGain.connect(bus);
      connectLoop(ctx, brown, indoorBody, sources);

      const spawnDrop = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        const f = rand(460, 1080);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.58, now + 0.055);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0005, now);
        env.gain.exponentialRampToValueAtTime(rand(0.045, 0.11), now + 0.006);
        env.gain.exponentialRampToValueAtTime(0.0005, now + 0.068);
        const pan = createPanner(ctx, rand(-0.75, 0.75));
        osc.connect(env);
        env.connect(pan);
        pan.connect(bus);
        osc.start(now);
        osc.stop(now + 0.08);
      };
      timers.push(setInterval(() => {
        spawnDrop();
        if (Math.random() < 0.55) {
          timers.push(setTimeout(spawnDrop, rand(90, 260)));
        }
      }, 340));
    } else if (preset === 'cafe') {
      // Cozy cafe murmur: breathing warm crowd swells + subtle ceramic cup clinks + steam hiss
      const brown = createBrownNoiseBuffer(ctx, 8);
      const pink = createPinkNoiseBuffer(ctx, 8);

      const roomLp = ctx.createBiquadFilter();
      roomLp.type = 'lowpass';
      roomLp.frequency.value = 480;
      const roomGain = ctx.createGain();
      roomGain.gain.value = 0.75;
      roomLp.connect(roomGain);
      roomGain.connect(bus);
      addLfo(ctx, oscillators, 0.09, 0.18, roomGain.gain);
      connectLoop(ctx, brown, roomLp, sources);

      // Two drifting voice-formant murmur layers panned gently apart
      [
        { freq: 420, pan: -0.45, rate: 0.17, level: 0.42 },
        { freq: 760, pan: 0.45, rate: 0.23, level: 0.34 },
      ].forEach(({ freq, pan, rate, level }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = freq;
        bp.Q.value = 0.85;
        const g = ctx.createGain();
        g.gain.value = level;
        const p = createPanner(ctx, pan);
        bp.connect(g);
        g.connect(p);
        p.connect(bus);
        addLfo(ctx, oscillators, rate, 180, bp.frequency);
        addLfo(ctx, oscillators, rate * 0.7, level * 0.45, g.gain);
        connectLoop(ctx, pink, bp, sources, pan < 0 ? 0.96 : 1.04);
      });

      // Soft ceramic cup clink every few seconds
      const clink = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const base = rand(1180, 1620);
        const pan = createPanner(ctx, rand(-0.65, 0.65));
        pan.connect(bus);
        [1, 1.48].forEach((ratio, idx) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = base * ratio;
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0005, now);
          env.gain.exponentialRampToValueAtTime(idx === 0 ? 0.08 : 0.035, now + 0.008);
          env.gain.exponentialRampToValueAtTime(0.0005, now + 0.22);
          osc.connect(env);
          env.connect(pan);
          osc.start(now);
          osc.stop(now + 0.25);
        });
      };
      // Gentle espresso steam puff
      const steam = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = pink;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1600;
        bp.Q.value = 0.7;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.24, now + 0.45);
        env.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
        const pan = createPanner(ctx, rand(-0.5, 0.5));
        src.connect(bp);
        bp.connect(env);
        env.connect(pan);
        pan.connect(bus);
        src.start(now);
        src.stop(now + 1.9);
      };
      timers.push(setTimeout(clink, 900));
      timers.push(setInterval(() => {
        if (Math.random() < 0.75) clink();
      }, 3600));
      timers.push(setInterval(() => {
        if (Math.random() < 0.45) steam();
      }, 7200));
    } else if (preset === 'forest') {
      // Lush swaying pine canopy + warm melodic birdsong whistles
      const pink = createPinkNoiseBuffer(ctx, 8);
      [
        { base: 460, range: 220, rate: 0.11, pan: -0.5, level: 0.68 },
        { base: 720, range: 280, rate: 0.085, pan: 0.5, level: 0.52 },
      ].forEach(({ base, range, rate, pan, level }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = base;
        bp.Q.value = 0.65;
        const g = ctx.createGain();
        g.gain.value = level;
        const p = createPanner(ctx, pan);
        bp.connect(g);
        g.connect(p);
        p.connect(bus);
        addLfo(ctx, oscillators, rate, range, bp.frequency);
        addLfo(ctx, oscillators, rate * 0.8, level * 0.42, g.gain);
        if (p.pan) addLfo(ctx, oscillators, 0.06, 0.35, p.pan);
        connectLoop(ctx, pink, bp, sources);
      });

      const birdChirp = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const pan = createPanner(ctx, rand(-0.7, 0.7));
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2800;
        lp.connect(pan);
        pan.connect(bus);
        const notes = Math.random() < 0.5 ? [1180, 1480] : [1320, 1760, 1480];
        notes.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          const t = now + idx * 0.16;
          osc.frequency.setValueAtTime(f * 0.94, t);
          osc.frequency.exponentialRampToValueAtTime(f * 1.06, t + 0.06);
          osc.frequency.exponentialRampToValueAtTime(f * 0.98, t + 0.14);
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0005, t);
          env.gain.exponentialRampToValueAtTime(0.11, t + 0.035);
          env.gain.exponentialRampToValueAtTime(0.0005, t + 0.15);
          osc.connect(env);
          env.connect(lp);
          osc.start(t);
          osc.stop(t + 0.16);
        });
      };
      timers.push(setTimeout(birdChirp, 600));
      timers.push(setInterval(() => {
        if (Math.random() < 0.8) birdChirp();
      }, 3200));
    } else if (preset === 'ocean') {
      // Dynamic surf: rhythmic rolling tide + bright foam crest traveling across stereo field
      const brown = createBrownNoiseBuffer(ctx, 8);
      const pink = createPinkNoiseBuffer(ctx, 8);

      const tideLp = ctx.createBiquadFilter();
      tideLp.type = 'lowpass';
      tideLp.frequency.value = 240;
      const tideGain = ctx.createGain();
      tideGain.gain.value = 0.65;
      tideLp.connect(tideGain);
      tideGain.connect(bus);
      addLfo(ctx, oscillators, 0.09, 0.25, tideGain.gain);
      connectLoop(ctx, brown, tideLp, sources);

      const waveBody = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const dur = rand(5.2, 6.8);
        const peak = now + dur * 0.36;

        const surfSrc = ctx.createBufferSource();
        surfSrc.buffer = brown;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(220, now);
        lp.frequency.exponentialRampToValueAtTime(920, peak);
        lp.frequency.exponentialRampToValueAtTime(220, now + dur);

        const foamSrc = ctx.createBufferSource();
        foamSrc.buffer = pink;
        const foamBp = ctx.createBiquadFilter();
        foamBp.type = 'bandpass';
        foamBp.frequency.setValueAtTime(600, now);
        foamBp.frequency.exponentialRampToValueAtTime(1650, peak + 0.15);
        foamBp.frequency.exponentialRampToValueAtTime(580, now + dur);
        foamBp.Q.value = 0.55;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.01, now);
        env.gain.exponentialRampToValueAtTime(0.88, peak);
        env.gain.exponentialRampToValueAtTime(0.01, now + dur);

        const foamEnv = ctx.createGain();
        foamEnv.gain.setValueAtTime(0.005, now);
        foamEnv.gain.exponentialRampToValueAtTime(0.45, peak + 0.12);
        foamEnv.gain.exponentialRampToValueAtTime(0.005, now + dur * 0.95);

        const pan = createPanner(ctx, rand(-0.45, 0.45));
        if (pan.pan) {
          const dir = Math.random() < 0.5 ? 1 : -1;
          pan.pan.setValueAtTime(-0.45 * dir, now);
          pan.pan.linearRampToValueAtTime(0.45 * dir, now + dur);
        }

        surfSrc.connect(lp);
        lp.connect(env);
        env.connect(pan);
        foamSrc.connect(foamBp);
        foamBp.connect(foamEnv);
        foamEnv.connect(pan);
        pan.connect(bus);

        surfSrc.start(now);
        foamSrc.start(now);
        surfSrc.stop(now + dur + 0.1);
        foamSrc.stop(now + dur + 0.1);
      };
      waveBody();
      timers.push(setInterval(waveBody, 4900));
    } else if (preset === 'fireplace') {
      // Warm roaring hearth + cozy wood-flame flicker + woody mid-range crackles
      const brown = createBrownNoiseBuffer(ctx, 8);
      const crackle = createWarmCrackleBuffer(ctx, 8);

      const hearthLp = ctx.createBiquadFilter();
      hearthLp.type = 'lowpass';
      hearthLp.frequency.value = 280;
      const hearthGain = ctx.createGain();
      hearthGain.gain.value = 0.92;
      hearthLp.connect(hearthGain);
      hearthGain.connect(bus);
      addLfo(ctx, oscillators, 0.31, 95, hearthLp.frequency);
      addLfo(ctx, oscillators, 0.19, 0.24, hearthGain.gain);
      connectLoop(ctx, brown, hearthLp, sources);

      const crackleBp = ctx.createBiquadFilter();
      crackleBp.type = 'bandpass';
      crackleBp.frequency.value = 1150;
      crackleBp.Q.value = 0.7;
      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 1.35;
      crackleBp.connect(crackleGain);
      crackleGain.connect(bus);
      connectLoop(ctx, crackle, crackleBp, sources);

      const logPop = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        const f = rand(210, 480);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.45, now + 0.045);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(rand(0.18, 0.32), now + 0.005);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        const pan = createPanner(ctx, rand(-0.55, 0.55));
        osc.connect(env);
        env.connect(pan);
        pan.connect(bus);
        osc.start(now);
        osc.stop(now + 0.06);
      };
      timers.push(setInterval(() => {
        if (Math.random() < 0.78) logPop();
      }, 1150));
    } else if (preset === 'thunder') {
      // Full heavy storm rain + sweeping stereo distant rolling thunder booms
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const rainLp = ctx.createBiquadFilter();
      rainLp.type = 'lowpass';
      rainLp.frequency.value = 2250;
      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.72;
      rainLp.connect(rainGain);
      rainGain.connect(bus);
      addLfo(ctx, oscillators, 0.14, 650, rainLp.frequency);
      addLfo(ctx, oscillators, 0.1, 0.22, rainGain.gain);
      connectLoop(ctx, pink, rainLp, sources);

      const subLp = ctx.createBiquadFilter();
      subLp.type = 'lowpass';
      subLp.frequency.value = 340;
      const subGain = ctx.createGain();
      subGain.gain.value = 0.62;
      subLp.connect(subGain);
      subGain.connect(bus);
      connectLoop(ctx, brown, subLp, sources);

      const boom = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const burst = ctx.createBufferSource();
        burst.buffer = brown;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(185, now);
        lp.frequency.exponentialRampToValueAtTime(90, now + 4.8);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(1.25, now + 0.32);
        env.gain.exponentialRampToValueAtTime(0.52, now + 1.4);
        env.gain.exponentialRampToValueAtTime(0.85, now + 2.1);
        env.gain.exponentialRampToValueAtTime(0.001, now + 5.2);
        const pan = createPanner(ctx, rand(-0.6, 0.6));
        if (pan.pan) pan.pan.linearRampToValueAtTime(rand(-0.5, 0.5), now + 5.0);
        burst.connect(lp);
        lp.connect(env);
        env.connect(pan);
        pan.connect(bus);
        burst.start(now);
        burst.stop(now + 5.4);
      };
      timers.push(setTimeout(boom, 700));
      timers.push(setInterval(() => {
        if (Math.random() < 0.8) boom();
      }, 6800));
    } else if (preset === 'night') {
      // Warm velvet summer dusk + gentle musical low-passed crickets + distant warm owl hoot
      const pink = createPinkNoiseBuffer(ctx, 8);
      const duskLp = ctx.createBiquadFilter();
      duskLp.type = 'lowpass';
      duskLp.frequency.value = 460;
      const duskGain = ctx.createGain();
      duskGain.gain.value = 0.65;
      duskLp.connect(duskGain);
      duskGain.connect(bus);
      addLfo(ctx, oscillators, 0.08, 160, duskLp.frequency);
      addLfo(ctx, oscillators, 0.12, 0.18, duskGain.gain);
      connectLoop(ctx, pink, duskLp, sources);

      // Gentle warm cricket pulse (2.4–2.9 kHz filtered lowpass so zero ear piercing!)
      const cricketChirp = (freq: number, panPos: number) => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 3100;
        const pan = createPanner(ctx, panPos);
        lp.connect(pan);
        pan.connect(bus);
        for (let pulse = 0; pulse < 3; pulse++) {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          const start = now + pulse * 0.095;
          osc.frequency.setValueAtTime(freq, start);
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0005, start);
          env.gain.exponentialRampToValueAtTime(0.075, start + 0.025);
          env.gain.exponentialRampToValueAtTime(0.0005, start + 0.082);
          osc.connect(env);
          env.connect(lp);
          osc.start(start);
          osc.stop(start + 0.09);
        }
      };
      const owlHoot = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const pan = createPanner(ctx, rand(-0.6, 0.6));
        pan.connect(bus);
        [0, 0.42].forEach((offset, i) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          const t = now + offset;
          osc.frequency.setValueAtTime(i === 0 ? 330 : 285, t);
          osc.frequency.exponentialRampToValueAtTime(i === 0 ? 310 : 262, t + 0.34);
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0005, t);
          env.gain.exponentialRampToValueAtTime(0.14, t + 0.08);
          env.gain.exponentialRampToValueAtTime(0.0005, t + 0.38);
          osc.connect(env);
          env.connect(pan);
          osc.start(t);
          osc.stop(t + 0.4);
        });
      };
      timers.push(setTimeout(() => cricketChirp(2520, -0.45), 350));
      timers.push(setInterval(() => cricketChirp(rand(2380, 2680), rand(-0.65, -0.2)), 1450));
      timers.push(setInterval(() => {
        if (Math.random() < 0.72) cricketChirp(rand(2720, 2960), rand(0.2, 0.65));
      }, 2100));
      timers.push(setTimeout(owlHoot, 2400));
      timers.push(setInterval(() => {
        if (Math.random() < 0.6) owlHoot();
      }, 7800));
    } else if (preset === 'stream') {
      // Rich 3-layer babbling brook + musical pentatonic water bubble bloops
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const flow = ctx.createBiquadFilter();
      flow.type = 'lowpass';
      flow.frequency.value = 520;
      const flowGain = ctx.createGain();
      flowGain.gain.value = 0.78;
      flow.connect(flowGain);
      flowGain.connect(bus);
      addLfo(ctx, oscillators, 0.21, 140, flow.frequency);
      connectLoop(ctx, brown, flow, sources);

      [
        { base: 780, range: 280, rate: 0.34, pan: -0.5, level: 0.52 },
        { base: 1450, range: 420, rate: 0.47, pan: 0.5, level: 0.38 },
      ].forEach(({ base, range, rate, pan, level }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = base;
        bp.Q.value = 0.9;
        const g = ctx.createGain();
        g.gain.value = level;
        const p = createPanner(ctx, pan);
        bp.connect(g);
        g.connect(p);
        p.connect(bus);
        addLfo(ctx, oscillators, rate, range, bp.frequency);
        addLfo(ctx, oscillators, rate * 0.6, level * 0.35, g.gain);
        connectLoop(ctx, pink, bp, sources);
      });

      const bloop = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        const base = rand(360, 690);
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.55, now + 0.085);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0005, now);
        env.gain.exponentialRampToValueAtTime(rand(0.08, 0.14), now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.0005, now + 0.12);
        const pan = createPanner(ctx, rand(-0.7, 0.7));
        osc.connect(env);
        env.connect(pan);
        pan.connect(bus);
        osc.start(now);
        osc.stop(now + 0.13);
      };
      timers.push(setInterval(() => {
        bloop();
        if (Math.random() < 0.6) timers.push(setTimeout(bloop, rand(110, 290)));
      }, 540));
    } else if (preset === 'train') {
      // Cozy sleeper train carriage: deep soothing sway + warm wooden-tie da-dum ... da-dum rhythm
      const brown = createBrownNoiseBuffer(ctx, 8);
      const pink = createPinkNoiseBuffer(ctx, 8);

      const hum = ctx.createBiquadFilter();
      hum.type = 'lowpass';
      hum.frequency.value = 195;
      const humGain = ctx.createGain();
      humGain.gain.value = 0.9;
      const panHum = createPanner(ctx, 0);
      if (panHum.pan) addLfo(ctx, oscillators, 0.25, 0.2, panHum.pan);
      hum.connect(humGain);
      humGain.connect(panHum);
      panHum.connect(bus);
      addLfo(ctx, oscillators, 0.13, 45, hum.frequency);
      connectLoop(ctx, brown, hum, sources);

      const rush = ctx.createBiquadFilter();
      rush.type = 'bandpass';
      rush.frequency.value = 620;
      rush.Q.value = 0.6;
      const rushGain = ctx.createGain();
      rushGain.gain.value = 0.24;
      rush.connect(rushGain);
      rushGain.connect(bus);
      addLfo(ctx, oscillators, 0.22, 0.12, rushGain.gain);
      connectLoop(ctx, pink, rush, sources);

      const railPair = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const intensity = rand(0.75, 1.05);
        [0, 0.18].forEach((offset, idx) => {
          const hit = ctx.createBufferSource();
          hit.buffer = brown;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = idx === 0 ? 155 : 195;
          bp.Q.value = 1.1;
          const env = ctx.createGain();
          const t = now + offset;
          env.gain.setValueAtTime(0.001, t);
          env.gain.exponentialRampToValueAtTime((idx === 0 ? 0.95 : 0.78) * intensity, t + 0.025);
          env.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
          hit.connect(bp);
          bp.connect(env);
          env.connect(bus);
          hit.start(t);
          hit.stop(t + 0.16);
        });
      };
      railPair();
      timers.push(setInterval(railPair, 920));
    } else if (preset === 'library') {
      // Warm velvet quiet room + soft page turn rustles + muted woody pendulum clock tick
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const warmRoom = ctx.createBiquadFilter();
      warmRoom.type = 'lowpass';
      warmRoom.frequency.value = 340;
      const roomGain = ctx.createGain();
      roomGain.gain.value = 0.76;
      warmRoom.connect(roomGain);
      roomGain.connect(bus);
      addLfo(ctx, oscillators, 0.08, 0.16, roomGain.gain);
      connectLoop(ctx, brown, warmRoom, sources);

      const pageTurn = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = pink;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1100, now);
        bp.frequency.exponentialRampToValueAtTime(1950, now + 0.25);
        bp.Q.value = 0.85;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.32, now + 0.12);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        const pan = createPanner(ctx, rand(-0.6, 0.6));
        src.connect(bp);
        bp.connect(env);
        env.connect(pan);
        pan.connect(bus);
        src.start(now);
        src.stop(now + 0.48);
      };

      const woodTick = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(Math.random() < 0.5 ? 360 : 320, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.028);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0005, now);
        env.gain.exponentialRampToValueAtTime(0.16, now + 0.005);
        env.gain.exponentialRampToValueAtTime(0.0005, now + 0.042);
        osc.connect(env);
        env.connect(bus);
        osc.start(now);
        osc.stop(now + 0.05);
      };
      timers.push(setTimeout(pageTurn, 1600));
      timers.push(setInterval(() => {
        if (Math.random() < 0.72) pageTurn();
      }, 4800));
      timers.push(setInterval(woodTick, 1000));
    } else if (preset === 'wind') {
      // Silky sweeping alpine gusts (gentle Q=1.5 so it sighs smoothly instead of whistling sharply)
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const baseLp = ctx.createBiquadFilter();
      baseLp.type = 'lowpass';
      baseLp.frequency.value = 320;
      const baseGain = ctx.createGain();
      baseGain.gain.value = 0.62;
      baseLp.connect(baseGain);
      baseGain.connect(bus);
      addLfo(ctx, oscillators, 0.08, 0.22, baseGain.gain);
      connectLoop(ctx, brown, baseLp, sources);

      [
        { base: 340, range: 210, rate: 0.11, pan: -0.5, level: 0.72 },
        { base: 560, range: 280, rate: 0.075, pan: 0.5, level: 0.52 },
      ].forEach(({ base, range, rate, pan, level }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = base;
        bp.Q.value = 1.5;
        const g = ctx.createGain();
        g.gain.value = level;
        const p = createPanner(ctx, pan);
        bp.connect(g);
        g.connect(p);
        p.connect(bus);
        addLfo(ctx, oscillators, rate, range, bp.frequency);
        addLfo(ctx, oscillators, rate * 0.85, level * 0.45, g.gain);
        if (p.pan) addLfo(ctx, oscillators, 0.07, 0.45, p.pan);
        connectLoop(ctx, pink, bp, sources);
      });
    } else if (preset === 'fan') {
      // Full-bodied oscillating bedroom fan with gentle breeze pan & smooth 96Hz motor thrum
      const pink = createPinkNoiseBuffer(ctx, 8);
      const brown = createBrownNoiseBuffer(ctx, 8);

      const fanPan = createPanner(ctx, 0);
      if (fanPan.pan) addLfo(ctx, oscillators, 0.14, 0.35, fanPan.pan);
      fanPan.connect(bus);

      const lpPink = ctx.createBiquadFilter();
      lpPink.type = 'lowpass';
      lpPink.frequency.value = 620;
      const gPink = ctx.createGain();
      gPink.gain.value = 0.75;
      lpPink.connect(gPink);
      gPink.connect(fanPan);
      addLfo(ctx, oscillators, 0.14, 170, lpPink.frequency);
      connectLoop(ctx, pink, lpPink, sources);

      const lpBrown = ctx.createBiquadFilter();
      lpBrown.type = 'lowpass';
      lpBrown.frequency.value = 260;
      const gBrown = ctx.createGain();
      gBrown.gain.value = 0.82;
      lpBrown.connect(gBrown);
      gBrown.connect(fanPan);
      connectLoop(ctx, brown, lpBrown, sources);

      const motor = ctx.createOscillator();
      motor.type = 'sine';
      motor.frequency.value = 96;
      const mGain = ctx.createGain();
      mGain.gain.value = 0.085;
      motor.connect(mGain);
      mGain.connect(bus);
      motor.start();
      oscillators.push(motor);
    } else if (preset === 'singingbowl') {
      // Lush spa Tibetan singing bowl: warm breathing pad + periodic resonant harmonic bell strikes
      const padGain = ctx.createGain();
      padGain.gain.value = 0.42;
      padGain.connect(bus);
      addLfo(ctx, oscillators, 0.1, 0.16, padGain.gain);

      [
        { freq: 174, level: 0.34, pan: -0.25 },
        { freq: 175.1, level: 0.28, pan: 0.25 },
        { freq: 261.6, level: 0.18, pan: -0.15 },
        { freq: 349.2, level: 0.11, pan: 0.15 },
      ].forEach(({ freq, level, pan }) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = level;
        const p = createPanner(ctx, pan);
        osc.connect(g);
        g.connect(p);
        p.connect(padGain);
        osc.start();
        oscillators.push(osc);
      });

      // Soft warm mallet bowl strikes cycling across peaceful pentatonic pitches
      const bowlNotes = [261.6, 293.7, 329.6, 392.0, 261.6, 349.2];
      let noteIdx = 0;
      const strike = () => {
        if (!isAlive()) return;
        const now = ctx.currentTime;
        const root = bowlNotes[noteIdx % bowlNotes.length];
        noteIdx += 1;
        const pan = createPanner(ctx, rand(-0.4, 0.4));
        pan.connect(bus);
        [
          { ratio: 1, amp: 0.22, dur: 6.2 },
          { ratio: 2.71, amp: 0.08, dur: 4.0 },
          { ratio: 1.503, amp: 0.1, dur: 5.0 },
        ].forEach(({ ratio, amp, dur }) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = root * ratio;
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0005, now);
          env.gain.exponentialRampToValueAtTime(amp, now + 0.18);
          env.gain.exponentialRampToValueAtTime(0.0005, now + dur);
          osc.connect(env);
          env.connect(pan);
          osc.start(now);
          osc.stop(now + dur + 0.1);
        });
      };
      strike();
      timers.push(setInterval(strike, 6200));
    }

    return true;
  } catch {
    stopAmbientSound();
    return false;
  }
}
