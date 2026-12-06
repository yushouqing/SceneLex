'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronUp, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import { SCENES } from '@/data/scenes';
import { useAppState } from '@/context/AppStateProvider';

export function MasteryAtlasGrid() {
  const { locale, masteredSet } = useAppState();
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>('housing');

  return (
    <section aria-labelledby="atlas-heading" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            Visual Mastery Atlas · 12 Units × {TOTAL_TOPICS} Topics
          </span>
          <h2 id="atlas-heading" className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            {locale === 'zh-TW' ? '12 大人生領域全景學習地圖' : '12 大人生领域全景学习地图'}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {locale === 'zh-TW'
              ? '完整映射《牛津圖解詞典》第三版 168 個生活→職場→學術主題；帶有「立即體驗」徽章的 3 大王牌互動場景已全面上線。'
              : '完整映射 12 大领域 168 个生活→职场→学术主题；带有“立即体验”徽章的 3 大王牌交互场景已全功能开放。'}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {UNITS.map((unit) => {
          const isOpen = expandedUnitId === unit.id;
          const liveScenes = SCENES.filter((s) => s.unitId === unit.id);
          const totalLiveWords = liveScenes.reduce((acc, s) => acc + s.hotspots.length, 0);
          const masteredCount = liveScenes.reduce(
            (acc, s) => acc + s.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length,
            0
          );

          return (
            <div
              key={unit.id}
              className="flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm transition hover:shadow-md"
            >
              <div className="h-1.5 w-full rounded-t-2xl" style={{ backgroundColor: unit.color }} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="inline-block rounded-md px-2 py-0.5 font-mono-code text-[11px] font-bold text-white"
                      style={{ backgroundColor: unit.color }}
                    >
                      Unit {unit.number}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {unit.en}{' '}
                      <span className="text-base font-medium text-[var(--text-muted)]">
                        {locale === 'zh-TW' ? unit.zhTW : unit.zhCN}
                      </span>
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                    {unit.topics.length} {locale === 'zh-TW' ? '主題' : '主题'}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {locale === 'zh-TW' ? unit.summary.zhTW : unit.summary.zhCN}
                </p>

                {/* Live Interactive Scene CTA if available */}
                {liveScenes.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {liveScenes.map((scene) => (
                      <Link
                        key={scene.slug}
                        href={`/scenes/${scene.slug}`}
                        className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                        style={{ backgroundColor: unit.color }}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5" />
                          {scene.topicCode} {scene.title.en} · {locale === 'zh-TW' ? '立即互動' : '立即互动'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ))}
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>{locale === 'zh-TW' ? '本單元互動掌握度' : '本单元互动掌握度'}</span>
                      <span className="font-mono-code font-bold text-[var(--color-primary)]">
                        {masteredCount} / {totalLiveWords}
                      </span>
                    </div>
                  </div>
                )}

                {/* Expand 168-Topic Full Roadmap */}
                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedUnitId(isOpen ? null : unit.id)}
                    className="flex w-full min-h-[38px] items-center justify-between rounded-xl bg-[var(--bg-muted)] px-3 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? locale === 'zh-TW'
                          ? '收起全部主題列表'
                          : '收起全部主题列表'
                        : locale === 'zh-TW'
                          ? `展開全部 ${unit.topics.length} 個主題`
                          : `展开全部 ${unit.topics.length} 个主题`}
                    </span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {isOpen && (
                    <ul className="mt-2.5 max-h-[260px] space-y-1 overflow-y-auto pr-1 text-xs">
                      {unit.topics.map((topic) => (
                        <li key={topic.code}>
                          {topic.liveSceneSlug ? (
                            <Link
                              href={`/scenes/${topic.liveSceneSlug}`}
                              className="flex items-center justify-between rounded-lg bg-[var(--color-primary-soft)] px-2.5 py-1.5 font-semibold text-[var(--color-primary)]"
                            >
                              <span>
                                {topic.code} {topic.en} ({locale === 'zh-TW' ? topic.zhTW : topic.zhCN})
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>
                          ) : (
                            <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[var(--text-muted)]">
                              <span className="truncate">
                                <span className="font-mono-code mr-1.5 text-[11px]">{topic.code}</span>
                                {topic.en} · {locale === 'zh-TW' ? topic.zhTW : topic.zhCN}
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
            </div>
          );
        })}
      </div>
    </section>
  );
}
