'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Zap, Volume2, RotateCcw, Trophy, Flame } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { playCelebrationFanfare, playCorrectChime, playWrongBuzz } from '@/lib/sound-fx';
import { useFocusTrap } from '@/lib/use-focus-trap';
import type { Locale } from '@/types/scenelex';

export interface SprintWordItem {
  id: string;
  word: string;
  ipa: string;
  zhCN: string;
  zhTW: string;
  topicCode: string;
}

interface UnitSprintModalProps {
  unitTitle: string;
  pool: SprintWordItem[];
  locale: Locale;
  onClose: () => void;
  onMastered: (vocabId: string) => void;
  onMistake: (vocabId: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function UnitSprintModal({
  unitTitle,
  pool,
  locale,
  onClose,
  onMastered,
  onMistake,
}: UnitSprintModalProps) {
  const isTW = locale === 'zh-TW';
  const [timeLeft, setTimeLeft] = useState(60);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [queue, setQueue] = useState<SprintWordItem[]>(() => shuffle(pool));
  const [idx, setIdx] = useState(0);
  const [options, setOptions] = useState<SprintWordItem[]>([]);
  const [flash, setFlash] = useState<{ id: string; ok: boolean } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(containerRef, true, onClose);

  const current = queue[idx % queue.length];

  const buildOptions = useCallback(
    (target: SprintWordItem) => {
      const distractors = shuffle(pool.filter((p) => p.id !== target.id)).slice(0, 3);
      return shuffle([target, ...distractors]);
    },
    [pool]
  );

  useEffect(() => {
    if (current && !finished) {
      setOptions(buildOptions(current));
      speakText(current.word, { accent: 'en-US', rate: 1.0 });
    }
  }, [current, finished, buildOptions]);

  // Countdown timer
  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setFinished(true);
          playCelebrationFanfare();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [finished]);

  const handlePick = useCallback(
    (choice: SprintWordItem) => {
      if (finished || flash || !current) return;
      const ok = choice.id === current.id;
      setFlash({ id: choice.id, ok });
      setAnswered((a) => a + 1);
      if (ok) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setBestCombo((b) => Math.max(b, nextCombo));
        setScore((s) => s + 1);
        playCorrectChime(Math.min(4, nextCombo));
        onMastered(current.id);
      } else {
        setCombo(0);
        playWrongBuzz();
        onMistake(current.id);
      }
      setTimeout(() => {
        setFlash(null);
        setIdx((i) => i + 1);
      }, 360);
    },
    [finished, flash, current, combo, onMastered, onMistake]
  );

  // Keyboard shortcuts (1-4 to pick, R to replay audio, Esc to close)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (finished) return;
      if (e.key.toLowerCase() === 'r' && current) {
        speakText(current.word);
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 4 && options[num - 1]) {
        handlePick(options[num - 1]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, finished, current, options, handlePick]);

  const restart = () => {
    setQueue(shuffle(pool));
    setIdx(0);
    setScore(0);
    setAnswered(0);
    setCombo(0);
    setBestCombo(0);
    setTimeLeft(60);
    setFinished(false);
    setFlash(null);
  };

  if (pool.length < 4 || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isTW ? '60 秒跨主題穿插閃電戰' : '60 秒跨主题穿插闪电战'}
      data-testid="unit-sprint-modal"
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
              <Zap className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                {isTW ? '60 秒跨主題大混考' : '60 秒跨主题大混考'} · {unitTitle}
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                {isTW ? '穿插提取記憶（鍵盤 1–4 秒選 · R 重播）' : '穿插提取记忆（键盘 1–4 秒选 · R 重播）'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTW ? '關閉' : '关闭'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Telemetry */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-[var(--bg-muted)] py-2">
            <div className={`font-mono-code text-lg font-extrabold ${timeLeft <= 10 ? 'text-rose-600 animate-pulse' : 'text-[var(--text-primary)]'}`}>
              {timeLeft}s
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">{isTW ? '倒數' : '倒计时'}</div>
          </div>
          <div className="rounded-xl bg-[var(--bg-muted)] py-2">
            <div className="font-mono-code text-lg font-extrabold text-[var(--color-primary)]">
              {score} / {answered}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">{isTW ? '命中' : '命中'}</div>
          </div>
          <div className="rounded-xl bg-[var(--bg-muted)] py-2">
            <div className="inline-flex items-center gap-1 font-mono-code text-lg font-extrabold text-amber-600">
              <Flame className="h-4 w-4" />
              {combo}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">{isTW ? '連擊' : '连击'}</div>
          </div>
        </div>

        {finished ? (
          <div className="mt-6 rounded-2xl bg-[var(--bg-muted)] p-6 text-center">
            <Trophy className="mx-auto h-10 w-10 text-amber-500" />
            <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW ? '60 秒閃電戰完成！' : '60 秒闪电战完成！'}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {isTW
                ? `答對 ${score} / ${answered} 題（正確率 ${answered > 0 ? Math.round((score / answered) * 100) : 0}%），最高連擊 ${bestCombo}！`
                : `答对 ${score} / ${answered} 题（正确率 ${answered > 0 ? Math.round((score / answered) * 100) : 0}%），最高连击 ${bestCombo}！`}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={restart}
                className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-bold text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                {isTW ? '再來一輪' : '再来一轮'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                {isTW ? '返回單元' : '返回单元'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            {/* Prompt Card */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-5 text-center">
              <span className="rounded-full bg-[var(--bg-card)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                Topic {current.topicCode}
              </span>
              <div className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                {current.word}
              </div>
              <div className="mt-0.5 font-mono-code text-xs text-[var(--text-muted)]">{current.ipa}</div>
              <button
                type="button"
                onClick={() => speakText(current.word)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {isTW ? '重播發音 (R)' : '重播发音 (R)'}
              </button>
            </div>

            {/* 4 Options */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.map((opt, i) => {
                const isPicked = flash?.id === opt.id;
                const isAnswer = flash && opt.id === current.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handlePick(opt)}
                    className={[
                      'flex min-h-[56px] items-center gap-2.5 rounded-2xl border p-3.5 text-left text-sm font-semibold transition cursor-pointer',
                      isPicked
                        ? flash.ok
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-rose-600 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                        : isAnswer
                          ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
                    ].join(' ')}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] font-mono-code text-xs font-bold text-[var(--text-muted)]">
                      {i + 1}
                    </span>
                    <span className="truncate">{isTW ? opt.zhTW : opt.zhCN}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
