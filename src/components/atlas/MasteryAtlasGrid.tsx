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
  Star,
} from 'lucide-react';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import {
  SCENES,
  getSceneBySlug,
  getSceneByUnitId,
  getScenesByUnitId,
  isFlagshipScene,
} from '@/data/scenes';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { useAppState } from '@/context/AppStateProvider';

type AtlasCategory = 'all' | 'life' | 'society' | 'career';

export function MasteryAtlasGrid() {
  const { locale, masteredSet } = useAppState();
  const isTW = locale === 'zh-TW';
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [category, setCategory] = useState<AtlasCategory>('all');

  // Global 12-domain × 168-topic mastery stats
  const totalInteractiveWords = SCENES.reduce((acc, s) => acc + s.hotspots.length, 0);
  const totalMasteredWords = SCENES.reduce(
    (acc, s) => acc + s.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length,
    0
  );
  const litDomainsCount = UNITS.filter((u) => {
    const unitScenes = getScenesByUnitId(u.id);
    return unitScenes.some((s) => s.hotspots.some((h) => masteredSet.has(h.vocab.id)));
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
            Visual Mastery Atlas · 12 / 12 Domains × {SCENES.length} / {TOTAL_TOPICS} Live Topics
          </span>
          <h2 id="atlas-heading" className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            {isTW ? '12 大人生領域全景互動圖譜' : '12 大人生领域全景互动图谱'}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {isTW
              ? `12 大領域下全部 ${TOTAL_TOPICS} 個主題已 100% 專業實作（點讀・全圖漫遊・盲測・微語法・故事對話），點開任一單元或主題即刻開學。`
              : `12 大领域下全部 ${TOTAL_TOPICS} 个主题已 100% 专业实现（点读·全图漫游·盲测·微语法·故事对话），点开任一单元或主题即刻开练。`}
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
                  ? `已點亮 ${litDomainsCount} / 12 大人生領域 · ${SCENES.length} / ${TOTAL_TOPICS} 主題全解鎖`
                  : `已点亮 ${litDomainsCount} / 12 大人生领域 · ${SCENES.length} / ${TOTAL_TOPICS} 主题全解锁`}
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
              const unitScenes = getScenesByUnitId(u.id);
              const totalInUnit = unitScenes.reduce((acc, s) => acc + s.hotspots.length, 0);
              const masteredInUnit = unitScenes.reduce(
                (acc, s) => acc + s.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length,
                0
              );
              const isLit = masteredInUnit > 0;
              return (
                <Link
                  key={u.id}
                  href={`/units/${u.id}`}
                  title={`Unit ${u.number}: ${u.en} (${isTW ? u.zhTW : u.zhCN}) — ${masteredInUnit}/${totalInUnit}`}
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
          const flagshipScene = getSceneByUnitId(unit.id);
          const unitScenes = getScenesByUnitId(unit.id);
          const totalUnitWords = unitScenes.reduce((acc, s) => acc + s.hotspots.length, 0);
          const masteredUnitWords = unitScenes.reduce(
            (acc, s) => acc + s.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length,
            0
          );
          const pct = totalUnitWords > 0 ? Math.round((masteredUnitWords / totalUnitWords) * 100) : 0;

          return (
            <article
              key={unit.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              {/* Illustrated Flagship Scene Thumbnail */}
              {flagshipScene && (
                <Link
                  href={`/units/${unit.id}`}
                  className="relative block aspect-[1200/760] w-full overflow-hidden bg-[var(--bg-muted)]"
                >
                  <svg
                    viewBox="0 0 1200 760"
                    className="h-full w-full transition duration-300 group-hover:scale-[1.02]"
                    aria-hidden="true"
                  >
                    <SceneArtwork sceneId={flagshipScene.id} />
                  </svg>
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span
                      className="rounded-lg px-2.5 py-1 font-mono-code text-[11px] font-bold text-white shadow"
                      style={{ backgroundColor: unit.color }}
                    >
                      Unit {unit.number}
                    </span>
                    <span className="rounded-lg bg-slate-900/75 px-2 py-1 font-mono-code text-[11px] font-semibold text-white backdrop-blur-sm">
                      {unit.topics.length}/{unit.topics.length} {isTW ? '主題' : '主题'}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 rounded-lg bg-slate-900/80 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-teal-200 backdrop-blur-sm">
                    {totalUnitWords} {isTW ? '雙軌詞' : '双轨词'}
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
                    {flagshipScene && (
                      <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                        {isTW ? `王牌全景：${flagshipScene.title.zhTW}` : `王牌全景：${flagshipScene.title.zhCN}`}
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 rounded-md bg-[var(--color-primary-soft)] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[var(--color-primary)]">
                    {unit.topics.length} {isTW ? '主題全開' : '主题全开'}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {isTW ? unit.summary.zhTW : unit.summary.zhCN}
                </p>

                {/* Unit-wide Mastery Progress Bar */}
                <div className="mt-3.5">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>{isTW ? '全單元互動掌握度' : '全单元互动掌握度'}</span>
                    <span className="font-mono-code font-bold text-[var(--color-primary)]">
                      {masteredUnitWords} / {totalUnitWords} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: unit.color }}
                    />
                  </div>
                </div>

                {/* Dual Action Row: Unit Full Directory + Flagship Panoramic Scene */}
                <div className="mt-4 grid grid-cols-12 gap-2">
                  <Link
                    href={`/units/${unit.id}`}
                    className="col-span-7 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                    style={{ backgroundColor: unit.color }}
                  >
                    <Layers className="h-3.5 w-3.5 shrink-0" />
                    <span>{isTW ? `全部 ${unit.topics.length} 主題` : `全部 ${unit.topics.length} 主题`}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                  {flagshipScene && (
                    <Link
                      href={`/scenes/${flagshipScene.slug}`}
                      className="col-span-5 inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>{isTW ? '全景場景' : '全景场景'}</span>
                    </Link>
                  )}
                </div>

                {/* Expand Full Clickable Topic Roadmap */}
                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedUnitId(isOpen ? null : unit.id)}
                    className="flex w-full min-h-[36px] items-center justify-between rounded-xl px-2.5 text-xs font-semibold text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? isTW
                          ? '收起主題速覽'
                          : '收起主题速览'
                        : isTW
                          ? `快速直達全部 ${unit.topics.length} 個主題`
                          : `快速直达全部 ${unit.topics.length} 个主题`}
                    </span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {isOpen && (
                    <ul className="mt-2 max-h-[260px] space-y-1 overflow-y-auto pr-1 text-xs">
                      {unit.topics.map((topic) => {
                        const slug = topic.liveSceneSlug ?? flagshipScene?.slug ?? '';
                        const topicScene = getSceneBySlug(slug);
                        const masteredInTopic = topicScene
                          ? topicScene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length
                          : 0;
                        const totalInTopic = topicScene ? topicScene.hotspots.length : 0;
                        const flagship = isFlagshipScene(slug);

                        return (
                          <li key={topic.code}>
                            <Link
                              href={`/scenes/${slug}`}
                              className={[
                                'flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 transition',
                                flagship
                                  ? 'bg-[var(--color-primary-soft)] font-semibold text-[var(--color-primary)]'
                                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-muted)]',
                              ].join(' ')}
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <span className="font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                                  {topic.code}
                                </span>
                                <span className="truncate">
                                  {topic.en} · {isTW ? topic.zhTW : topic.zhCN}
                                </span>
                              </span>
                              <span className="flex shrink-0 items-center gap-1.5">
                                {flagship && <Star className="h-3 w-3 text-amber-500" />}
                                {topic.isStory && <BookOpen className="h-3 w-3 text-[var(--color-accent)]" />}
                                <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                                  {masteredInTopic}/{totalInTopic}
                                </span>
                                <ArrowRight className="h-3 w-3 text-[var(--color-primary)]" />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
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
