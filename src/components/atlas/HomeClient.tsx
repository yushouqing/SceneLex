'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, Sparkles, Volume2, BookMarked, Layers, Compass } from 'lucide-react';
import { SCENES, getAllVocab } from '@/data/scenes';
import { TOTAL_TOPICS, UNITS } from '@/data/units';
import { GlobalSearchBar } from '@/components/atlas/GlobalSearchBar';
import { MasteryAtlasGrid } from '@/components/atlas/MasteryAtlasGrid';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { useAppState } from '@/context/AppStateProvider';

export function HomeClient() {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const liveVocabCount = getAllVocab().length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              {isTW
                ? `12 大領域 × ${TOTAL_TOPICS} 主題全數上線 · 100% 免費公益 · 免登入 · 零廣告`
                : `12 大领域 × ${TOTAL_TOPICS} 主题全数上线 · 100% 免费公益 · 免登录 · 零广告`}
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {isTW ? '把整座英語世界，' : '把整座英语世界，'}
              <span className="text-[var(--color-primary)]">
                {isTW ? '畫成可點擊的活體場景' : '画成可点击的活体场景'}
              </span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              {isTW ? '告別枯燥字母表與死記硬背。完整覆蓋 ' : '告别枯燥字母表与死记硬背。完整覆盖 '}
              <strong className="text-[var(--text-primary)]">
                {UNITS.length} {isTW ? '大人生領域' : '大人生领域'} × {TOTAL_TOPICS}{' '}
                {isTW ? '個實景主題' : '个实景主题'}
              </strong>
              {isTW
                ? '——每個領域均配原創互動矢量畫布，用「圓圈名詞 ①②③ + 方框動詞 A B C」實現'
                : '——每个领域均配原创交互矢量画布，用「圆圈名词 ①②③ + 方框动词 A B C」实现'}
              <strong className="text-[var(--text-primary)]">
                {isTW ? '看圖點讀 → 全圖漫遊 → 盲測找物 → 拼句與故事實戰' : '看图点读 → 全图漫游 → 盲测找物 → 拼句与故事实战'}
              </strong>
              {isTW ? '閉環速記。' : '闭环速记。'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#atlas"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-6 text-sm font-bold text-[var(--on-primary)] shadow-sm transition hover:bg-[var(--color-primary-hover)]"
              >
                <Compass className="h-4 w-4" />
                {isTW ? '開始探索 12 大人生領域' : '开始探索 12 大人生领域'}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/daily"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[var(--color-accent)] px-5 text-sm font-bold text-[var(--on-accent)] shadow-sm transition hover:bg-[var(--color-accent-hover)]"
              >
                <CalendarCheck className="h-4 w-4" />
                {isTW ? '玩今日 60 秒盲測挑戰' : '玩今日 60 秒盲测挑战'}
              </Link>
            </div>

            {/* Key Value Pillars */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs">
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-primary)]">
                  {SCENES.length} / {TOTAL_TOPICS}
                </div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '12 領域全主題互動上線' : '12 领域全主题互动上线'}
                </div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-accent)]">
                  {liveVocabCount.toLocaleString()}
                </div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '雙軌互動實景詞條' : '双轨互动实景词条'}
                </div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--text-primary)]">¥0</div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '永久免費 · Anki 匯出' : '永久免费 · Anki 导出'}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Hero Preview Card */}
          <div className="lg:col-span-6">
            <Link
              href="/scenes/kitchen-vocabulary"
              className="group block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] shadow-md transition hover:border-[var(--color-primary)] hover:shadow-lg"
            >
              <div className="relative aspect-[1200/760] w-full">
                <svg viewBox="0 0 1200 760" className="h-full w-full" aria-label="Interactive Kitchen Preview">
                  <SceneArtwork sceneId="unit-03-kitchen" />
                </svg>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-[var(--bg-card)]/95 px-4 py-2.5 text-xs shadow-lg backdrop-blur">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {isTW ? '🍳 示範場景 3.6 A Kitchen · 支援全圖跟讀漫遊與盲測' : '🍳 示范场景 3.6 A Kitchen · 支持全图跟读漫游与盲测'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[var(--color-primary)] transition group-hover:translate-x-0.5">
                    {isTW ? '立即點讀' : '立即点读'} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Instant Bilingual Search */}
      <section className="mt-8" aria-label="Bilingual search">
        <GlobalSearchBar />
      </section>

      {/* Full 12-Unit × 168-Topic Visual Mastery Atlas (All 12 Live!) */}
      <MasteryAtlasGrid />

      {/* Feature Highlights Strip */}
      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <Volume2 className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '全圖跟讀漫遊 + 美/英雙音 0.75x' : '全图跟读漫游 + 美/英双音 0.75x'}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '一鍵開啟全圖自動漫遊跟讀，逐詞高亮發音；每個詞與例句均配 IPA 音標與慢速模式，按 Space 隨時複讀。'
              : '一键开启全图自动漫游跟读，逐词高亮发音；每个词与例句均配 IPA 音标与慢速模式，按 Space 随时复读。'}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <BookMarked className="h-6 w-6 text-[var(--color-accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '新一代 FSRS 間隔重複記憶' : '新一代 FSRS 间隔重复记忆'}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '盲測答錯的詞自動進入本機複習佇列，支援一鍵匯出 Anki CSV 詞卡與 JSON 備份，不綁定任何帳號。'
              : '盲测答错的词自动进入本地复习队列，支持一键导出 Anki CSV 词卡与 JSON 备份，不绑定任何账号。'}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <Layers className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? 'Core 3000 & AWL 學術雙標' : 'Core 3000 & AWL 学术双标'}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '橫跨 12 大領域從日常、社區、出行一路延伸至求職、IT 職場與英文學術寫作，搭配互動動詞變形實驗室。'
              : '横跨 12 大领域从日常、社区、出行一路延伸至求职、IT 职场与英文学术写作，搭配互动动词变形实验室。'}
          </p>
        </div>
      </section>
    </div>
  );
}
