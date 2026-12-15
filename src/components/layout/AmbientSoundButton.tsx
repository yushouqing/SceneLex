'use client';

import { useEffect, useRef, useState } from 'react';
import { CloudRain, Coffee, Trees, VolumeX, Waves } from 'lucide-react';
import { setAmbientSound, stopAmbientSound, type AmbientPreset } from '@/lib/ambient-audio';
import { useAppState } from '@/context/AppStateProvider';

const OPTIONS: Array<{
  id: AmbientPreset;
  zhCN: string;
  zhTW: string;
  Icon: typeof CloudRain;
}> = [
  { id: 'off', zhCN: '关闭白噪音', zhTW: '關閉白噪音', Icon: VolumeX },
  { id: 'rain', zhCN: '雨声书房', zhTW: '雨聲書房', Icon: CloudRain },
  { id: 'cafe', zhCN: '温暖咖啡馆', zhTW: '溫暖咖啡館', Icon: Coffee },
  { id: 'forest', zhCN: '林间微风', zhTW: '林間微風', Icon: Trees },
];

export function AmbientSoundButton() {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const [preset, setPreset] = useState<AmbientPreset>('off');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      stopAmbientSound();
    };
  }, []);

  const choose = (next: AmbientPreset) => {
    setAmbientSound(next);
    setPreset(next);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={isTW ? '沉浸學習白噪音' : '沉浸学习白噪音'}
        title={isTW ? '沉浸學習白噪音' : '沉浸学习白噪音'}
        data-testid="ambient-sound-btn"
        className={[
          'inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition cursor-pointer',
          preset !== 'off'
            ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
        ].join(' ')}
      >
        <Waves className={`h-3.5 w-3.5 ${preset !== 'off' ? 'animate-pulse' : ''}`} />
        <span className="hidden xl:inline">
          {preset === 'off'
            ? isTW ? '白噪音' : '白噪音'
            : isTW
              ? OPTIONS.find((o) => o.id === preset)?.zhTW
              : OPTIONS.find((o) => o.id === preset)?.zhCN}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-11 z-50 w-44 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-xl">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {isTW ? '純前端零流量氛圍音' : '纯前端零流量氛围音'}
          </div>
          {OPTIONS.map(({ id, zhCN, zhTW, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => choose(id)}
              className={[
                'flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold transition cursor-pointer',
                preset === id
                  ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-muted)]',
              ].join(' ')}
            >
              <Icon className="h-3.5 w-3.5" />
              {isTW ? zhTW : zhCN}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
