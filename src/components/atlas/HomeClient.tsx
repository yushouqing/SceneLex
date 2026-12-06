'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  Sparkles,
  Volume2,
  BookMarked,
  Layers,
  Compass,
  GraduationCap,
  Plane,
  Backpack,
} from 'lucide-react';
import { SCENES, getAllVocab } from '@/data/scenes';
import { TOTAL_TOPICS, UNITS } from '@/data/units';
import { GlobalSearchBar } from '@/components/atlas/GlobalSearchBar';
import { MasteryAtlasGrid } from '@/components/atlas/MasteryAtlasGrid';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { useAppState } from '@/context/AppStateProvider';
import type { StudyTrack } from '@/types/scenelex';

const TRACK_META: Record<
  StudyTrack,
  {
    labelCN: string;
    labelTW: string;
    hintCN: string;
    hintTW: string;
    links: Array<{ slug: string; title: string }>;
  }
> = {
  all: {
    labelCN: '全部全景学习',
    labelTW: '全部全景學習',
    hintCN: '完整覆盖 12 大人生领域 × 168 主题，支持 2.5D 视差、3D 立体实景、听写与 A4 打印。',
    hintTW: '完整覆蓋 12 大人生領域 × 168 主題，支援 2.5D 視差、3D 立體實景、聽寫與 A4 列印。',
    links: [
      { slug: 'kitchen-vocabulary', title: '3.6 厨房全景' },
      { slug: 'the-universe-astronomy', title: '11.10 浩瀚宇宙' },
      { slug: 'coffee-shop-menu', title: '4.12 咖啡点单' },
    ],
  },
  k12: {
    labelCN: 'K12 启蒙与新课标',
    labelTW: 'K12 啟蒙與課綱',
    hintCN: '精选 A1–A2 日常高频、校园、动植物与自然拼读音节主题，支持一键打印空白默写卷。',
    hintTW: '精選 A1–A2 日常高頻、校園、動植物與自然拼讀音節主題，支援一鍵列印空白默寫卷。',
    links: [
      { slug: 'meeting-and-greeting', title: '1.1 见面问候' },
      { slug: 'fruit-market', title: '4.2 水果市场' },
      { slug: 'marine-amphibians-reptiles', title: '11.13 海洋生物' },
    ],
  },
  exam: {
    labelCN: '中高考 / 四六级 Core 3000',
    labelTW: '升學考試 Core 3000',
    hintCN: '紧扣牛津 Core 3000 核心词、微语法易错介词、听写拼词本与错题专项强化。',
    hintTW: '緊扣牛津 Core 3000 核心詞、微語法易錯介系詞、聽寫拼詞本與錯題專項強化。',
    links: [
      { slug: 'classroom-everyday', title: '1.4 校园生存' },
      { slug: 'energy-and-environment', title: '11.17 能源环保' },
      { slug: 'academic-writing-research', title: '11.2 学术写作' },
    ],
  },
  abroad: {
    labelCN: '出国留学 / 职场生存 AWL',
    labelTW: '海外留學 / 職場實戰 AWL',
    hintCN: '直击租房、医保看病、机场通关、外企面试、IT 办公与 AWL 学术研究高频场景。',
    hintTW: '直擊租屋、醫保看病、機場通關、外商面試、IT 辦公與 AWL 學術研究高頻場景。',
    links: [
      { slug: 'health-insurance-clinic', title: '6.12 医疗保险' },
      { slug: 'airport-travel-hub', title: '8.9 国际机场' },
      { slug: 'job-interview-soft-skills', title: '9.9 英文面试' },
    ],
  },
};

export function HomeClient() {
  const { locale, studyTrack, setStudyTrack } = useAppState();
  const isTW = locale === 'zh-TW';
  const liveVocabCount = getAllVocab().length;
  const activeTrack = TRACK_META[studyTrack];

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

      {/* Student Study-Aid Track Switcher (K12 / Exam / Study Abroad) */}
      <section
        aria-label="Study tracks"
        className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', Compass],
                ['k12', Backpack],
                ['exam', GraduationCap],
                ['abroad', Plane],
              ] as Array<[StudyTrack, typeof Compass]>
            ).map(([trackId, Icon]) => {
              const selected = studyTrack === trackId;
              const info = TRACK_META[trackId];
              return (
                <button
                  key={trackId}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStudyTrack(trackId)}
                  className={[
                    'inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition cursor-pointer',
                    selected
                      ? 'bg-[var(--color-primary)] text-[var(--on-primary)] shadow-sm'
                      : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {isTW ? info.labelTW : info.labelCN}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {activeTrack.links.map((item) => (
              <Link
                key={item.slug}
                href={`/scenes/${item.slug}`}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-[var(--color-primary-soft)] px-2.5 text-[11px] font-bold text-[var(--color-primary)] hover:underline"
              >
                {item.title}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-2.5 text-xs text-[var(--text-muted)]">
          {isTW ? activeTrack.hintTW : activeTrack.hintCN}
        </p>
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
