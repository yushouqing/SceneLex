'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, CloudFog, Sun, Download, ArrowRight } from 'lucide-react';
import { UNITS } from '@/data/units';
import { CLAY_ARTWORK_BY_SCENE_ID } from '@/components/illustrations/ClayArtworkMap';
import { withBasePath } from '@/lib/base-path';
import { useAppState } from '@/context/AppStateProvider';

export interface TownDistrictSummary {
  unitId: string;
  sceneId: string;
  flagshipSlug: string;
  vocabIds: string[];
}

interface ClayTownWorldMapProps {
  districts: TownDistrictSummary[];
}

// Artistic archipelago coordinates (percent x, y) across the 1200x560 panoramic clay island canvas
const ISLAND_COORDS: Array<{ x: number; y: number; zone: string }> = [
  { x: 13, y: 24, zone: 'North Campus' },
  { x: 30, y: 18, zone: 'Sunrise Village' },
  { x: 48, y: 26, zone: 'Cottage Kitchen' },
  { x: 66, y: 18, zone: 'Roastery Square' },
  { x: 84, y: 26, zone: 'Atelier Lane' },
  { x: 20, y: 54, zone: 'Wellness Harbor' },
  { x: 39, y: 52, zone: 'Civic Plaza' },
  { x: 58, y: 56, zone: 'Skyway Airport' },
  { x: 77, y: 52, zone: 'Career Harbor' },
  { x: 28, y: 80, zone: 'Tech Spire' },
  { x: 52, y: 82, zone: 'Science Hill' },
  { x: 75, y: 80, zone: 'Pine Park' },
];

