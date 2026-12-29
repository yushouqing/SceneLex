import { withBasePath } from '@/lib/base-path';

export interface SpeakOptions {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
}

interface AudioManifest {
  us: Record<string, string>;
  gb: Record<string, string>;
}

let activeAudioEl: HTMLAudioElement | null = null;
let cachedManifest: AudioManifest | null = null;
let manifestPromise: Promise<AudioManifest | null> | null = null;

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, '-').toLowerCase();
}

function normalizeLookupKey(text: string): string {
  return text.replace(/\(.*?\)/g, '').trim().toLowerCase();
}

/**
 * Lazily fetches `/audio-manifest.json` ONCE on the client so none of our
 * 2,259 static pages pay a ~130 kB First Load JS tax for the full audio map.
 */
export function preloadAudioManifest(): Promise<AudioManifest | null> {
  if (cachedManifest) return Promise.resolve(cachedManifest);
  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    return Promise.resolve(null);
  }
  if (!manifestPromise) {
    manifestPromise = fetch(withBasePath('/audio-manifest.json'))
      .then((res) => (res.ok ? (res.json() as Promise<AudioManifest>) : null))
      .then((data) => {
        if (data && data.us) {
          cachedManifest = { us: data.us, gb: data.gb ?? {} };
          return cachedManifest;
        }
        return null;
      })
      .catch(() => null);
  }
  return manifestPromise;
}

/**
 * Ranks available browser SpeechSynthesis voices so warm Neural/Natural voices
 * (Microsoft Ava/Aria/Jenny/Sonia Online, Google US English, Apple Samantha)
 * are ALWAYS selected ahead of legacy robotic voices (Microsoft David/Zira).
 */
function pickBestBrowserVoice(
  voices: SpeechSynthesisVoice[],
  targetNorm: string
): SpeechSynthesisVoice | undefined {
  const prefix = targetNorm.slice(0, 2);
  const matching = voices.filter((v) => normalizeLang(v.lang).startsWith(prefix));
  if (matching.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = normalizeLang(v.lang);
    let score = lang === targetNorm ? 50 : 10;
    if (name.includes('natural') || name.includes('neural')) score += 45;
    if (name.includes('ava') || name.includes('aria') || name.includes('jenny') || name.includes('sonia')) score += 30;
    if (name.includes('google')) score += 25;
    if (name.includes('samantha') || name.includes('daniel') || name.includes('karen')) score += 20;
    if (name.includes('david') || name.includes('zira') || name.includes('mark')) score -= 15;
    return score;
  };

  return [...matching].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    (('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') ||
      typeof Audio !== 'undefined')
  );
}

export function stopSpeech(): void {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis errors
  }
}

function speakWithBrowserSynthesis(text: string, accent: 'en-US' | 'en-GB', rate: number): boolean {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    return false;
  }
  try {
    const targetNorm = normalizeLang(accent);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = Math.min(1.5, Math.max(0.5, rate));

    const voices = window.speechSynthesis.getVoices?.() ?? [];
    const best = pickBestBrowserVoice(voices, targetNorm);
    if (best) utterance.voice = best;

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

function playNeuralSrc(src: string, text: string, accent: 'en-US' | 'en-GB', rate: number): boolean {
  if (typeof Audio === 'undefined') return false;
  try {
    const audio = new Audio(src);
    audio.playbackRate = rate;
    activeAudioEl = audio;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        speakWithBrowserSynthesis(text, accent, rate);
      });
    }
    return true;
  } catch {
    return false;
  }
}

function lookupManifestSrc(manifest: AudioManifest, key: string, accent: 'en-US' | 'en-GB'): string | undefined {
  if (accent === 'en-GB') {
    return manifest.gb[key];
  }
  return manifest.us[key];
}

export function speakText(text: string, options: SpeakOptions = {}): { supported: boolean } {
  if (typeof window === 'undefined') {
    return { supported: false };
  }

  const accent = options.accent ?? 'en-US';
  const rate = Math.min(1.5, Math.max(0.5, options.rate ?? 1));
  stopSpeech();

  const key = normalizeLookupKey(text);

  // Fast path: manifest already cached in memory
  if (cachedManifest) {
    const neuralSrc = lookupManifestSrc(cachedManifest, key, accent);
    if (neuralSrc && playNeuralSrc(withBasePath(neuralSrc), text, accent, rate)) {
      return { supported: true };
    }
    return { supported: speakWithBrowserSynthesis(text, accent, rate) };
  }

  // Trigger background manifest preload for instant Neural MP3 playback on subsequent clicks,
  // while speaking immediately with the best Neural browser voice so first-click latency is 0ms.
  preloadAudioManifest();
  return { supported: speakWithBrowserSynthesis(text, accent, rate) };
}
