'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CloudLightning,
  CloudRain,
  Coffee,
  Droplets,
  Fan,
  Flame,
  Moon,
  Sparkles,
  TrainFront,
  Trees,
  VolumeX,
  Waves,
  Wind,
} from 'lucide-react';
import {
  setAmbientSound,
  setAmbientVolume,
  stopAmbientSound,
  type AmbientPreset,
} from '@/lib/ambient-audio';
import { useAppState } from '@/context/AppStateProvider';

export const AMBIENT_OPTIONS: Array<{
  id: AmbientPreset;
  zhCN: string;
  zhTW: string;
  Icon: typeof CloudRain;
}> = [
  { id: 'off', zhCN: '关闭白噪音', zhTW: '關閉白噪音', Icon: VolumeX },
  { id: 'rain', zhCN: '雨声书房', zhTW: '雨聲書房', Icon: CloudRain },
  { id: 'cafe', zhCN: '温暖咖啡馆', zhTW: '溫暖咖啡館', Icon: Coffee },
  { id: 'forest', zhCN: '林间微风', zhTW: '林間微風', Icon: Trees },
  { id: 'ocean', zhCN: '海边浪潮', zhTW: '海邊浪潮', Icon: Waves },
  { id: 'fireplace', zhCN: '壁炉篝火', zhTW: '壁爐篝火', Icon: Flame },
  { id: 'thunder', zhCN: '远雷暴雨', zhTW: '遠雷暴雨', Icon: CloudLightning },
  { id: 'night', zhCN: '夏夜虫鸣', zhTW: '夏夜蟲鳴', Icon: Moon },
  { id: 'stream', zhCN: '山涧溪流', zhTW: '山澗溪流', Icon: Droplets },
  { id: 'train', zhCN: '绿皮火车', zhTW: '復古列車', Icon: TrainFront },
  { id: 'library', zhCN: '深夜图书馆', zhTW: '深夜圖書館', Icon: BookOpen },
  { id: 'wind', zhCN: '雪山呼啸风', zhTW: '雪山風聲', Icon: Wind },
  { id: 'fan', zhCN: '柔和电风扇', zhTW: '柔和電風扇', Icon: Fan },
  { id: 'singingbowl', zhCN: '颂钵冥想', zhTW: '頌缽冥想', Icon: Sparkles },
];

export function AmbientSoundButton() {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const [preset, setPreset] = useState<AmbientPreset>('off');
  const [volumePct, setVolumePct] = useState<number>(45);
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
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

  const mapPctToGain = (pct: number) => 0.02 + (pct / 100) * 0.36;

  const choose = (next: AmbientPreset) => {
    setAmbientSound(next, mapPctToGain(volumePct));
    setPreset(next);
    if (next === 'off') setOpen(false);
  };

  const handleVolumeChange = (pct: number) => {
    setVolumePct(pct);
    setAmbientVolume(mapPctToGain(pct));
  };

  const activeOpt = AMBIENT_OPTIONS.find((o) => o.id === preset);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next && wrapRef.current && typeof window !== 'undefined') {
        const rect = wrapRef.current.getBoundingClientRect();
        // Flip right-aligned only when left-aligned 288px menu would overflow the right viewport edge
        setAlignRight(rect.left + 288 > window.innerWidth - 16);
      }
      return next;
    });
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={toggleOpen}
        aria-haspopup="menu"
        aria-expanded={open}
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
            ? '白噪音'
            : isTW
              ? activeOpt?.zhTW
              : activeOpt?.zhCN}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          data-testid="ambient-sound-menu"
          className={[
            'absolute top-11 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 shadow-xl',
            alignRight ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          <div className="mb-1 flex items-center justify-between px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span>{isTW ? '純前端零流量氛圍音' : '纯前端零流量氛围音'}</span>
            <span className="font-mono-code text-[var(--color-primary)]">13</span>
          </div>

          <div className="grid grid-cols-2 gap-1">
            {AMBIENT_OPTIONS.map(({ id, zhCN, zhTW, Icon }) => (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={preset === id}
                data-preset={id}
                onClick={() => choose(id)}
                className={[
                  'flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition cursor-pointer',
                  preset === id
                    ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-muted)]',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{isTW ? zhTW : zhCN}</span>
              </button>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-2 border-t border-[var(--border-subtle)] px-2 pt-2">
            <span className="shrink-0 text-[10px] font-semibold text-[var(--text-muted)]">
              {isTW ? '音量' : '音量'}
            </span>
            <input
              type="range"
              min={5}
              max={100}
              value={volumePct}
              aria-label={isTW ? '白噪音音量' : '白噪音音量'}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="h-1.5 flex-1 accent-[var(--color-primary)] cursor-pointer"
            />
            <span className="w-8 text-right font-mono-code text-[10px] text-[var(--text-muted)]">
              {volumePct}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
