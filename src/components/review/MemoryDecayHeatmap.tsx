'use client';

import Link from 'next/link';
import { Brain, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { UNITS } from '@/data/units';
import { getScenesByUnitId } from '@/data/scenes';
import type { Locale, StoredCard } from '@/types/scenelex';

interface MemoryDecayHeatmapProps {
  cards: Record<string, StoredCard>;
  masteredSet: Set<string>;
  locale: Locale;
}

/**
 * 12-Domain FSRS Memory Freshness & Decay Heatmap.
 * Translates each domain's mastered count & FSRS due cards into an instant
 * brain-freshness radar: Fresh Emerald / Fading Amber / Unexplored Slate.
 */
export function MemoryDecayHeatmap({ cards, masteredSet, locale }: MemoryDecayHeatmapProps) {
  const isTW = locale === 'zh-TW';
  const nowMs = Date.now();

  return (
    <section
      aria-labelledby="decay-heatmap-heading"
      className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-[var(--color-primary)]" />
          <h3 id="decay-heatmap-heading" className="text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '12 大人生領域大腦記憶保鮮熱力星圖' : '12 大人生领域大脑记忆保鲜热力星图'}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            {isTW ? '記憶牢固' : '记忆牢固'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            {isTW ? '臨近遺忘' : '临近遗忘'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            {isTW ? '待開啟' : '待开启'}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {UNITS.map((unit) => {
          const unitScenes = getScenesByUnitId(unit.id);
          const allVocabIds = unitScenes.flatMap((s) => s.hotspots.map((h) => h.vocab.id));
          const masteredCount = allVocabIds.filter((id) => masteredSet.has(id)).length;
          const dueInUnit = allVocabIds.filter((id) => {
            const c = cards[id];
            return c && new Date(c.due).getTime() <= nowMs;
          }).length;

          const status: 'fading' | 'fresh' | 'idle' =
            dueInUnit > 0 ? 'fading' : masteredCount > 0 ? 'fresh' : 'idle';

          return (
            <Link
              key={unit.id}
              href={`/units/${unit.id}`}
              className={[
                'flex flex-col justify-between rounded-xl border p-3 text-xs transition hover:-translate-y-0.5 hover:shadow-sm',
                status === 'fading'
                  ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30'
                  : status === 'fresh'
                    ? 'border-green-300 bg-green-50/70 dark:border-green-800 dark:bg-green-950/30'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-muted)]/60',
              ].join(' ')}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-code text-[11px] font-bold" style={{ color: unit.color }}>
                  Unit {unit.number}
                </span>
                {status === 'fading' ? (
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                ) : status === 'fresh' ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                ) : null}
              </div>
              <div className="mt-1 truncate font-bold text-[var(--text-primary)]">
                {isTW ? unit.zhTW : unit.zhCN}
              </div>
              <div className="mt-1 flex items-center justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
                <span>
                  {masteredCount}/{allVocabIds.length}
                </span>
                {dueInUnit > 0 && (
                  <span className="font-bold text-amber-700 dark:text-amber-300">
                    {dueInUnit} {isTW ? '待搶救' : '待抢救'}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
