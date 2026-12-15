'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { useAppState } from '@/context/AppStateProvider';
import type { LearningTrack } from '@/data/tracks';

export function TracksClient({ tracks }: { tracks: LearningTrack[] }) {
  const { locale, masteredSet } = useAppState();
  const isTW = locale === 'zh-TW';
  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id ?? '');

  const activeTrack = tracks.find((t) => t.id === selectedId) ?? tracks[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
          Goal-Based Curated Learning Tracks · 5 Paths
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {isTW ? '目標導向 · 5 大實景學習路線包' : '目标导向 · 5 大实景学习路线包'}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          {isTW
            ? '不知道從 168 個場景哪裡開始？按你的真實目標挑一條路線，系統會即時追蹤每站進度並帶你直達下一關。'
            : '不知道从 168 个场景哪里开始？按你的真实目标挑一条路线，系统会实时追踪每站进度并带你直达下一关。'}
        </p>
      </header>

      {/* 5 Track Selector Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {tracks.map((track) => {
          const allIds = track.scenes.flatMap((s) => s.vocabIds);
          const doneCount = allIds.filter((id) => masteredSet.has(id)).length;
          const pct = allIds.length > 0 ? Math.round((doneCount / allIds.length) * 100) : 0;
          const isSelected = activeTrack?.id === track.id;

          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedId(track.id)}
              className={[
                'flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer',
                isSelected
                  ? 'border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{track.emoji}</span>
                  <span className="font-mono-code text-[11px] font-bold text-[var(--color-primary)]">
                    {pct}%
                  </span>
                </div>
                <h2 className="mt-2.5 text-sm font-bold text-[var(--text-primary)]">
                  {isTW ? track.titleZhTW : track.titleZhCN}
                </h2>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                  {isTW ? track.durationZhTW : track.durationZhCN}
                </p>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: track.accentColor }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Track Detail & Next-Stop CTA */}
      {activeTrack && (() => {
        const nextScene =
          activeTrack.scenes.find((s) => !s.vocabIds.every((id) => masteredSet.has(id))) ??
          activeTrack.scenes[0];

        return (
          <section
            data-testid="active-track-panel"
            className="mt-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-code text-[11px] font-bold text-white"
                  style={{ backgroundColor: activeTrack.accentColor }}
                >
                  <Sparkles className="h-3 w-3" />
                  {activeTrack.badge}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {activeTrack.emoji} {isTW ? activeTrack.titleZhTW : activeTrack.titleZhCN}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[var(--text-muted)]">
                  {isTW ? activeTrack.descriptionZhTW : activeTrack.descriptionZhCN}
                </p>
              </div>

              {nextScene && (
                <Link
                  href={`/scenes/${nextScene.slug}?mode=focus`}
                  className="btn-tactile inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-5 text-sm font-bold text-white shadow-sm"
                >
                  <Compass className="h-4 w-4" />
                  {isTW ? `開始下一站：${nextScene.titleZhTW}` : `开始下一站：${nextScene.titleZhCN}`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {activeTrack.scenes.map((scene, idx) => {
                const mastered = scene.vocabIds.filter((id) => masteredSet.has(id)).length;
                const complete = scene.vocabIds.length > 0 && mastered === scene.vocabIds.length;
                return (
                  <li key={scene.slug}>
                    <Link
                      href={`/scenes/${scene.slug}`}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition hover:border-[var(--color-primary)] hover:shadow-sm"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={[
                            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono-code text-xs font-bold',
                            complete
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[var(--bg-muted)] text-[var(--text-primary)]',
                          ].join(' ')}
                        >
                          {complete ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                            {scene.topicCode} · {mastered}/{scene.vocabIds.length}
                          </div>
                          <div className="truncate text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)]">
                            {isTW ? scene.titleZhTW : scene.titleZhCN}
                          </div>
                          <div className="truncate text-xs text-[var(--text-muted)]">{scene.titleEn}</div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })()}
    </div>
  );
}
