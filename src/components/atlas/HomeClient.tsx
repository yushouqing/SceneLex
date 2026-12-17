'use client';

import { useMemo, useState } from 'react';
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
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { kitchenScene as rawKitchenScene } from '@/data/scenes/kitchen';
import { CLAY_HOTSPOT_OVERRIDES } from '@/components/illustrations/ClayArtworkMap';
import { TOTAL_TOPICS, UNITS } from '@/data/units';
import { CHINGLISH_VS_NATIVE } from '@/data/chinglish';
import { GlobalSearchBar } from '@/components/atlas/GlobalSearchBar';
import { ClayTownWorldMap, type TownDistrictSummary } from '@/components/atlas/ClayTownWorldMap';
import { MasteryAtlasGrid, type AtlasSummaryData } from '@/components/atlas/MasteryAtlasGrid';
import { LivingSceneCanvas } from '@/components/scene/LivingSceneCanvas';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import { playCorrectChime, playTapTone, playWrongBuzz } from '@/lib/sound-fx';
import type { Hotspot, SceneData, StudyTrack } from '@/types/scenelex';

const CALIBRATED_KITCHEN_SCENE: SceneData = {
  ...rawKitchenScene,
  hotspots: rawKitchenScene.hotspots.map((h) => {
    const ov = CLAY_HOTSPOT_OVERRIDES['unit-03-kitchen']?.[h.id];
    return ov ? { ...h, ...ov } : h;
  }),
};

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
    hintCN: '完整覆盖 12 大人生领域 × 168 主题，支持 3D 粘土微缩场景、真人播客级发音、3 分钟心流速通与 A4 打印。',
    hintTW: '完整覆蓋 12 大人生領域 × 168 主題，支援 3D 黏土微縮場景、真人播客級發音、3 分鐘心流速通與 A4 列印。',
    links: [
      { slug: 'kitchen-vocabulary', title: '3.6 3D 粘土厨房' },
      { slug: 'daily-routines-feelings', title: '2.6 3D 家庭晨间' },
      { slug: 'airport-travel-hub', title: '8.9 3D 国际机场' },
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
      { slug: 'airport-travel-hub', title: '8.9 3D 国际机场' },
      { slug: 'health-insurance-clinic', title: '6.12 医疗保险' },
      { slug: 'job-interview-soft-skills', title: '9.9 英文面试' },
    ],
  },
};

const HERO_DEMO_IDS = new Set([
  'kitchen-refrigerator',
  'kitchen-toaster',
  'kitchen-blender',
  'kitchen-microwave',
  'kitchen-sink',
  'kitchen-stove',
  'kitchen-coffee-maker',
  'kitchen-frying-pan',
]);

