'use client';

import { Volume2, RotateCcw, Flame, CheckCircle2, Sparkles } from 'lucide-react';
import { speakText } from '@/lib/speech';
import type { Hotspot, Locale } from '@/types/scenelex';

interface BlindRecallPanelProps {
  target: Hotspot | null;
  currentIndex: number;
  total: number;
  score: number;
  combo: number;
  lastFeedback: { ok: boolean; message: string } | null;
  finished: boolean;
  locale: Locale;
  onRestart: () => void;
  onSkip: () => void;
}

export function BlindRecallPanel({
  target,
  currentIndex,
  total,
  score,
  combo,
  lastFeedback,
  finished,
  locale,
  onRestart,
  onSkip,
}: BlindRecallPanelProps) {
  if (finished || !target) {
    return (
      <div
        data-testid="blind-recall-panel"
        className="rounded-2xl border border-green-300 bg-green-50/80 p-5 text-center dark:border-green-800 dark:bg-green-950/30"
      >
        <Sparkles className="mx-auto h-8 w-8 text-green-600" />
        <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
          {locale === 'zh-TW' ? '盲測找物通關！' : '盲测找物通关！'}
        </h3>
        <p data-testid="blind-score" className="mt-1 font-mono-code text-lg font-bold text-green-700 dark:text-green-400">
          {score} / {total}
        </p>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          {locale === 'zh-TW'
            ? '答錯的詞條已自動加入你的本地 FSRS 遺忘曲線複習庫。'
            : '答错的词条已自动加入你的本地 FSRS 遗忘曲线复习库。'}
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-sm font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          {locale === 'zh-TW' ? '再來一輪' : '再来一轮'}
        </button>
      </div>
    );
  }

  const meaning = locale === 'zh-TW' ? target.vocab.zhTW : target.vocab.zhCN;

  return (
    <div
      data-testid="blind-recall-panel"
      className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--color-accent)]">
          {locale === 'zh-TW' ? '盲測找物模式' : '盲测找物模式'} · {currentIndex + 1}/{total}
        </span>
        <div className="flex items-center gap-3">
          <span data-testid="blind-score" className="inline-flex items-center gap-1 font-mono-code font-bold text-[var(--text-primary)]">
            <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
            {score}
          </span>
          <span className="inline-flex items-center gap-1 font-mono-code font-bold text-[var(--color-accent)]">
            <Flame className="h-3.5 w-3.5" />
            {combo}x
          </span>
        </div>
      </div>

      {/* Hidden metadata anchor for deterministic tests without spoiling UI */}
      <span data-testid="blind-target-badge" data-badge={target.badge} className="sr-only">
        Target active
      </span>

      <div className="mt-4 rounded-xl bg-[var(--bg-muted)] p-4 text-center">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          {locale === 'zh-TW' ? '請在左側場景圖中點擊對應位置：' : '请在左侧场景图中点击对应位置：'}
        </p>
        <p className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">{target.vocab.word}</p>
        <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">{meaning}</p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => speakText(target.vocab.word, { accent: 'en-US', rate: 1 })}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            <Volume2 className="h-4 w-4" />
            {locale === 'zh-TW' ? '聽發音' : '听发音'}
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {locale === 'zh-TW' ? '跳過並加入複習' : '跳过并加入复习'}
          </button>
        </div>
      </div>

      {lastFeedback && (
        <div
          role="status"
          className={[
            'mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium',
            lastFeedback.ok
              ? 'bg-green-50 text-green-800 dark:bg-green-950/50 dark:text-green-300'
              : 'bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-300',
          ].join(' ')}
        >
          {lastFeedback.message}
        </div>
      )}
    </div>
  );
}
