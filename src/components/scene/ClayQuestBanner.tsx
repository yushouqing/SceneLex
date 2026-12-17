'use client';

import { Volume2, CheckCircle2, Trophy, RotateCcw, X, Compass } from 'lucide-react';
import { speakText } from '@/lib/speech';
import type { ClayQuest } from '@/data/quests';
import type { Locale } from '@/types/scenelex';

interface ClayQuestBannerProps {
  quest: ClayQuest;
  stepIdx: number;
  completed: boolean;
  wrongHint: string | null;
  locale: Locale;
  onRestart: () => void;
  onExit: () => void;
}

/**
 * Pixar-style speech-bubble Quest HUD mounted directly above the 3D Clay Diorama Canvas.
 * Lets the learner listen to sequential real-world English missions and click the actual
 * 3D clay objects in order to complete the story.
 */
export function ClayQuestBanner({
  quest,
  stepIdx,
  completed,
  wrongHint,
  locale,
  onRestart,
  onExit,
}: ClayQuestBannerProps) {
  const isTW = locale === 'zh-TW';
  const currentStep = quest.steps[stepIdx];

  return (
    <div
      data-testid="clay-quest-banner"
      className="mb-3 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-r from-amber-50 via-[#FFFBF0] to-teal-50/70 p-4 shadow-sm dark:border-amber-600/60 dark:from-amber-950/40 dark:via-slate-900 dark:to-teal-950/30"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-base shadow-sm">
            {quest.emoji}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                PLAYABLE CLAY QUEST · {Math.min(stepIdx + (completed ? 0 : 1), quest.steps.length)}/{quest.steps.length}
              </span>
            </div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {isTW ? quest.titleZhTW : quest.titleZhCN}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!completed && currentStep && (
            <button
              type="button"
              onClick={() => speakText(currentStep.cueEn, { accent: 'en-US', rate: 0.94 })}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-[var(--color-primary)] px-3 text-xs font-bold text-white cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {isTW ? '重聽任務指令' : '重听任务指令'}
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            aria-label={isTW ? '退出任務模式' : '退出任务模式'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 text-[var(--text-muted)] hover:text-[var(--text-primary)] dark:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Step progress dots */}
      <div className="mt-3 flex items-center gap-1.5">
        {quest.steps.map((s, i) => {
          const done = completed || i < stepIdx;
          const active = !completed && i === stepIdx;
          return (
            <div
              key={s.targetHotspotId + i}
              className={[
                'flex h-2 flex-1 rounded-full transition-all',
                done
                  ? 'bg-emerald-500'
                  : active
                    ? 'bg-amber-500 animate-pulse'
                    : 'bg-amber-200/80 dark:bg-slate-700',
              ].join(' ')}
            />
          );
        })}
      </div>

      {completed ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-500/15 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200">
            <Trophy className="h-5 w-5 text-amber-500" />
            <span className="text-xs font-bold">
              {isTW
                ? '🎉 劇情任務完美通關！你在真實 3D 粘土空間裡成功聽懂並執行了全部英文指令！'
                : '🎉 剧情任务完美通关！你在真实 3D 粘土空间里成功听懂并执行了全部英文指令！'}
            </span>
          </div>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {isTW ? '再玩一次' : '再玩一次'}
          </button>
        </div>
      ) : (
        currentStep && (
          <div className="mt-3 rounded-xl bg-white/90 px-3.5 py-2.5 shadow-sm ring-1 ring-amber-200/80 dark:bg-slate-900/90 dark:ring-amber-800/60">
            <div className="flex items-start gap-2">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">“{currentStep.cueEn}”</p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {isTW ? currentStep.cueZhTW : currentStep.cueZhCN}
                </p>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400/70" />
            </div>
            {wrongHint && (
              <p className="mt-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">{wrongHint}</p>
            )}
          </div>
        )
      )}
    </div>
  );
}
