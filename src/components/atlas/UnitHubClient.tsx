'use client';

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
} from 'lucide-react';
import { UNITS } from '@/data/units';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import type { SceneData, UnitMeta } from '@/types/scenelex';

interface UnitHubClientProps {
  unit: UnitMeta;
  scene: SceneData;
}

export function UnitHubClient({ unit, scene }: UnitHubClientProps) {
  const { locale, masteredSet } = useAppState();
  const isTW = locale === 'zh-TW';

  const masteredCount = scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length;
  const totalWords = scene.hotspots.length;
  const pct = totalWords > 0 ? Math.round((masteredCount / totalWords) * 100) : 0;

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
            <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 font-mono-code text-xs font-semibold text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5" />
              {unit.topics.length} {isTW ? '結構化主題' : '结构化主题'}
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

          {/* Progress Bar */}
          <div className="mt-5 rounded-2xl bg-[var(--bg-muted)] p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-primary)]">
                {isTW ? '本領域互動掌握度' : '本领域互动掌握度'}
              </span>
              <span className="font-mono-code text-[var(--color-primary)]">
                {masteredCount} / {totalWords} ({pct}%)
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
              href={`/scenes/${scene.slug}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-6 text-sm font-bold text-[var(--on-primary)] shadow-md transition hover:opacity-95"
            >
              <Compass className="h-4 w-4" />
              {isTW ? '進入 4 模式全景互動場景' : '进入 4 模式全景互动场景'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive SVG Scene Preview Card */}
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

      {/* Instant Audio Vocabulary Preview Strip */}
      <section aria-labelledby="unit-vocab-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Dual-Track Vocabulary Preview · {totalWords} Items
            </span>
            <h2 id="unit-vocab-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW ? '本領域核心雙軌詞表（點擊即聽發音）' : '本领域核心双轨词表（点击即听发音）'}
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

      {/* Complete Structured Unit Topic Roadmap */}
      <section aria-labelledby="unit-topics-heading" className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Structured Curriculum Directory
            </span>
            <h2 id="unit-topics-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW ? `本單元全部 ${unit.topics.length} 個學習主題` : `本单元全部 ${unit.topics.length} 个学习主题`}
            </h2>
          </div>
          <span className="rounded-full bg-[var(--bg-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
            {isTW ? '含壓軸情境故事與微語法' : '含压轴情境故事与微语法'}
          </span>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {unit.topics.map((topic) => (
            <li key={topic.code}>
              {topic.liveSceneSlug ? (
                <Link
                  href={`/scenes/${topic.liveSceneSlug}`}
                  className="flex h-full items-center justify-between gap-2 rounded-2xl border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] p-3.5 transition hover:shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold text-[var(--color-primary)]">
                      <span>{topic.code}</span>
                      <span>·</span>
                      <span>{isTW ? '王牌全景互動場景' : '王牌全景互动场景'}</span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-[var(--text-primary)]">
                      {topic.en}
                    </div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {isTW ? topic.zhTW : topic.zhCN}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                </Link>
              ) : (
                <div className="flex h-full items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3.5">
                  <div className="min-w-0">
                    <div className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                      {topic.code}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      {topic.en}
                    </div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {isTW ? topic.zhTW : topic.zhCN}
                    </div>
                  </div>
                  {topic.isStory && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--bg-card)] px-2 py-1 text-[10px] font-semibold text-[var(--color-accent)]">
                      <BookOpen className="h-3 w-3" />
                      Story
                    </span>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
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
    </div>
  );
}
