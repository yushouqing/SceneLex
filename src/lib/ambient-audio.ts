/**
 * Zero-asset procedural Ambient Study Soundscape synthesizer using Web Audio API.
 * Generates 13 distinct soothing background soundscapes in real time
 * with 0 KB audio downloads, smooth volume control, and graceful cleanup.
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
let currentVolume = 0.18;

function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 0.18;
  return Math.max(0.01, Math.min(0.4, volume));
}

function createWhiteNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    }
  }
  return buffer;
}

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

/**
 * Sparse sharp exponential micro-pops simulating cozy fireplace wood crackles.
 */
function createCrackleBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let i = 0;
    while (i < length) {
      if (Math.random() < 0.0018) {
        const amp = 0.25 + Math.random() * 0.65;
        const burst = Math.floor(18 + Math.random() * 55);
        for (let k = 0; k < burst && i + k < length; k++) {
          data[i + k] = (Math.random() * 2 - 1) * amp * Math.exp(-k / (burst * 0.28));
        }
        i += burst;
      } else {
        data[i] = 0;
        i += 1;
      }
    }
  }
  return buffer;
}

function connectLoopingNoise(
  ctx: AudioContext,
  buffer: AudioBuffer,
  dest: AudioNode,
  sources: AudioBufferSourceNode[]
): AudioBufferSourceNode {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  src.connect(dest);
  src.start();
  sources.push(src);
  return src;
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
    gain.gain.setTargetAtTime(currentVolume, ctx.currentTime, 0.08);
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
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(currentVolume, ctx.currentTime + 0.6);
    masterGain.connect(ctx.destination);

    const sources: AudioBufferSourceNode[] = [];
    const oscillators: OscillatorNode[] = [];
    const timers: Array<ReturnType<typeof setInterval> | ReturnType<typeof setTimeout>> = [];

    const session: ActiveAmbient = { ctx, gain: masterGain, sources, oscillators, timers };

    if (preset === 'rain') {
      // Soft steady rainfall: band-passed pink noise + warm low brown murmur
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1100;
      bp.Q.value = 0.55;
      bp.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 5), bp, sources);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
      const lowGain = ctx.createGain();
      lowGain.gain.value = 0.45;
      lp.connect(lowGain);
      lowGain.connect(masterGain);
      connectLoopingNoise(ctx, createBrownNoiseBuffer(ctx, 5), lp, sources);
    } else if (preset === 'cafe') {
      // Warm cozy coffeehouse room murmur: low-passed brown noise + gentle mid resonance
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 460;
      lp.connect(masterGain);
      connectLoopingNoise(ctx, createBrownNoiseBuffer(ctx, 6), lp, sources);

      const mid = ctx.createBiquadFilter();
      mid.type = 'bandpass';
      mid.frequency.value = 650;
      mid.Q.value = 1.2;
      const midGain = ctx.createGain();
      midGain.gain.value = 0.25;
      mid.connect(midGain);
      midGain.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 6), mid, sources);
    } else if (preset === 'forest') {
      // Gentle swaying breeze through leaves: slowly LFO-modulated bandpass pink noise
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620;
      bp.Q.value = 0.9;
      bp.connect(masterGain);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);
      lfo.start();
      oscillators.push(lfo);

      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 6), bp, sources);
    } else if (preset === 'ocean') {
      // Rolling ocean waves: slow swelling surf modulating both lowpass cutoff and gain
      const surfGain = ctx.createGain();
      surfGain.gain.value = 0.6;
      surfGain.connect(masterGain);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      lp.Q.value = 0.7;
      lp.connect(surfGain);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      const freqMod = ctx.createGain();
      freqMod.gain.value = 260;
      lfo.connect(freqMod);
      freqMod.connect(lp.frequency);
      const ampMod = ctx.createGain();
      ampMod.gain.value = 0.34;
      lfo.connect(ampMod);
      ampMod.connect(surfGain.gain);
      lfo.start();
      oscillators.push(lfo);

      connectLoopingNoise(ctx, createBrownNoiseBuffer(ctx, 6), lp, sources);
      const foam = ctx.createGain();
      foam.gain.value = 0.25;
      foam.connect(surfGain);
      const foamHp = ctx.createBiquadFilter();
      foamHp.type = 'bandpass';
      foamHp.frequency.value = 950;
      foamHp.Q.value = 0.5;
      foamHp.connect(foam);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 6), foamHp, sources);
    } else if (preset === 'fireplace') {
      // Cozy hearth: deep warm brown flame rumble + crisp sparse wood crackles
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 210;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0.9;
      lp.connect(rumbleGain);
      rumbleGain.connect(masterGain);
      connectLoopingNoise(ctx, createBrownNoiseBuffer(ctx, 5), lp, sources);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2300;
      bp.Q.value = 1.6;
      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 0.65;
      bp.connect(crackleGain);
      crackleGain.connect(masterGain);
      connectLoopingNoise(ctx, createCrackleBuffer(ctx, 6), bp, sources);
    } else if (preset === 'thunder') {
      // Heavy evening rain with periodic distant rolling thunder swells
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1450;
      bp.Q.value = 0.45;
      bp.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 5), bp, sources);

      const rainBase = ctx.createBiquadFilter();
      rainBase.type = 'lowpass';
      rainBase.frequency.value = 380;
      const rainBaseGain = ctx.createGain();
      rainBaseGain.gain.value = 0.55;
      rainBase.connect(rainBaseGain);
      rainBaseGain.connect(masterGain);
      const thunderBuffer = createBrownNoiseBuffer(ctx, 6);
      connectLoopingNoise(ctx, thunderBuffer, rainBase, sources);

      const rumble = () => {
        if (activeAmbient !== session || ctx.state === 'closed') return;
        const burst = ctx.createBufferSource();
        burst.buffer = thunderBuffer;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 125;
        const env = ctx.createGain();
        const now = ctx.currentTime;
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(1.1, now + 0.7);
        env.gain.exponentialRampToValueAtTime(0.001, now + 4.2);
        burst.connect(lp);
        lp.connect(env);
        env.connect(masterGain);
        burst.start(now);
        burst.stop(now + 4.4);
      };
      const tInit = setTimeout(rumble, 1400);
      const tLoop = setInterval(() => {
        if (Math.random() < 0.75) rumble();
      }, 6500);
      timers.push(tInit, tLoop);
    } else if (preset === 'night') {
      // Summer night crickets: soft quiet air bed + rhythmic gentle high-frequency chirps
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 300;
      const bedGain = ctx.createGain();
      bedGain.gain.value = 0.28;
      lp.connect(bedGain);
      bedGain.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 5), lp, sources);

      const chirp = (freq: number) => {
        if (activeAmbient !== session || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        for (let pulse = 0; pulse < 3; pulse++) {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = freq;
          const env = ctx.createGain();
          const start = now + pulse * 0.085;
          env.gain.setValueAtTime(0.0001, start);
          env.gain.exponentialRampToValueAtTime(0.045, start + 0.018);
          env.gain.exponentialRampToValueAtTime(0.0001, start + 0.068);
          osc.connect(env);
          env.connect(masterGain);
          osc.start(start);
          osc.stop(start + 0.075);
        }
      };
      const tA = setInterval(() => chirp(4180 + Math.random() * 140), 1600);
      const tB = setInterval(() => {
        if (Math.random() < 0.65) chirp(4620 + Math.random() * 180);
      }, 2400);
      timers.push(tA, tB);
    } else if (preset === 'stream') {
      // Babbling mountain brook: dual LFO-modulated bright bandpass streams + water droplets
      const pinkBuf = createPinkNoiseBuffer(ctx, 5);
      const bp1 = ctx.createBiquadFilter();
      bp1.type = 'bandpass';
      bp1.frequency.value = 780;
      bp1.Q.value = 1.1;
      const g1 = ctx.createGain();
      g1.gain.value = 0.62;
      bp1.connect(g1);
      g1.connect(masterGain);
      connectLoopingNoise(ctx, pinkBuf, bp1, sources);

      const bp2 = ctx.createBiquadFilter();
      bp2.type = 'bandpass';
      bp2.frequency.value = 1650;
      bp2.Q.value = 1.6;
      const g2 = ctx.createGain();
      g2.gain.value = 0.32;
      bp2.connect(g2);
      g2.connect(masterGain);
      connectLoopingNoise(ctx, pinkBuf, bp2, sources);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.28;
      const mod = ctx.createGain();
      mod.gain.value = 220;
      lfo.connect(mod);
      mod.connect(bp2.frequency);
      lfo.start();
      oscillators.push(lfo);

      const tDrop = setInterval(() => {
        if (activeAmbient !== session || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        const base = 520 + Math.random() * 340;
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.08);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.connect(env);
        env.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.12);
      }, 950);
      timers.push(tDrop);
    } else if (preset === 'train') {
      // Cozy sleeper train: warm low cabin hum + rhythmic rail click-clack cadence
      const brownBuf = createBrownNoiseBuffer(ctx, 5);
      const hum = ctx.createBiquadFilter();
      hum.type = 'lowpass';
      hum.frequency.value = 155;
      const humGain = ctx.createGain();
      humGain.gain.value = 0.9;
      hum.connect(humGain);
      humGain.connect(masterGain);
      connectLoopingNoise(ctx, brownBuf, hum, sources);

      const clack = () => {
        if (activeAmbient !== session || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        [0, 0.19].forEach((offset) => {
          const hit = ctx.createBufferSource();
          hit.buffer = brownBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = 260;
          bp.Q.value = 1.4;
          const env = ctx.createGain();
          const t = now + offset;
          env.gain.setValueAtTime(0.001, t);
          env.gain.exponentialRampToValueAtTime(0.55, t + 0.025);
          env.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
          hit.connect(bp);
          bp.connect(env);
          env.connect(masterGain);
          hit.start(t);
          hit.stop(t + 0.15);
        });
      };
      const tRail = setInterval(clack, 960);
      timers.push(tRail);
    } else if (preset === 'library') {
      // Ultra-quiet late-night library: soft HVAC room tone + gentle analog clock tick
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 280;
      const roomGain = ctx.createGain();
      roomGain.gain.value = 0.55;
      lp.connect(roomGain);
      roomGain.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 5), lp, sources);

      const air = ctx.createBiquadFilter();
      air.type = 'bandpass';
      air.frequency.value = 2200;
      air.Q.value = 0.8;
      const airGain = ctx.createGain();
      airGain.gain.value = 0.04;
      air.connect(airGain);
      airGain.connect(masterGain);
      connectLoopingNoise(ctx, createWhiteNoiseBuffer(ctx, 4), air, sources);

      const tick = () => {
        if (activeAmbient !== session || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = 980;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.04, now + 0.004);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        osc.connect(env);
        env.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.04);
      };
      const tTick = setInterval(tick, 1000);
      timers.push(tTick);
    } else if (preset === 'wind') {
      // High-altitude snowy mountain wind: dual out-of-phase resonant LFO bandpass layers
      const pinkBuf = createPinkNoiseBuffer(ctx, 6);
      [
        { base: 420, range: 260, rate: 0.09, q: 3.0, level: 0.65 },
        { base: 820, range: 360, rate: 0.13, q: 3.4, level: 0.35 },
      ].forEach(({ base, range, rate, q, level }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = base;
        bp.Q.value = q;
        const g = ctx.createGain();
        g.gain.value = level;
        bp.connect(g);
        g.connect(masterGain);

        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = rate;
        const mod = ctx.createGain();
        mod.gain.value = range;
        lfo.connect(mod);
        mod.connect(bp.frequency);
        lfo.start();
        oscillators.push(lfo);

        connectLoopingNoise(ctx, pinkBuf, bp, sources);
      });
    } else if (preset === 'fan') {
      // Steady desk fan sleep/study masker: smooth low-passed white/pink blend + subtle hum
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 560;
      const gWhite = ctx.createGain();
      gWhite.gain.value = 0.55;
      lp.connect(gWhite);
      gWhite.connect(masterGain);
      connectLoopingNoise(ctx, createWhiteNoiseBuffer(ctx, 4), lp, sources);

      const bp = ctx.createBiquadFilter();
      bp.type = 'lowpass';
      bp.frequency.value = 260;
      const gPink = ctx.createGain();
      gPink.gain.value = 0.45;
      bp.connect(gPink);
      gPink.connect(masterGain);
      connectLoopingNoise(ctx, createPinkNoiseBuffer(ctx, 4), bp, sources);

      const motor = ctx.createOscillator();
      motor.type = 'sine';
      motor.frequency.value = 120;
      const mGain = ctx.createGain();
      mGain.gain.value = 0.04;
      motor.connect(mGain);
      mGain.connect(masterGain);
      motor.start();
      oscillators.push(motor);
    } else if (preset === 'singingbowl') {
      // Warm Tibetan singing bowl harmonic drone with slow breathing shimmer
      const bowlGain = ctx.createGain();
      bowlGain.gain.value = 0.42;
      bowlGain.connect(masterGain);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.07;
      const breath = ctx.createGain();
      breath.gain.value = 0.14;
      lfo.connect(breath);
      breath.connect(bowlGain.gain);
      lfo.start();
      oscillators.push(lfo);

      [
        { freq: 174, level: 0.34 },
        { freq: 175.2, level: 0.22 },
        { freq: 261, level: 0.16 },
        { freq: 522, level: 0.06 },
      ].forEach(({ freq, level }) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = level;
        osc.connect(g);
        g.connect(bowlGain);
        osc.start();
        oscillators.push(osc);
      });
    }

    activeAmbient = session;
    currentPreset = preset;
    return true;
  } catch {
    return false;
  }
}
