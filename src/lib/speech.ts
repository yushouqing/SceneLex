import { NEURAL_AUDIO_US } from '@/data/audio-manifest';

export interface SpeakOptions {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
}

let activeAudioEl: HTMLAudioElement | null = null;

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, '-').toLowerCase();
}

function normalizeLookupKey(text: string): string {
  return text.replace(/\(.*?\)/g, '').trim().toLowerCase();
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

export function speakText(text: string, options: SpeakOptions = {}): { supported: boolean } {
  if (typeof window === 'undefined') {
    return { supported: false };
  }

  const accent = options.accent ?? 'en-US';
  const rate = Math.min(1.5, Math.max(0.5, options.rate ?? 1));
  stopSpeech();

  // Tier 1: Studio-quality pre-synthesized Neural Human Voice MP3 (en-US)
  const key = normalizeLookupKey(text);
  const neuralSrc = accent === 'en-US' ? NEURAL_AUDIO_US[key] : undefined;
  if (neuralSrc && typeof Audio !== 'undefined') {
    try {
      const audio = new Audio(neuralSrc);
      audio.playbackRate = rate;
      activeAudioEl = audio;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Graceful fallback to browser speechSynthesis if offline or blocked
          speakWithBrowserSynthesis(text, accent, rate);
        });
      }
      return { supported: true };
    } catch {
      // Fall through to Tier 2
    }
  }

  // Tier 2: Best Natural/Neural Browser SpeechSynthesis Voice
  return { supported: speakWithBrowserSynthesis(text, accent, rate) };
}