export function HomeClient({ atlasSummary }: { atlasSummary?: AtlasSummaryData } = {}) {
  const { locale, studyTrack, setStudyTrack, masteredSet } = useAppState();
  const isTW = locale === 'zh-TW';
  const liveVocabCount = atlasSummary?.totalVocab ?? 2066;
  const totalScenesCount = atlasSummary?.totalScenes ?? TOTAL_TOPICS;
  const activeTrack = TRACK_META[studyTrack];

  const kitchenScene = CALIBRATED_KITCHEN_SCENE;

  const heroHotspots = useMemo(
    () => kitchenScene.hotspots.filter((h) => HERO_DEMO_IDS.has(h.id)),
    [kitchenScene]
  );

  // 3-Second Zero-Click-Away Interactive Hero State
  const [heroSelectedId, setHeroSelectedId] = useState<string>(
    heroHotspots[2]?.id ?? kitchenScene.hotspots[0]?.id ?? ''
  );
  const [heroQuizMode, setHeroQuizMode] = useState<boolean>(false);
  const [heroQuizIndex, setHeroQuizIndex] = useState<number>(0);
  const [heroFeedbackMap, setHeroFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [heroQuizStatus, setHeroQuizStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const activeHeroHotspot =
    kitchenScene.hotspots.find((h) => h.id === heroSelectedId) ??
    heroHotspots[0] ??
    kitchenScene.hotspots[0];

  const quizTarget = heroHotspots[heroQuizIndex % Math.max(1, heroHotspots.length)] ?? activeHeroHotspot;

  const startHeroMiniQuiz = () => {
    const nextIdx = (heroQuizIndex + 1) % Math.max(1, heroHotspots.length);
    setHeroQuizIndex(nextIdx);
    setHeroQuizMode(true);
    setHeroFeedbackMap({});
    setHeroQuizStatus(null);
    const target = heroHotspots[nextIdx];
    if (target) {
      speakText(target.vocab.word, { rate: 0.94 });
    }
  };

  const handleHeroHotspotClick = (hotspot: Hotspot) => {
    if (heroQuizMode && quizTarget) {
      if (hotspot.id === quizTarget.id) {
        setHeroFeedbackMap({ [hotspot.id]: 'correct' });
        setHeroQuizStatus({
          ok: true,
          text: isTW
            ? `太棒了！正是 ${hotspot.vocab.word}（${hotspot.vocab.zhTW}）`
            : `太棒了！正是 ${hotspot.vocab.word}（${hotspot.vocab.zhCN}）`,
        });
        playCorrectChime(2);
        speakText(hotspot.vocab.word);
      } else {
        setHeroFeedbackMap({ [hotspot.id]: 'wrong' });
        setHeroQuizStatus({
          ok: false,
          text: isTW
            ? `那是 ${hotspot.vocab.word}，再點喇叭聽一次！`
            : `那是 ${hotspot.vocab.word}，再点喇叭听一次！`,
        });
        playWrongBuzz();
      }
      return;
    }

    playTapTone();
    setHeroSelectedId(hotspot.id);
    speakText(hotspot.vocab.word);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Warm-Paper Hero with Live 3-Second Interactive 3D Clay Diorama */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              {isTW
                ? `12 領域 × ${TOTAL_TOPICS} 主題 · 真人播客語音 · 100% 免費零廣告`
                : `12 领域 × ${TOTAL_TOPICS} 主题 · 真人播客语音 · 100% 免费零广告`}
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {isTW ? '把整座英語世界，' : '把整座英语世界，'}
              <span className="text-[var(--color-primary)]">
                {isTW ? '做成能摸會說的微縮實景' : '做成能摸会说的微缩实景'}
              </span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {isTW ? '直接點擊右側 3D 黏土廚房裡的任何電器，立刻聽見' : '直接点击右侧 3D 粘土厨房里的任何电器，立刻听见'}
              <strong className="text-[var(--text-primary)]">
                {isTW ? '播客級真人發音' : '播客级真人发音'}
              </strong>
              {isTW
                ? '。覆蓋 '
                : '。覆盖 '}
              <strong className="text-[var(--text-primary)]">
                {UNITS.length} {isTW ? '大人生領域' : '大人生领域'} × {TOTAL_TOPICS}{' '}
                {isTW ? '實景主題' : '实景主题'}
              </strong>
              {isTW
                ? '，每組 4 詞心流速通，3 分鐘記牢一整個真實場景。'
                : '，每组 4 词心流速通，3 分钟记牢一整个真实场景。'}
            </p>

            {/* Primary Tactile CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/scenes/kitchen-vocabulary"
                className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white shadow-sm hover:brightness-105"
              >
                <Compass className="h-4 w-4" />
                {isTW ? '進入 3D 實景工作台' : '进入 3D 实景工作台'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/daily"
                className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-2xl border-b-[#9A3412] bg-[var(--color-accent)] px-5 text-sm font-bold text-white shadow-sm hover:brightness-105"
              >
                <CalendarCheck className="h-4 w-4" />
                {isTW ? '今日 60 秒盲測' : '今日 60 秒盲测'}
              </Link>
            </div>

            {/* Direct Showcase Links to Pixar 3D Clay Diorama Flagships (All 12 Units Live!) */}
            <div className="mt-5 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-bold text-[var(--text-muted)]">
                {isTW ? '12 領域 3D 黏土王牌全上線：' : '12 领域 3D 粘土王牌全上线：'}
              </span>
              {[
                { slug: 'classroom-everyday', label: isTW ? '🏫 1.4 教室' : '🏫 1.4 教室' },
                { slug: 'kitchen-vocabulary', label: isTW ? '🍳 3.6 廚房' : '🍳 3.6 厨房' },
                { slug: 'coffee-shop-menu', label: isTW ? '☕ 4.12 咖啡館' : '☕ 4.12 咖啡馆' },
                { slug: 'health-insurance-clinic', label: isTW ? '🏥 6.12 醫保診所' : '🏥 6.12 医保诊所' },
                { slug: 'job-interview-soft-skills', label: isTW ? '💼 9.9 面試' : '💼 9.9 面试' },
                { slug: 'recreation-sports-hobbies', label: isTW ? '⛺ 12.15 戶外' : '⛺ 12.15 户外' },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/scenes/${item.slug}`}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1 font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Key Value Pillars */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs">
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-primary)]">
                  {totalScenesCount} / {TOTAL_TOPICS}
                </div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '全主題互動上線' : '全主题互动上线'}
                </div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-accent)]">
                  {liveVocabCount.toLocaleString('en-US')}
                </div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '雙軌實景詞條' : '双轨实景词条'}
                </div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--text-primary)]">¥0</div>
                <div className="text-[var(--text-muted)]">
                  {isTW ? '永久免費 · 免登入' : '永久免费 · 免登录'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: LIVE Interactive 3D Clay Kitchen (Zero-Click-Away Experience!) */}
          <div className="lg:col-span-7" data-testid="hero-live-canvas">
            <div className="relative">
              <LivingSceneCanvas
                scene={kitchenScene}
                selectedId={heroQuizMode ? null : activeHeroHotspot?.id ?? null}
                masteredIds={masteredSet}
                blindMode={heroQuizMode}
                visibleHotspotIds={HERO_DEMO_IDS}
                showChinese={!heroQuizMode}
                locale={locale}
                feedbackMap={heroQuizMode ? heroFeedbackMap : undefined}
                onSelectHotspot={handleHeroHotspotClick}
                compact
              />
            </div>

            {/* Instant Interactive Micro-Bar below Live Hero Canvas */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 shadow-sm">
              {heroQuizMode && quizTarget ? (
                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakText(quizTarget.vocab.word, { rate: 0.92 })}
                      aria-label="Replay hero quiz audio"
                      className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-xl border-b-[#9A3412] bg-[var(--color-accent)] text-white cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <div className="text-xs">
                      <div className="font-bold text-[var(--text-primary)]">
                        {heroQuizStatus
                          ? heroQuizStatus.text
                          : isTW
                            ? '聽音試玩：點擊上方圖片中對應的廚房物件！'
                            : '听音试玩：点击上方图片中对应的厨房物件！'}
                      </div>
                      <div className="text-[var(--text-muted)]">
                        {isTW ? '跳過中文翻譯，大腦直接建立「聲音 → 實景」迴路' : '跳过中文翻译，大脑直接建立「声音 → 实景」回路'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={startHeroMiniQuiz}
                      className="inline-flex items-center gap-1 rounded-xl bg-[var(--color-primary-soft)] px-3 py-1.5 text-xs font-bold text-[var(--color-primary)] hover:brightness-95 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {isTW ? '換一題' : '换一题'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHeroQuizMode(false);
                        setHeroFeedbackMap({});
                        setHeroQuizStatus(null);
                      }}
                      className="rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {isTW ? '回點讀' : '回点读'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {activeHeroHotspot && (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => speakText(activeHeroHotspot.vocab.word)}
                        aria-label={`Speak ${activeHeroHotspot.vocab.word}`}
                        className="btn-tactile inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-b-[#0A4F4A] bg-[var(--color-primary)] text-white cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                            {activeHeroHotspot.vocab.word}
                          </span>
                          <span className="font-mono-code text-xs text-[var(--text-muted)]">
                            {activeHeroHotspot.vocab.ipa}
                          </span>
                          <span className="text-sm font-semibold text-[var(--color-primary)]">
                            {isTW ? activeHeroHotspot.vocab.zhTW : activeHeroHotspot.vocab.zhCN}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {isTW ? '點圖上任意編號即可直接真人發音 · 共 20 個廚房詞條' : '点图上任意编号即可直接真人发音 · 共 20 个厨房词条'}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={startHeroMiniQuiz}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--color-accent-soft)] px-3 text-xs font-bold text-[var(--color-accent)] transition hover:brightness-95 cursor-pointer"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      {isTW ? '試玩 1 題聽音點圖' : '试玩 1 题听音点图'}
                    </button>
                    <Link
                      href="/scenes/kitchen-vocabulary"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      {isTW ? '全屏進入' : '完整学习'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Instant Bilingual Search */}
      <section className="mt-8" aria-label="Bilingual search">
        <GlobalSearchBar />
      </section>

      {/* Living 3D Clay Archipelago World Map (FSRS Memory Fog + Sunlight Districts) */}
      {atlasSummary && (
        <ClayTownWorldMap
          districts={UNITS.map<TownDistrictSummary>((u) => {
            const uSum = atlasSummary.units[u.id];
            return {
              unitId: u.id,
              sceneId: uSum?.flagshipId ?? '',
              flagshipSlug: uSum?.flagshipSlug ?? 'kitchen-vocabulary',
              vocabIds: uSum?.vocabIds ?? [],
            };
          })}
        />
      )}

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

      {/* Viral High-Impact Section: Chinglish vs. Native Speaker Expression Wall */}
      <section
        aria-label="Chinglish versus Native English"
        data-testid="chinglish-vs-native-wall"
        className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-bold text-[var(--color-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              {isTW ? '華人最常踩坑的 8 組表達 · 點喇叭聽母語示範' : '华人最常踩坑的 8 组表达 · 点喇叭听母语示范'}
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {isTW ? '一秒告別中式英語，直接說母語地道句' : '一秒告别中式英语，直接说母语地道句'}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '每組詞卡均配播客級真人發音，點擊右上角可一鍵進入對應實景主題繼續深學。'
              : '每组词卡均配播客级真人发音，点击右下角可一键进入对应实景主题继续深学。'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CHINGLISH_VS_NATIVE.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition hover:border-[var(--color-primary)] hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--text-muted)]">
                    {isTW ? card.zhTW : card.zhCN}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playTapTone();
                      speakText(card.native);
                    }}
                    aria-label={`Speak ${card.native}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] transition hover:scale-105 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Wrong Chinglish */}
                <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-red-600/90 dark:text-red-400">
                  <XCircle className="h-3.5 w-3.5 shrink-0" />
                  <span className="line-through">{card.wrong}</span>
                </div>

                {/* Correct Native */}
                <div className="mt-1.5 flex items-start gap-1.5 text-sm font-extrabold text-[var(--color-primary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{card.native}</span>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {isTW ? card.whyTW : card.whyCN}
                </p>
              </div>

              <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                <Link
                  href={`/scenes/${card.sceneSlug}`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)]"
                >
                  {isTW ? `進入 ${card.topicCode} 實景學完整組` : `进入 ${card.topicCode} 实景学完整组`}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full 12-Unit × 168-Topic Visual Mastery Atlas (All 12 Live!) */}
      <MasteryAtlasGrid summary={atlasSummary} />

      {/* Feature Highlights Strip */}
      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
          <Volume2 className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '播客級真人發音 + 0.75x 慢速跟讀' : '播客级真人发音 + 0.75x 慢速跟读'}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '預錄高保真神經網路真人語音，搭配全圖漫遊跟讀與自然拼讀重音拆解，徹底告別冰冷機械音。'
              : '预录高保真神经网络真人语音，搭配全图漫游跟读与自然拼读重音拆解，彻底告别冰冷机械音。'}
          </p>
        </div>
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
          <BookMarked className="h-6 w-6 text-[var(--color-accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '4 詞分批心流速通 + FSRS 遺忘曲線' : '4 词分批心流速通 + FSRS 遗忘曲线'}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '依工作記憶上限拆成 4 詞一組，看圖聽音立刻盲測閉環；答錯自動進錯題本，支援 Anki CSV 與戰績海報匯出。'
              : '按工作记忆上限拆成 4 词一组，看图听音立刻盲测闭环；答错自动进错题本，支持 Anki CSV 与战绩海报导出。'}
          </p>
        </div>
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
          <Layers className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
            {isTW ? 'A4 教輔列印 + 課堂大螢幕白板' : 'A4 教辅打印 + 课堂大屏白板'}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '一鍵印出「帶詞對照版」或「挖空默寫卷」，老師更可切換課堂全螢幕白板，零成本直接投屏上課。'
              : '一键印出「带词对照版」或「挖空默写卷」，老师更可切换课堂全屏白板，零成本直接投屏上课。'}
          </p>
        </div>
      </section>
    </div>
  );
}
