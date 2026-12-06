'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  BookOpen,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import { SCENES, getSceneByUnitId } from '@/data/scenes';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { useAppState } from '@/context/AppStateProvider';

type AtlasCategory = 'all' | 'life' | 'society' | 'career';

export function MasteryAtlasGrid() {
  const { locale, masteredSet } = useAppState();
  const isTW = locale === 'zh-TW';
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [category, setCategory] = useState<AtlasCategory>('all');

  // Global 12-domain mastery stats
  const totalInteractiveWords = SCENES.reduce((acc, s) => acc + s.hotspots.length, 0);
  const totalMasteredWords = SCENES.reduce(
    (acc, s) => acc + s.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length,
    0
  );
  const litDomainsCount = UNITS.filter((u) => {
    const scene = getSceneByUnitId(u.id);
    return scene ? scene.hotspots.some((h) => masteredSet.has(h.vocab.id)) : false;
  }).length;
  const globalPct =
    totalInteractiveWords > 0 ? Math.round((totalMasteredWords / totalInteractiveWords) * 100) : 0;

  const filteredUnits = UNITS.filter((unit) => {
    if (category === 'all') return true;
    if (category === 'life') return unit.number >= 1 && unit.number <= 4;
    if (category === 'society') return unit.number >= 5 && unit.number <= 8;
    return unit.number >= 9 && unit.number <= 12;
  });

  const categories: Array<{ id: AtlasCategory; label: string }> = [
    { id: 'all', label: isTW ? '全部 12 領域' : '全部 12 领域' },
    { id: 'life', label: isTW ? '日常生活 (1–4)' : '日常生活 (1–4)' },
    { id: 'society', label: isTW ? '社會與出行 (5–8)' : '社会与出行 (5–8)' },
    { id: 'career', label: isTW ? '職場・學術・休閒 (9–12)' : '职场·学术·休闲 (9–12)' },
  ];

  return (
    <section id="atlas" aria-labelledby="atlas-heading" className="mt-10 scroll-mt-20">
      {/* Header + Category Filter */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            Visual Mastery Atlas · 12 / 12 Live Domains × {TOTAL_TOPICS} Topics
          </span>
          <h2 id="atlas-heading" className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            {isTW ? '12 大人生領域全景互動圖譜' : '12 大人生领域全景互动图谱'}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {isTW
              ? '12 大領域全數配備原創互動矢量場景（點讀・漫遊・盲測・微語法・故事對話）與完整 168 主題學習目錄。'
              : '12 大领域全数配备原创交互矢量场景（点读·漫游·盲测·微语法·故事对话）与完整 168 主题学习目录。'}
          </p>
        </div>

        <div
          role="group"
          aria-label={isTW ? '篩選學習領域' : '筛选学习领域'}
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-sm"
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat.id)}
                className={[
                  'min-h-[38px] rounded-xl px-3 text-xs font-semibold transition cursor-pointer',
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Global "Light Up 12 Life Domains" Progress Banner */}
      <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)]">
                {isTW
                  ? `已點亮 ${litDomainsCount} / 12 大人生領域`
                  : `已点亮 ${litDomainsCount} / 12 大人生领域`}
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                {isTW
                  ? `累計掌握 ${totalMasteredWords} / ${totalInteractiveWords} 個全景互動核心詞條（${globalPct}%）`
                  : `累计掌握 ${totalMasteredWords} / ${totalInteractiveWords} 个全景互动核心词条（${globalPct}%）`}
              </div>
            </div>
          </div>

          {/* 12-Segment Domain Lighting Strip */}
          <div className="flex flex-wrap items-center gap-1.5" aria-label="12-domain mastery indicator">
            {UNITS.map((u) => {
              const scene = getSceneByUnitId(u.id);
              const masteredInUnit = scene
                ? scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length
                : 0;
              const isLit = masteredInUnit > 0;
              return (
                <Link
                  key={u.id}
                  href={scene ? `/scenes/${scene.slug}` : `/units/${u.id}`}
                  title={`Unit ${u.number}: ${u.en} (${isTW ? u.zhTW : u.zhCN}) — ${masteredInUnit}/${scene?.hotspots.length ?? 0}`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono-code text-[11px] font-bold transition hover:scale-110"
                  style={{
                    backgroundColor: isLit ? u.color : 'var(--bg-muted)',
                    color: isLit ? '#FFFFFF' : 'var(--text-muted)',
                    border: isLit ? 'none' : '1px solid var(--border-subtle)',
                  }}
                >
                  {u.number}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 12 Illustrated Domain Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredUnits.map((unit) => {
          const isOpen = expandedUnitId === unit.id;
          const scene = getSceneByUnitId(unit.id);
          const totalLiveWords = scene ? scene.hotspots.length : 0;
          const objCount = scene ? scene.hotspots.filter((h) => h.kind === 'object').length : 0;
          const actCount = scene ? scene.hotspots.filter((h) => h.kind === 'action').length : 0;
          const masteredCount = scene
            ? scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length
            : 0;
          const pct = totalLiveWords > 0 ? Math.round((masteredCount / totalLiveWords) * 100) : 0;

          return (
            <article
              key={unit.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              {/* Illustrated Live Scene Thumbnail */}
              {scene && (
                <Link
                  href={`/scenes/${scene.slug}`}
                  className="relative block aspect-[1200/760] w-full overflow-hidden bg-[var(--bg-muted)]"
                >
                  <svg
                    viewBox="0 0 1200 760"
                    className="h-full w-full transition duration-300 group-hover:scale-[1.02]"
                    aria-hidden="true"
                  >
                    <SceneArtwork sceneId={scene.id} />
                  </svg>
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span
                      className="rounded-lg px-2.5 py-1 font-mono-code text-[11px] font-bold text-white shadow"
                      style={{ backgroundColor: unit.color }}
                    >
                      Unit {unit.number}
                    </span>
                    <span className="rounded-lg bg-slate-900/75 px-2 py-1 font-mono-code text-[11px] font-semibold text-white backdrop-blur-sm">
                      {scene.topicCode}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 rounded-lg bg-slate-900/80 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-teal-200 backdrop-blur-sm">
                    ① {objCount} · A {actCount}
                  </div>
                </Link>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {unit.en}{' '}
                      <span className="text-base font-semibold" style={{ color: unit.color }}>
                        {isTW ? unit.zhTW : unit.zhCN}
                      </span>
                    </h3>
                    {scene && (
                      <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                        {isTW ? scene.title.zhTW : scene.title.zhCN}
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 rounded-md bg-[var(--bg-muted)] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                    {unit.topics.length} {isTW ? '主題' : '主题'}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {isTW ? unit.summary.zhTW : unit.summary.zhCN}
                </p>

                {/* Mastery Progress Bar */}
                {scene && (
                  <div className="mt-3.5">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>{isTW ? '本領域互動掌握度' : '本领域互动掌握度'}</span>
                      <span className="font-mono-code font-bold text-[var(--color-primary)]">
                        {masteredCount} / {totalLiveWords} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: unit.color }}
                      />
                    </div>
                  </div>
                )}

                {/* Dual Action Row: Enter Interactive Scene + Unit Hub */}
                {scene && (
                  <div className="mt-4 grid grid-cols-12 gap-2">
                    <Link
                      href={`/scenes/${scene.slug}`}
                      className="col-span-8 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                      style={{ backgroundColor: unit.color }}
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>{isTW ? '進入互動場景' : '进入互动场景'}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                    <Link
                      href={`/units/${unit.id}`}
                      className="col-span-4 inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      <span>{isTW ? '總覽' : '总览'}</span>
                    </Link>
                  </div>
                )}

                {/* Expand Full Topic Roadmap */}
                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedUnitId(isOpen ? null : unit.id)}
                    className="flex w-full min-h-[36px] items-center justify-between rounded-xl px-2.5 text-xs font-semibold text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? isTW
                          ? '收起全部主題列表'
                          : '收起全部主题列表'
                        : isTW
                          ? `查看全部 ${unit.topics.length} 個結構化主題`
                          : `查看全部 ${unit.topics.length} 个结构化主题`}
                    </span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {isOpen && (
                    <ul className="mt-2 max-h-[240px] space-y-1 overflow-y-auto pr-1 text-xs">
                      {unit.topics.map((topic) => (
                        <li key={topic.code}>
                          {topic.liveSceneSlug ? (
                            <Link
                              href={`/scenes/${topic.liveSceneSlug}`}
                              className="flex items-center justify-between rounded-lg bg-[var(--color-primary-soft)] px-2.5 py-1.5 font-semibold text-[var(--color-primary)]"
                            >
                              <span className="truncate">
                                {topic.code} {topic.en} ({isTW ? topic.zhTW : topic.zhCN})
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>
                          ) : (
                            <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[var(--text-muted)]">
                              <span className="truncate">
                                <span className="font-mono-code mr-1.5 text-[11px]">{topic.code}</span>
                                {topic.en} · {isTW ? topic.zhTW : topic.zhCN}
                              </span>
                              {topic.isStory && (
                                <span className="ml-1 inline-flex shrink-0 items-center gap-0.5 rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px]">
                                  <BookOpen className="h-2.5 w-2.5" />
                                  Story
                                </span>
                              )}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
