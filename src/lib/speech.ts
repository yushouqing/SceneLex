export interface SpeakOptions {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
}

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, '-').toLowerCase();
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis errors
  }
}

export function speakText(text: string, options: SpeakOptions = {}): { supported: boolean } {
  if (!isSpeechSupported()) {
    return { supported: false };
  }

  try {
    const accent = options.accent ?? 'en-US';
    const targetNorm = normalizeLang(accent);
    const rate = options.rate ?? 1;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = Math.min(1.5, Math.max(0.5, rate));

    const voices = window.speechSynthesis.getVoices?.() ?? [];
    if (voices.length > 0) {
      const exact = voices.find((v) => normalizeLang(v.lang) === targetNorm);
      const prefix = voices.find((v) => normalizeLang(v.lang).startsWith(targetNorm.slice(0, 2)));
      if (exact) utterance.voice = exact;
      else if (prefix) utterance.voice = prefix;
    }

    window.speechSynthesis.speak(utterance);
    return { supported: true };
  } catch {
    return { supported: false };
  }
}