export function ClayTownWorldMap({ districts }: ClayTownWorldMapProps) {
  const { locale, masteredSet, state } = useAppState();
  const isTW = locale === 'zh-TW';
  const [hoveredUnitId, setHoveredUnitId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const nowMs = Date.now();
  const districtByUnit = new Map(districts.map((d) => [d.unitId, d]));

  const nodes = UNITS.map((unit, idx) => {
    const d = districtByUnit.get(unit.id);
    const vocabIds = d?.vocabIds ?? [];
    const masteredCount = vocabIds.filter((id) => masteredSet.has(id)).length;
    const total = Math.max(1, vocabIds.length);
    const pct = Math.round((masteredCount / total) * 100);

    // FSRS Living Fog check: if user has cards in this district whose due date passed, morning mist returns!
    const overdueCount = vocabIds.filter((id) => {
      const card = state.cards[id];
      if (!card) return false;
      return new Date(card.due).getTime() <= nowMs;
    }).length;

    const lit = masteredCount >= 3 || pct >= 10;
    const foggy = lit && overdueCount > 0;
    const clayImg = d && CLAY_ARTWORK_BY_SCENE_ID[d.sceneId] ? withBasePath(CLAY_ARTWORK_BY_SCENE_ID[d.sceneId]) : undefined;
    const coord = ISLAND_COORDS[idx] ?? { x: 50, y: 50, zone: '' };
    return { unit, d, masteredCount, total, pct, overdueCount, lit, foggy, clayImg, coord };
  });

  const litCount = nodes.filter((n) => n.lit).length;
  const activeNode = nodes.find((n) => n.unit.id === hoveredUnitId) ?? nodes[2];

  const handleExportTownPoster = () => {
    if (typeof document === 'undefined') return;
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 840;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Soft warm coastal sea & archival ivory paper gradient
      const bg = ctx.createLinearGradient(0, 0, 1200, 840);
      bg.addColorStop(0, '#E6F4F1');
      bg.addColorStop(0.5, '#FAF8F4');
      bg.addColorStop(1, '#FEF3C7');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1200, 840);

      // Header
      ctx.fillStyle = '#0F766E';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('SCENELEX 6.0 · 3D CLAY ARCHIPELAGO', 56, 68);
      ctx.fillStyle = '#161B22';
      ctx.font = 'bold 44px Georgia, serif';
      ctx.fillText(
        isTW ? `我的 3D 粘土英語小鎮：已點亮 ${litCount} / 12 大街區` : `我的 3D 粘土英语小镇：已点亮 ${litCount} / 12 大街区`,
        56,
        122
      );

      // Island contour
      ctx.fillStyle = '#F5EFE2';
      ctx.beginPath();
      ctx.roundRect(48, 160, 1104, 580, 44);
      ctx.fill();
      ctx.strokeStyle = '#D8CFC0';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Draw connecting paths
      ctx.strokeStyle = '#C9BBA3';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      nodes.forEach((n, i) => {
        const px = 48 + (n.coord.x / 100) * 1104;
        const py = 160 + (n.coord.y / 100) * 580;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw 12 district medallions
      nodes.forEach((n) => {
        const px = 48 + (n.coord.x / 100) * 1104;
        const py = 160 + (n.coord.y / 100) * 580;

        ctx.fillStyle = n.lit ? '#0F766E' : '#CBD5E1';
        ctx.beginPath();
        ctx.arc(px, py, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(n.unit.number).padStart(2, '0'), px, py + 8);

        ctx.fillStyle = '#161B22';
        ctx.font = 'bold 18px system-ui, sans-serif';
        ctx.fillText(isTW ? n.unit.zhTW : n.unit.zhCN, px, py + 58);

        ctx.fillStyle = n.lit ? '#0F766E' : '#64748B';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`${n.masteredCount}/${n.total}`, px, py + 78);
      });

      ctx.textAlign = 'left';
      ctx.fillStyle = '#525B68';
      ctx.font = '20px system-ui, sans-serif';
      ctx.fillText(
        `已掌握 ${masteredSet.size} / 2,066 核心词 · 连续坚持 ${state.streakDays} 天 · SceneLex 词境 100% 免费开源`,
        56,
        792
      );

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `scenelex-clay-town-${litCount}of12.png`;
      a.click();
    } finally {
      setExporting(false);
    }
  };

  return (
    <section
      data-testid="clay-town-world-map"
      aria-labelledby="clay-town-heading"
      className="mt-10 overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[#E7F4F1] via-[#FAF8F4] to-[#FEF5E7] p-5 shadow-sm sm:p-7 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 font-mono-code text-[11px] font-bold text-[var(--color-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            LIVING 3D CLAY ARCHIPELAGO · {litCount} / 12 {isTW ? '街區已點亮' : '街区已点亮'}
          </span>
          <h2 id="clay-town-heading" className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {isTW ? '词境 3D 粘土微縮小鎮 · 探索驅散記憶迷霧' : '词境 3D 粘土微缩小镇 · 探索驱散记忆迷雾'}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {isTW
              ? '12 大生活領域坐落在同一座陽光粘土島嶼上：掌握單字點亮街區，待複習街區會飄回柔和晨霧提醒你 60 秒驅霧。'
              : '12 大生活领域坐落在同一座阳光粘土岛屿上：掌握单词点亮街区，待复习街区会飘回柔和晨雾提醒你 60 秒驱雾。'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportTownPoster}
          disabled={exporting}
          className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-white shadow-sm cursor-pointer"
        >
          <Download className="h-4 w-4" />
          {isTW ? '導出我的小鎮點亮海報' : '导出我的小镇点亮海报'}
        </button>
      </div>

      {/* Interactive Panoramic Island Map */}
      <div className="relative mt-5 aspect-[16/9] min-h-[320px] w-full overflow-hidden rounded-3xl border border-[#DFD7C6] bg-[#EAF4F0] shadow-inner dark:border-slate-800 dark:bg-slate-950">
        {/* Stylized Clay Island Terrain & Winding Roads SVG */}
        <svg
          viewBox="0 0 1200 675"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="clay-sea" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#D7EFEA" />
              <stop offset="100%" stopColor="#B8DFD8" />
            </radialGradient>
            <linearGradient id="clay-land" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAF6EC" />
              <stop offset="55%" stopColor="#F2EBD9" />
              <stop offset="100%" stopColor="#E6F0DF" />
            </linearGradient>
          </defs>
          <rect width="1200" height="675" fill="url(#clay-sea)" className="dark:opacity-20" />
          {/* Organic soft-clay archipelago landmass */}
          <path
            d="M 85,155 C 120,65 340,42 570,58 C 820,40 1070,72 1120,175 C 1165,295 1135,515 1045,590 C 905,650 670,632 510,636 C 310,645 125,610 82,495 C 45,380 52,240 85,155 Z"
            fill="url(#clay-land)"
            stroke="#DFD5BF"
            strokeWidth="8"
            className="dark:fill-slate-900 dark:stroke-slate-700"
          />
          {/* Connecting Scenic Dotted Footpath */}
          <path
            d="M 156,162 Q 258,110 360,122 T 576,175 T 792,122 T 1008,175 Q 980,320 924,351 T 696,378 T 468,351 T 240,365 Q 260,500 336,540 T 624,553 T 900,540"
            fill="none"
            stroke="#C8B99D"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="10 12"
          />
        </svg>

        {/* 12 Interactive 3D Clay District Medallions */}
        {nodes.map((node) => (
          <Link
            key={node.unit.id}
            href={`/units/${node.unit.id}`}
            onMouseEnter={() => setHoveredUnitId(node.unit.id)}
            onFocus={() => setHoveredUnitId(node.unit.id)}
            style={{
              left: `${node.coord.x}%`,
              top: `${node.coord.y}%`,
            }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
          >
            <div className="relative flex flex-col items-center">
              <div
                className={[
                  'relative h-12 w-12 overflow-hidden rounded-full border-3 shadow-lg transition duration-300 group-hover:scale-115 sm:h-16 sm:w-16',
                  node.lit
                    ? 'border-amber-400 ring-4 ring-amber-300/40'
                    : 'border-white/90 ring-2 ring-slate-300/60',
                ].join(' ')}
              >
                {node.clayImg && (
                  <img
                    src={node.clayImg}
                    alt={node.unit.en}
                    loading="lazy"
                    className={[
                      'h-full w-full object-cover transition duration-500',
                      node.lit ? '' : 'grayscale-[55%] brightness-95 opacity-85 group-hover:grayscale-0',
                    ].join(' ')}
                  />
                )}
                {/* Living FSRS Memory Fog Veil when overdue cards exist */}
                {node.foggy && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-white/45 backdrop-blur-[1px]"
                  />
                )}
              </div>

              {/* Tiny District Status Badge */}
              <span
                className={[
                  'mt-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm transition',
                  node.foggy
                    ? 'bg-sky-600 text-white'
                    : node.lit
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-white/95 text-[#161B22] ring-1 ring-[#E6E0D4] dark:bg-slate-800 dark:text-slate-100',
                ].join(' ')}
              >
                {node.foggy ? '🌫️ ' : node.lit ? '☀️ ' : ''}
                {isTW ? node.unit.zhTW : node.unit.zhCN}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Live Selected District Bar */}
      {activeNode && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              {activeNode.foggy ? <CloudFog className="h-4 w-4 text-sky-600" /> : <Sun className="h-4 w-4 text-amber-500" />}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                Unit {activeNode.unit.number} · {isTW ? activeNode.unit.zhTW : activeNode.unit.zhCN}（{activeNode.unit.en}）
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {activeNode.foggy
                  ? isTW
                    ? `⚠️ 有 ${activeNode.overdueCount} 個詞記憶晨霧回流，建議 60 秒複習驅霧！`
                    : `⚠️ 有 ${activeNode.overdueCount} 个词记忆晨雾回流，建议 60 秒复习驱雾！`
                  : isTW
                    ? `已點亮 ${activeNode.masteredCount} / ${activeNode.total} 個實景詞（${activeNode.pct}%）`
                    : `已点亮 ${activeNode.masteredCount} / ${activeNode.total} 个实景词（${activeNode.pct}%）`}
              </p>
            </div>
          </div>

          <Link
            href={activeNode.foggy ? '/review' : `/scenes/${activeNode.d?.flagshipSlug ?? 'kitchen-vocabulary'}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-white"
          >
            {activeNode.foggy
              ? isTW ? '60 秒驅散迷霧' : '60 秒驱散迷雾'
              : isTW ? '空降該街區 3D 粘土實景' : '空降该街区 3D 粘土实景'}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
