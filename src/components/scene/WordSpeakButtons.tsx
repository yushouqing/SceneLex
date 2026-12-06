'use client';

import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { useAppState } from '@/context/AppStateProvider';

export function WordSpeakButtons({ word, example }: { word: string; example: string }) {
  const { locale } = useAppState();
  const [unsupported, setUnsupported] = useState(false);

  const play = (text: string, options?: { accent?: 'en-US' | 'en-GB'; rate?: number }) => {
    const res = speakText(text, options);
    if (!res.supported) setUnsupported(true);
  };

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => play(word, { accent: 'en-US', rate: 1 })}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-semibold text-[var(--on-primary)] cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          美音 US
        </button>
        <button
          type="button"
          onClick={() => play(word, { accent: 'en-GB', rate: 1 })}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          英音 UK
        </button>
        <button
          type="button"
          onClick={() => play(example, { accent: 'en-US', rate: 0.92 })}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          {locale === 'zh-TW' ? '朗讀例句' : '朗读例句'}
        </button>
      </div>
      {unsupported && (
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          {locale === 'zh-TW' ? '目前瀏覽器不支援語音合成。' : '当前浏览器不支持语音合成。'}
        </p>
      )}
    </div>
  );
}
