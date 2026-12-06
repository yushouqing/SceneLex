export interface SpeakOptions {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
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
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    return { supported: false };
  }

  try {
    const accent = options.accent ?? 'en-US';
    const rate = options.rate ?? 1;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = Math.min(1.5, Math.max(0.5, rate));

    const voices = window.speechSynthesis.getVoices?.() ?? [];
    if (voices.length > 0) {
      const exact = voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase());
      const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase()));
      if (exact) utterance.voice = exact;
      else if (prefix) utterance.voice = prefix;
    }

    window.speechSynthesis.speak(utterance);
    return { supported: true };
  } catch {
    return { supported: false };
  }
}
