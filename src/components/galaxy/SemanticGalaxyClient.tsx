'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Sparkles, Volume2, ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { playObjectFoley } from '@/lib/foley-fx';
import { ConnectedSpeechText } from '@/components/scene/ConnectedSpeechText';
import { useAppState } from '@/context/AppStateProvider';

export interface GalaxyStarNode {
  id: string;
  word: string;
  slug: string;
  ipa: string;
  zhCN: string;
  zhTW: string;
  exampleEn: string;
  sceneSlug: string;
  sceneTitleZhCN: string;
  sceneTitleZhTW: string;
  unitNumber: number;
  accentColor: string;
}

export interface GalaxyCluster {
  id: string;
  category: 'verb' | 'root' | 'cefr';
  labelEn: string;
  labelZhCN: string;
  labelZhTW: string;
  descriptionZhCN: string;
  descriptionZhTW: string;
  stars: GalaxyStarNode[];
}

export function SemanticGalaxyClient({
  clusters,
  totalWords,
}: {
  clusters: GalaxyCluster[];
  totalWords: number;
}) {
  const { locale, masteredSet, markMastered } = useAppState();
  const isTW = locale === 'zh-TW';
  const [catFilter, setCatFilter] = useState<'all' | 'verb' | 'root' | 'cefr'>('all');
  const [activeClusterId, setActiveClusterId] = useState<string>(clusters[0]?.id ?? '');
  const [selectedStarId, setSelectedStarId] = useState<string>(clusters[0]?.stars[0]?.id ?? '');

  const visibleClusters = useMemo(
    () => (catFilter === 'all' ? clusters : clusters.filter((c) => c.category === catFilter)),
    [clusters, catFilter]
  );

  const activeCluster =
    visibleClusters.find((c) => c.id === activeClusterId) ?? visibleClusters[0] ?? clusters[0];
  const activeStar =
    activeCluster?.stars.find((s) => s.id === selectedStarId) ?? activeCluster?.stars[0];

  // Deterministic radial orbital positions (rounded to 2 decimals for zero hydration mismatch!)
  const starPositions = useMemo(() => {
    if (!activeCluster) return [];
    const list = activeCluster.stars.slice(0, 18);
    return list.map((star, i) => {
      const ring = i < 6 ? 0 : 1;
      const countInRing = ring === 0 ? Math.min(6, list.length) : Math.max(1, list.length - 6);
      const indexInRing = ring === 0 ? i : i - 6;
      const angle = (indexInRing / countInRing) * Math.PI * 2 - Math.PI / 2 + (ring === 1 ? 0.28 : 0);
      const rx = ring === 0 ? 155 : 275;
      const ry = ring === 0 ? 115 : 200;
      const cx = Number((400 + Math.cos(angle) * rx).toFixed(2));
      const cy = Number((250 + Math.sin(angle) * ry).toFixed(2));
      return { star, cx, cy, ring };
    });
  }, [activeCluster]);

  const handleSelectStar = (star: GalaxyStarNode) => {
    setSelectedStarId(star.id);
    playObjectFoley(star.word, star.sceneSlug);
    speakText(star.word, { accent: 'en-US', rate: 0.96 });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 font-mono-code text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            SEMANTIC CONSTELLATION UNIVERSE · {totalWords.toLocaleString('en-US')} WORDS
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {isTW ? '詞境語義星圖 · 跨 12 領域網狀記憶宇宙' : '词境语义星图 · 跨 12 领域网状记忆宇宙'}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            {isTW
              ? '打破孤立死記！按萬能高頻動詞、共同詞根與 CEFR 階梯透視單字之間的隱形神經連接，點擊任意星點即刻擬音發聲並空降它的 3D 粘土實景主場。'
              : '打破孤立死记！按万能高频动词、共同词根与 CEFR 阶梯透视单词之间的隐形神经连接，点击任意星点即刻拟音发声并空降它的 3D 粘土实景主场。'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5">
          {[
            { id: 'all' as const, zhCN: '全部星团', zhTW: '全部星團' },
            { id: 'verb' as const, zhCN: '万能动词', zhTW: '萬能動詞' },
            { id: 'root' as const, zhCN: '词根词缀', zhTW: '詞根詞綴' },
            { id: 'cefr' as const, zhCN: 'CEFR 阶梯', zhTW: 'CEFR 階梯' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCatFilter(tab.id);
                const first = tab.id === 'all' ? clusters[0] : clusters.find((c) => c.category === tab.id);
                if (first) {
                  setActiveClusterId(first.id);
                  if (first.stars[0]) setSelectedStarId(first.stars[0].id);
                }
              }}
              className={[
                'rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer',
                catFilter === tab.id
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              {isTW ? tab.zhTW : tab.zhCN}
            </button>
          ))}
        </div>
      </header>

      {/* Cluster Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {visibleClusters.map((c) => {
          const isActive = activeCluster?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveClusterId(c.id);
                if (c.stars[0]) setSelectedStarId(c.stars[0].id);
              }}
              className={[
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer',
                isActive
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-indigo-400',
              ].join(' ')}
            >
              <span>{c.labelEn}</span>
              <span className={isActive ? 'text-indigo-100' : 'text-[var(--text-muted)]'}>
                {isTW ? c.labelZhTW : c.labelZhCN} ({c.stars.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Constellation Canvas + Detail Card */}
      {activeCluster && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive SVG Star Map */}
          <div
            data-testid="semantic-galaxy-canvas"
            className="relative overflow-hidden rounded-3xl border border-indigo-900/60 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F2937] p-4 shadow-xl lg:col-span-8"
          >
            <div className="flex items-center justify-between text-xs text-indigo-200/90">
              <span>{isTW ? activeCluster.descriptionZhTW : activeCluster.descriptionZhCN}</span>
              <span className="font-mono-code text-[11px] text-amber-300">
                {starPositions.length} ★
              </span>
            </div>

            <svg
              viewBox="0 0 800 500"
              className="mt-2 h-auto w-full select-none"
              role="img"
              aria-label={`${activeCluster.labelEn} semantic constellation`}
            >
              {/* Subtle orbital rings */}
              <ellipse cx="400" cy="250" rx="155" ry="115" fill="none" stroke="rgba(165,180,252,0.18)" strokeDasharray="4 6" />
              <ellipse cx="400" cy="250" rx="275" ry="200" fill="none" stroke="rgba(165,180,252,0.12)" strokeDasharray="4 8" />

              {/* Spokes from central sun to orbiting stars */}
              {starPositions.map(({ star, cx, cy }) => {
                const isSel = activeStar?.id === star.id;
                return (
                  <line
                    key={`line-${star.id}`}
                    x1="400"
                    y1="250"
                    x2={cx}
                    y2={cy}
                    stroke={isSel ? '#FBBF24' : 'rgba(199,210,254,0.22)'}
                    strokeWidth={isSel ? 2.5 : 1.1}
                  />
                );
              })}

              {/* Central Cluster Sun */}
              <g>
                <circle cx="400" cy="250" r="46" fill="#F59E0B" fillOpacity="0.2" />
                <circle cx="400" cy="250" r="34" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="3" />
                <text
                  x="400"
                  y="247"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {activeCluster.labelEn}
                </text>
                <text
                  x="400"
                  y="264"
                  textAnchor="middle"
                  fill="#451A03"
                  fontSize="10"
                  fontWeight="700"
                >
                  {isTW ? activeCluster.labelZhTW.slice(0, 6) : activeCluster.labelZhCN.slice(0, 6)}
                </text>
              </g>

              {/* Orbiting Word Stars */}
              {starPositions.map(({ star, cx, cy }) => {
                const isSel = activeStar?.id === star.id;
                const isMastered = masteredSet.has(star.id);
                return (
                  <g
                    key={star.id}
                    onClick={() => handleSelectStar(star)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${star.word} ${isTW ? star.zhTW : star.zhCN}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectStar(star);
                      }
                    }}
                  >
                    {isSel && <circle cx={cx} cy={cy} r="22" fill="#FBBF24" fillOpacity="0.28" />}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSel ? 12 : 9}
                      fill={isMastered ? '#10B981' : star.accentColor}
                      stroke={isSel ? '#FEF08A' : '#FFFFFF'}
                      strokeWidth={isSel ? 3 : 1.8}
                    />
                    <text
                      x={cx}
                      y={cy + (cy > 250 ? 24 : -15)}
                      textAnchor="middle"
                      fill={isSel ? '#FEF08A' : '#E2E8F0'}
                      fontSize={isSel ? '13' : '11.5'}
                      fontWeight={isSel ? '800' : '600'}
                    >
                      {star.word}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Star Detail Panel */}
          {activeStar && (
            <aside className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-white"
                    style={{ backgroundColor: activeStar.accentColor }}
                  >
                    Unit {activeStar.unitNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectStar(activeStar)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[var(--color-primary-soft)] px-3 py-1.5 text-xs font-bold text-[var(--color-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {isTW ? '擬音發聲' : '拟音发声'}
                  </button>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
                  {activeStar.word}
                </h2>
                <p className="mt-0.5 font-mono-code text-xs text-[var(--text-muted)]">{activeStar.ipa}</p>
                <p className="mt-2 text-lg font-bold text-[var(--color-primary)]">
                  {isTW ? activeStar.zhTW : activeStar.zhCN}
                </p>

                <div className="mt-4 rounded-2xl bg-[var(--bg-muted)] p-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {isTW ? '實境例句 · 連讀 X 光' : '实景例句 · 连读 X 光'}
                  </span>
                  <div className="mt-1">
                    <ConnectedSpeechText sentence={activeStar.exampleEn} locale={locale} compact />
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => markMastered(activeStar.id, activeStar.sceneSlug)}
                  className={[
                    'flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition cursor-pointer',
                    masteredSet.has(activeStar.id)
                      ? 'bg-emerald-600 text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-emerald-600',
                  ].join(' ')}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {masteredSet.has(activeStar.id)
                    ? isTW ? '已點亮此星（已掌握）' : '已点亮此星（已掌握）'
                    : isTW ? '標記已掌握並點亮星點' : '标记已掌握并点亮星点'}
                </button>

                <Link
                  href={`/scenes/${activeStar.sceneSlug}`}
                  className="btn-tactile flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--color-primary)] text-xs font-bold text-white"
                >
                  <Compass className="h-4 w-4" />
                  {isTW
                    ? `飛躍至《${activeStar.sceneTitleZhTW}》3D 實景`
                    : `飞跃至《${activeStar.sceneTitleZhCN}》3D 实景`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
