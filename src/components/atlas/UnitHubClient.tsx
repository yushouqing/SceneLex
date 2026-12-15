'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Sparkles,
  Volume2,
  Compass,
  Layers,
  Star,
  Zap,
} from 'lucide-react';
import { UNITS } from '@/data/units';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { UnitSprintModal, type SprintWordItem } from './UnitSprintModal';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { SceneData, UnitMeta } from '@/types/scenelex';

export interface UnitTopicSummary {
  slug: string;
  sceneId: string;
  topicCode: string;
  vocabIds: string[];
  isFlagship: boolean;
  topicVisual: TopicVisualMetadata | null;
}

interface UnitHubClientProps {
  unit: UnitMeta;
  scene: SceneData;
  topicSummaries?: UnitTopicSummary[];
  sprintPool?: SprintWordItem[];
}

export function UnitHubClient({ unit, scene, topicSummaries, sprintPool = [] }: UnitHubClientProps) {
  const { locale, masteredSet, markMastered, recordMistake } = useAppState();
  const isTW = locale === 'zh-TW';
  const [sprintOpen, setSprintOpen] = useState(false);

  const summaryBySlug = new Map<string, UnitTopicSummary>(
    (topicSummaries ?? []).map((t) => [t.slug, t])
  );
  const firstTopicSlug = topicSummaries?.[0]?.slug ?? unit.topics[0]?.liveSceneSlug ?? scene.slug;
  const firstTopicCode = topicSummaries?.[0]?.topicCode ?? unit.topics[0]?.code ?? scene.topicCode;

  // Unit-wide mastery across EVERY topic inside this unit
  const totalUnitWords = topicSummaries
    ? topicSummaries.reduce((sum, s) => sum + s.vocabIds.length, 0)
    : scene.hotspots.length;
  const masteredUnitWords = topicSummaries
    ? topicSummaries.reduce(
        (sum, s) => sum + s.vocabIds.filter((id) => masteredSet.has(id)).length,
        0
      )
    : scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length;
  const completedTopicsCount = topicSummaries
    ? topicSummaries.filter(
        (s) => s.vocabIds.length > 0 && s.vocabIds.every((id) => masteredSet.has(id))
      ).length
    : 0;
  const pct = totalUnitWords > 0 ? Math.round((masteredUnitWords / totalUnitWords) * 100) : 0;

  const unitIdx = UNITS.findIndex((u) => u.id === unit.id);
  const prevUnit = unitIdx > 0 ? UNITS[unitIdx - 1] : null;
  const nextUnit = unitIdx >= 0 && unitIdx < UNITS.length - 1 ? UNITS[unitIdx + 1] : null;

  const objectCount = scene.hotspots.filter((h) => h.kind === 'object').length;
  const actionCount = scene.hotspots.filter((h) => h.kind === 'action').length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Unit Accent Bar */}
      <div className="mb-6 h-2 w-full rounded-full" style={{ backgroundColor: unit.color }} />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-primary)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {isTW ? '返回 12 大人生領域全景圖譜' : '返回 12 大人生领域全景图谱'}
      </Link>

      {/* Editorial Hero Header */}
      <header className="mt-4 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm lg:grid-cols-12 sm:p-8">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-lg px-2.5 py-1 font-mono-code text-xs font-bold text-white"
              style={{ backgroundColor: unit.color }}
            >
              Unit {unit.number} / 12
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--color-primary-soft)] px-2.5 py-1 font-mono-code text-xs font-bold text-[var(--color-primary)]">
              <Layers className="h-3.5 w-3.5" />
              {unit.topics.length} / {unit.topics.length} {isTW ? '主題全數可互動' : '主题全数可互动'}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {unit.en}
          </h1>
          <div className="mt-1 text-xl font-bold" style={{ color: unit.color }}>
            {isTW ? unit.zhTW : unit.zhCN}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {isTW ? unit.summary.zhTW : unit.summary.zhCN}
          </p>

          {/* Unit-Wide Mastery Bar */}
          <div className="mt-5 rounded-2xl bg-[var(--bg-muted)] p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-primary)]">
                {isTW
                  ? `全單元掌握進度（已完成 ${completedTopicsCount}/${unit.topics.length} 主題）`
                  : `全单元掌握进度（已完成 ${completedTopicsCount}/${unit.topics.length} 主题）`}
              </span>
              <span className="font-mono-code text-[var(--color-primary)]">
                {masteredUnitWords} / {totalUnitWords} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-card)]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: unit.color }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/scenes/${firstTopicSlug}`}
              className="btn-tactile inline-flex min-h-[46px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-5 text-sm font-bold text-[var(--on-primary)] shadow-md transition hover:brightness-105"
            >
              <Compass className="h-4 w-4" />
              {isTW ? `從 ${firstTopicCode} 依序開始學` : `从 ${firstTopicCode} 依序开始学`}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {firstTopicSlug !== scene.slug && (
              <Link
                href={`/scenes/${scene.slug}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Star className="h-4 w-4 text-amber-500" />
                {isTW ? `直達王牌全景 ${scene.topicCode}` : `直达王牌全景 ${scene.topicCode}`}
              </Link>
            )}
            {sprintPool.length >= 4 && (
              <button
                type="button"
                onClick={() => setSprintOpen(true)}
                data-testid="open-unit-sprint-btn"
                className="btn-tactile inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-amber-500 px-4 text-sm font-bold text-slate-950 shadow-sm cursor-pointer"
              >
                <Zap className="h-4 w-4" />
                {isTW ? '60 秒單元大混考' : '60 秒单元大混考'}
              </button>
            )}
          </div>
        </div>

        {/* Interactive SVG Flagship Scene Preview Card */}
        <div className="lg:col-span-6">
          <Link
            href={`/scenes/${scene.slug}`}
            className="group block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] shadow-sm transition hover:border-[var(--color-primary)] hover:shadow-md"
          >
            <div className="relative aspect-[1200/760] w-full overflow-hidden">
              <svg
                viewBox="0 0 1200 760"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                role="img"
                aria-label={scene.title.en}
              >
                <SceneArtwork sceneId={scene.id} />
              </svg>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  {scene.topicCode} {scene.title.en}
                </span>
                <span className="shrink-0 font-mono-code text-[11px] text-teal-200">
                  {objectCount} {isTW ? '名詞' : '名词'} · {actionCount} {isTW ? '動作' : '动作'}
                </span>
              </div>
            </div>
          </Link>
        </div>
      </header>

      {/* Complete Interactive Unit Topic Directory — ALL Topics Live & Clickable */}
      <section aria-labelledby="unit-topics-heading" className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              100% Interactive Unit Curriculum · {unit.topics.length} Live Topics
            </span>
            <h2 id="unit-topics-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW
                ? `本單元全部 ${unit.topics.length} 個專業互動主題（任選即學）`
                : `本单元全部 ${unit.topics.length} 个专业互动主题（任选即学）`}
            </h2>
          </div>
          <span className="rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
            {isTW
              ? `共 ${totalUnitWords} 個雙軌互動詞條 · 含微語法與實戰對話`
              : `共 ${totalUnitWords} 个双轨互动词条 · 含微语法与实战对话`}
          </span>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {unit.topics.map((topic) => {
            const topicMeta = topic.liveSceneSlug ? summaryBySlug.get(topic.liveSceneSlug) : undefined;
            const topicTotal = topicMeta ? topicMeta.vocabIds.length : 12;
            const topicMastered = topicMeta
              ? topicMeta.vocabIds.filter((id) => masteredSet.has(id)).length
              : 0;
            const isComplete = topicTotal > 0 && topicMastered === topicTotal;
            const flagship = topicMeta?.isFlagship ?? topic.liveSceneSlug === scene.slug;

            return (
              <li key={topic.code}>
                <Link
                  href={`/scenes/${topic.liveSceneSlug ?? scene.slug}`}
                  className={[
                    'group flex h-full flex-col overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-md',
                    flagship
                      ? 'border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]',
                  ].join(' ')}
                >
                  {/* Mini panoramic scene preview for every single topic */}
                  {topicMeta && (
                    <div className="relative aspect-[1200/760] w-full overflow-hidden bg-[var(--bg-muted)]">
                      <svg
                        viewBox="0 0 1200 760"
                        className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                        aria-hidden="true"
                      >
                        <SceneArtwork sceneId={topicMeta.sceneId} topicVisual={topicMeta.topicVisual} />
                      </svg>
                      <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1 font-mono-code text-[10px] font-bold">
                        <span
                          className="rounded-md px-1.5 py-0.5 text-white shadow"
                          style={{ backgroundColor: unit.color }}
                        >
                          {topic.code}
                        </span>
                        {flagship && (
                          <span className="inline-flex items-center gap-0.5 rounded-md bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-slate-900 shadow">
                            <Star className="h-2.5 w-2.5" />
                            {isTW ? '王牌全景' : '王牌全景'}
                          </span>
                        )}
                        {topic.isStory && (
                          <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-bold text-amber-200 backdrop-blur-sm">
                            <BookOpen className="h-2.5 w-2.5" />
                            {isTW ? '壓軸故事' : '压轴故事'}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)]">
                          {topic.en}
                        </div>
                        <div className="truncate text-xs text-[var(--text-muted)]">
                          {isTW ? topic.zhTW : topic.zhCN}
                        </div>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]" />
                    </div>

                    {/* Per-topic mastery pill */}
                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)]/70 pt-2 text-[11px]">
                      <span className="text-[var(--text-muted)]">
                        {isTW ? '實景點讀 · 盲測 · 語法 · 對話' : '实景点读 · 盲测 · 语法 · 对话'}
                      </span>
                      <span
                        className={[
                          'inline-flex items-center gap-1 font-mono-code font-bold',
                          isComplete
                            ? 'text-green-600 dark:text-green-400'
                            : topicMastered > 0
                              ? 'text-[var(--color-primary)]'
                              : 'text-[var(--text-muted)]',
                        ].join(' ')}
                      >
                        {isComplete && <Check className="h-3 w-3" />}
                        {topicMastered}/{topicTotal}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Instant Audio Flagship Vocabulary Preview Strip */}
      <section aria-labelledby="unit-vocab-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Flagship Scene Preview · {scene.topicCode} ({scene.hotspots.length} Items)
            </span>
            <h2 id="unit-vocab-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW ? '本單元王牌全景詞表速覽（點擊即聽發音）' : '本单元王牌全景词表速览（点击即听发音）'}
            </h2>
          </div>
          <Link
            href={`/scenes/${scene.slug}`}
            className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
          >
            {isTW ? '在互動畫布中完整學習 →' : '在互动画布中完整学习 →'}
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {scene.hotspots.map((h) => {
            const mastered = masteredSet.has(h.vocab.id);
            return (
              <div
                key={h.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm transition hover:border-[var(--color-primary)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={[
                        'inline-flex h-6 w-6 shrink-0 items-center justify-center text-[11px] font-bold',
                        h.kind === 'action'
                          ? 'rounded-md bg-[var(--color-accent)] text-[var(--on-accent)]'
                          : 'rounded-full bg-[var(--color-primary)] text-[var(--on-primary)]',
                      ].join(' ')}
                    >
                      {h.badge}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/words/${h.vocab.slug}`}
                        className="block truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)]"
                      >
                        {h.vocab.word}
                      </Link>
                      <span className="block truncate font-mono-code text-[11px] text-[var(--text-muted)]">
                        {h.vocab.ipa}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(h.vocab.word)}
                    aria-label={`Speak ${h.vocab.word}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-[var(--on-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="truncate">{isTW ? h.vocab.zhTW : h.vocab.zhCN}</span>
                  {mastered && (
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-green-600 dark:text-green-400">
                      <Check className="h-3.5 w-3.5" />
                      {isTW ? '已掌握' : '已掌握'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Prev / Next Domain Switcher */}
      <nav
        aria-label="Unit pagination"
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {prevUnit ? (
          <Link
            href={`/units/${prevUnit.id}`}
            className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition hover:border-[var(--color-primary)]"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                Unit {prevUnit.number}
              </div>
              <div className="truncate font-bold text-[var(--text-primary)]">
                {prevUnit.en} · {isTW ? prevUnit.zhTW : prevUnit.zhCN}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextUnit && (
          <Link
            href={`/units/${nextUnit.id}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-right transition hover:border-[var(--color-primary)]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                Unit {nextUnit.number}
              </div>
              <div className="truncate font-bold text-[var(--text-primary)]">
                {nextUnit.en} · {isTW ? nextUnit.zhTW : nextUnit.zhCN}
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
          </Link>
        )}
      </nav>
      {sprintOpen && (
        <UnitSprintModal
          unitTitle={isTW ? unit.zhTW : unit.zhCN}
          pool={sprintPool}
          locale={locale}
          onClose={() => setSprintOpen(false)}
          onMastered={markMastered}
          onMistake={recordMistake}
        />
      )}
    </div>
  );
}
