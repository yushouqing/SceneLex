'use client';

import { Volume2 } from 'lucide-react';
import { speakText } from '@/lib/speech';

export function WordSpeakButtons({ word, example }: { word: string; example: string }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => speakText(word, { accent: 'en-US', rate: 1 })}
        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-semibold text-white cursor-pointer"
      >
        <Volume2 className="h-4 w-4" />
        美音 US
      </button>
      <button
        type="button"
        onClick={() => speakText(word, { accent: 'en-GB', rate: 1 })}
        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
      >
        <Volume2 className="h-4 w-4" />
        英音 UK
      </button>
      <button
        type="button"
        onClick={() => speakText(example, { accent: 'en-US', rate: 0.92 })}
        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
      >
        <Volume2 className="h-4 w-4" />
        朗读例句
      </button>
    </div>
  );
}
