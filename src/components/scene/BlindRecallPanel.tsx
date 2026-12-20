'use client';

import { Volume2, RotateCcw, Flame, CheckCircle2, Sparkles, Headphones, Moon, Eye, Shuffle } from 'lucide-react';
import { speakText } from '@/lib/speech';
import type { Hotspot, Locale } from '@/types/scenelex';

export type BlindRecallVariant = 'standard' | 'audio-only' | 'silhouette';

interface BlindRecallPanelProps {
  target: Hotspot | null;
  currentIndex: number;
  total: number;
  score: number;
  combo: number;
  variant: BlindRecallVariant;
  lastFeedback: { ok: boolean; message: string } | null;
  finished: boolean;
  locale: Locale;
  onChangeVariant: (variant: BlindRecallVariant) => void;
  onRestart: () => void;
  onSkip: () => void;
}

export function BlindRecallPanel({
  target,
  currentIndex,
  total,
  score,
  combo,
  variant,
  lastFeedback,
  finished,
  locale,
  onChangeVariant,
  onRestart,
  onSkip,
}: BlindRecallPanelProps) {
  const isTW = locale === 'zh-TW';

  const variantTabs: Array<{ id: BlindRecallVariant; label: string; icon: typeof Eye }> = [
    { id: 'standard', label: isTW ? '經典找物' : '经典找物', icon: Eye },
    { id: 'audio-only', label: isTW ? '聽音直連' : '听音直连', icon: Headphones },
    { id: 'silhouette', label: isTW ? '剪影記憶' : '剪影记忆', icon: Moon },
  ];

  if (finished || !target) {
    return (
      <div
        data-testid="blind-recall-panel"
        className="rounded-2xl border border-green-300 bg-green-50/80 p-5 text-center dark:border-green-800 dark:bg-green-950/30"
      >
        <Sparkles className="mx-auto h-8 w-8 text-green-600" />
        <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
          {isTW ? '盲測找物通關！' : '盲测找物通关！'}
        </h3>
        <p data-testid="blind-score" className="mt-1 font-mono-code text-lg font-bold text-green-700 dark:text-green-400">
          {score} / {total}
        </p>
        <p className="mt-2 text-xs text-[var(--text-muted)]">
          {isTW
            ? '答錯的詞條已自動加入錯題本與本地 FSRS 遺忘曲線複習庫。'
            : '答错的词条已自动加入错题本与本地 FSRS 遗忘曲线复习库。'}
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-sm font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          {isTW ? '再來一輪' : '再来一轮'}
        </button>
      </div>
    );
  }

  const meaning = isTW ? target.vocab.zhTW : target.vocab.zhCN;

  return (
    <div
      data-testid="blind-recall-panel"
      className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      {/* Brain-Science Recall Sub-mode Switcher */}
      <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-[var(--bg-muted)] p-1 text-[11px]">
        {variantTabs.map((vt) => {
          const Icon = vt.icon;
          const active = variant === vt.id;
          return (
            <button
              key={vt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChangeVariant(vt.id)}
              className={[
                'inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg font-semibold transition cursor-pointer',
                active
                  ? 'bg-[var(--bg-card)] text-[var(--color-accent)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              <Icon className="h-3.5 w-3.5" />
              {vt.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--color-accent)]">
          {variant === 'audio-only'
            ? isTW
              ? '純聽音母語直連'
              : '纯听音母语直连'
            : variant === 'silhouette'
              ? isTW
                ? '剪影空間宮殿提取'
                : '剪影空间宫殿提取'
              : isTW
                ? '盲測找物模式'
                : '盲测找物模式'}{' '}
          · {isTW ? '亂序' : '乱序'} {currentIndex + 1}/{total}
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
        {variant === 'audio-only' ? (
          <>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {isTW
                ? '跳過中文翻譯！聽原音直擊左側畫面中的對應物品：'
                : '跳过中文翻译！听原音直击左侧画面中的对应物品：'}
            </p>
            <div className="my-3 flex items-center justify-center">
              <button
                type="button"
                onClick={() => speakText(target.vocab.word, { accent: 'en-US', rate: 0.92 })}
                className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--on-primary)] shadow-lg transition hover:scale-105 cursor-pointer"
                aria-label={isTW ? '重播聽音題目' : '重播听音题目'}
              >
                <Volume2 className="h-8 w-8" />
              </button>
            </div>
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              {isTW ? '點擊大喇叭重播 · 0.75x 慢速可輔助精聽' : '点击大喇叭重播 · 0.75x 慢速可辅助精听'}
            </p>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {variant === 'silhouette'
                ? isTW
                  ? '腦海中回想造型，點擊對應剪影點亮全彩真身：'
                  : '脑海中回想造型，点击对应剪影点亮全彩真身：'
                : isTW
                  ? '請在左側場景圖中點擊對應位置：'
                  : '请在左侧场景图中点击对应位置：'}
            </p>
            <p className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">{target.vocab.word}</p>
            <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">{meaning}</p>
          </>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => speakText(target.vocab.word, { accent: 'en-US', rate: 1 })}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-3.5 text-xs font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            <Volume2 className="h-4 w-4" />
            {isTW ? '聽發音' : '听发音'}
          </button>
          <button
            type="button"
            onClick={() => speakText(target.vocab.word, { accent: 'en-US', rate: 0.72 })}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            0.75x
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isTW ? '跳過入複習' : '跳过入复习'}
          </button>
          <button
            type="button"
            onClick={onRestart}
            aria-label={isTW ? '重新洗牌' : '重新洗牌'}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {isTW ? '洗牌' : '洗牌'}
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
