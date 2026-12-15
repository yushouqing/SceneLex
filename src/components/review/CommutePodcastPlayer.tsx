'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Headphones, Play, Pause, SkipForward, SkipBack, Repeat, Volume2 } from 'lucide-react';
import { speakText, stopSpeech } from '@/lib/speech';
import type { Locale } from '@/types/scenelex';

export interface PodcastItem {
  id: string;
  word: string;
  ipa: string;
  zhCN: string;
  zhTW: string;
  exampleEn: string;
  sceneTitle?: string;
}

interface CommutePodcastPlayerProps {
  items: PodcastItem[];
  locale: Locale;
  title?: string;
}

type Phase = 'idle' | 'word' | 'pause' | 'example';

export function CommutePodcastPlayer({ items, locale, title }: CommutePodcastPlayerProps) {
  const isTW = locale === 'zh-TW';
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [rate, setRate] = useState<number>(0.95);
  const [includeExample, setIncludeExample] = useState<boolean>(true);
  const [loop, setLoop] = useState<boolean>(true);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playingRef = useRef(false);
  const idxRef = useRef(0);
  const rateRef = useRef(rate);
  const includeExampleRef = useRef(includeExample);
  const loopRef = useRef(loop);

  rateRef.current = rate;
  includeExampleRef.current = includeExample;
  loopRef.current = loop;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopAll = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    setPhase('idle');
    clearTimer();
    stopSpeech();
  }, [clearTimer]);

  const playStep = useCallback(
    (targetIdx: number) => {
      if (!playingRef.current || items.length === 0) return;
      const safeIdx = ((targetIdx % items.length) + items.length) % items.length;
      idxRef.current = safeIdx;
      setIdx(safeIdx);
      const item = items[safeIdx];
      if (!item) return;

      // Update lock-screen / Bluetooth Media Session metadata when supported
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
        try {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: `${item.word} · ${isTW ? item.zhTW : item.zhCN}`,
            artist: 'SceneLex 词境 · 磨耳朵播客',
            album: item.sceneTitle || 'FSRS Audio Review',
          });
          navigator.mediaSession.playbackState = 'playing';
        } catch {
          // Ignore unsupported browser environments
        }
      }

      // Phase 1: Speak English word clearly
      setPhase('word');
      speakText(item.word, { accent: 'en-US', rate: rateRef.current });

      // Phase 2: Short shadowing pause so user can repeat aloud
      const wordDurationMs = Math.max(1800, Math.round((item.word.length * 140 + 1100) / rateRef.current));
      clearTimer();
      timerRef.current = setTimeout(() => {
        if (!playingRef.current) return;
        setPhase('pause');

        // Phase 3: Optional contextual example sentence, then advance
        timerRef.current = setTimeout(() => {
          if (!playingRef.current) return;
          if (includeExampleRef.current && item.exampleEn) {
            setPhase('example');
            speakText(item.exampleEn, { accent: 'en-US', rate: Math.max(0.8, rateRef.current - 0.05) });
            const exDurationMs = Math.max(2600, Math.round((item.exampleEn.length * 72 + 1200) / rateRef.current));
            timerRef.current = setTimeout(() => {
              if (!playingRef.current) return;
              const next = safeIdx + 1;
              if (next >= items.length && !loopRef.current) {
                stopAll();
              } else {
                playStep(next);
              }
            }, exDurationMs);
          } else {
            const next = safeIdx + 1;
            if (next >= items.length && !loopRef.current) {
              stopAll();
            } else {
              playStep(next);
            }
          }
        }, 1250);
      }, wordDurationMs);
    },
    [items, isTW, clearTimer, stopAll]
  );

  const togglePlay = useCallback(() => {
    if (items.length === 0) return;
    if (playingRef.current) {
      stopAll();
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'paused'; } catch { /* ignore */ }
      }
    } else {
      playingRef.current = true;
      setPlaying(true);
      playStep(idxRef.current);
    }
  }, [items.length, playStep, stopAll]);

  const jump = useCallback(
    (delta: number) => {
      if (items.length === 0) return;
      const next = ((idxRef.current + delta) % items.length + items.length) % items.length;
      idxRef.current = next;
      setIdx(next);
      if (playingRef.current) {
        clearTimer();
        stopSpeech();
        playStep(next);
      }
    },
    [items.length, clearTimer, playStep]
  );

  // Wire Media Session hardware / lock-screen controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (!playingRef.current) togglePlay();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (playingRef.current) togglePlay();
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => jump(1));
      navigator.mediaSession.setActionHandler('previoustrack', () => jump(-1));
    } catch {
      // Ignore partial implementations
    }
    return () => {
      stopAll();
    };
  }, [togglePlay, jump, stopAll]);

  if (items.length === 0) return null;

  const current = items[idx] ?? items[0];

  return (
    <section
      data-testid="commute-podcast-player"
      className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Headphones className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {title || (isTW ? '通勤磨耳朵 · 鎖螢幕連播播客' : '通勤磨耳朵 · 锁屏连播播客')}
            </h3>
            <p className="text-[11px] text-[var(--text-muted)]">
              {isTW
                ? '支援藍牙耳機與鎖螢幕切歌：單字發音 → 1.2s 跟讀停頓 → 實境例句'
                : '支持蓝牙耳机与锁屏切歌：单词发音 → 1.2s 跟读停顿 → 实景例句'}
            </p>
          </div>
        </div>
        <span className="font-mono-code rounded-full bg-[var(--bg-muted)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-muted)]">
          {idx + 1} / {items.length}
        </span>
      </div>

      {/* Active Track Display */}
      <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-2xl font-bold text-[var(--text-primary)]">{current.word}</p>
            <p className="mt-0.5 font-mono-code text-xs text-[var(--text-muted)]">
              {current.ipa} · <span className="font-sans font-semibold text-[var(--color-primary)]">{isTW ? current.zhTW : current.zhCN}</span>
            </p>
          </div>
          {playing && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3 py-1 text-[11px] font-bold text-[var(--on-primary)]">
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              {phase === 'word'
                ? isTW ? '朗讀單字' : '朗读单词'
                : phase === 'pause'
                  ? isTW ? '跟讀停頓…' : '跟读停顿…'
                  : isTW ? '朗讀例句' : '朗读例句'}
            </span>
          )}
        </div>
        {includeExample && current.exampleEn && (
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">“{current.exampleEn}”</p>
        )}
      </div>

      {/* Transport Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => jump(-1)}
            aria-label={isTW ? '上一個單字' : '上一个单词'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="btn-tactile inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-bold text-[var(--on-primary)] cursor-pointer"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? (isTW ? '暫停連播' : '暂停连播') : (isTW ? '開始磨耳朵' : '开始磨耳朵')}
          </button>
          <button
            type="button"
            onClick={() => jump(1)}
            aria-label={isTW ? '下一個單字' : '下一个单词'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {([0.8, 0.95, 1.15] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRate(r)}
              className={[
                'rounded-lg px-2.5 py-1.5 font-mono-code font-bold transition cursor-pointer',
                rate === r
                  ? 'bg-[var(--color-primary)] text-[var(--on-primary)]'
                  : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              {r === 0.95 ? '1.0×' : `${r}×`}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIncludeExample((v) => !v)}
            className={[
              'rounded-lg border px-2.5 py-1.5 font-semibold transition cursor-pointer',
              includeExample
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-muted)]',
            ].join(' ')}
          >
            {isTW ? '含例句' : '含例句'}
          </button>
          <button
            type="button"
            onClick={() => setLoop((v) => !v)}
            aria-label={isTW ? '循環播放' : '循环播放'}
            className={[
              'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer',
              loop
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-muted)]',
            ].join(' ')}
          >
            <Repeat className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
