'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Award, Download, CheckCircle2, Lock } from 'lucide-react';
import { UNITS } from '@/data/units';
import { SCENES, isFlagshipScene } from '@/data/scenes';
import { CLAY_ARTWORK_BY_SCENE_ID } from '@/components/illustrations/ClayArtworkMap';
import { withBasePath } from '@/lib/base-path';
import type { Locale } from '@/types/scenelex';

interface UnitTrophyRoomProps {
  masteredSet: Set<string>;
  streakDays: number;
  locale: Locale;
}

export function UnitTrophyRoom({ masteredSet, streakDays, locale }: UnitTrophyRoomProps) {
  const isTW = locale === 'zh-TW';
  const [exporting, setExporting] = useState(false);

  const unitStats = UNITS.map((u) => {
    const unitScenes = SCENES.filter((s) => s.unitId === u.id);
    const allWordIds = unitScenes.flatMap((s) => s.hotspots.map((h) => h.vocab.id));
    const masteredCount = allWordIds.filter((id) => masteredSet.has(id)).length;
    const total = allWordIds.length;
    const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
    const flagship = unitScenes.find((s) => isFlagshipScene(s.slug)) ?? unitScenes[0];
    const clayImg = flagship && CLAY_ARTWORK_BY_SCENE_ID[flagship.id] ? withBasePath(CLAY_ARTWORK_BY_SCENE_ID[flagship.id]) : undefined;
    // Unlock badge once learner masters >= 5 words in that domain (achievable milestone!)
    const unlocked = masteredCount >= 5 || pct >= 15;
    return { unit: u, masteredCount, total, pct, clayImg, unlocked, flagshipSlug: flagship?.slug };
  });

  const unlockedCount = unitStats.filter((u) => u.unlocked).length;
  const totalMastered = masteredSet.size;
  const cefrEstimate =
    totalMastered >= 900 ? 'B2+' : totalMastered >= 450 ? 'B1' : totalMastered >= 150 ? 'A2' : 'A1';

  const handleExportVerticalPoster = () => {
    if (typeof document === 'undefined') return;
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Warm archival ivory paper background
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(0, 0, 1080, 1920);

      // Soft decorative top aura
      const grad = ctx.createLinearGradient(0, 0, 1080, 560);
      grad.addColorStop(0, '#0F766E');
      grad.addColorStop(1, '#115E59');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 520);

      // Brand header
      ctx.fillStyle = '#99F6E4';
      ctx.font = 'bold 34px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('SCENELEX · 词境 5.0', 76, 128);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 68px Georgia, serif';
      ctx.fillText(isTW ? '我的 3D 詞彙成就年報' : '我的 3D 词汇成就战绩', 76, 232);

      ctx.fillStyle = '#CCFBF1';
      ctx.font = '32px system-ui, sans-serif';
      ctx.fillText(
        isTW
          ? '12 大生活領域 · 168 實景互動場景 · FSRS 科學記憶'
          : '12 大生活领域 · 168 实景互动场景 · FSRS 科学记忆',
        76,
        304
      );

      // 3 KPI Cards
      const kpis = [
        { label: isTW ? '已掌握詞彙' : '已掌握词汇', value: `${totalMastered}` },
        { label: isTW ? '點亮領域徽章' : '点亮领域徽章', value: `${unlockedCount} / 12` },
        { label: isTW ? '連續學習天數' : '连续学习天数', value: `${streakDays}d` },
      ];
      kpis.forEach((k, i) => {
        const x = 76 + i * 316;
        const y = 390;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(x, y, 294, 210, 28);
        ctx.fill();
        ctx.strokeStyle = '#E6E0D4';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#0F766E';
        ctx.font = 'bold 64px monospace';
        ctx.fillText(k.value, x + 30, y + 108);

        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 26px system-ui, sans-serif';
        ctx.fillText(k.label, x + 30, y + 165);
      });

      // CEFR estimate pill
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.roundRect(76, 650, 928, 110, 24);
      ctx.fill();
      ctx.fillStyle = '#92400E';
      ctx.font = 'bold 34px system-ui, sans-serif';
      ctx.fillText(
        `${isTW ? '當前實景詞彙力估值' : '当前实景词汇力估值'}：CEFR ${cefrEstimate}  ·  ${Math.round((totalMastered / 2066) * 100)}% 全庫進度`,
        112,
        718
      );

      // 12 Unit Grid
      ctx.fillStyle = '#161B22';
      ctx.font = 'bold 38px system-ui, sans-serif';
      ctx.fillText(isTW ? '12 大實景領域點亮圖鑑' : '12 大实景领域点亮图鉴', 76, 848);

      unitStats.forEach((u, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 76 + col * 316;
        const y = 890 + row * 214;

        ctx.fillStyle = u.unlocked ? '#FFFFFF' : '#F3EFE6';
        ctx.beginPath();
        ctx.roundRect(x, y, 294, 190, 22);
        ctx.fill();
        ctx.strokeStyle = u.unlocked ? '#0F766E' : '#E6E0D4';
        ctx.lineWidth = u.unlocked ? 4 : 2;
        ctx.stroke();

        ctx.fillStyle = u.unlocked ? '#0F766E' : '#94A3B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(`UNIT ${String(u.unit.number).padStart(2, '0')} · ${u.unlocked ? '★' : '○'}`, x + 22, y + 48);

        ctx.fillStyle = '#161B22';
        ctx.font = 'bold 26px system-ui, sans-serif';
        const title = (isTW ? u.unit.zhTW : u.unit.zhCN).slice(0, 9);
        ctx.fillText(title, x + 22, y + 96);

        ctx.fillStyle = '#64748B';
        ctx.font = '22px monospace';
        ctx.fillText(`${u.masteredCount}/${u.total} (${u.pct}%)`, x + 22, y + 140);

        // Mini progress bar
        ctx.fillStyle = '#E6E0D4';
        ctx.beginPath();
        ctx.roundRect(x + 22, y + 158, 250, 12, 6);
        ctx.fill();
        if (u.pct > 0) {
          ctx.fillStyle = '#0F766E';
          ctx.beginPath();
          ctx.roundRect(x + 22, y + 158, Math.max(14, (250 * u.pct) / 100), 12, 6);
          ctx.fill();
        }
      });

      // Footer
      ctx.fillStyle = '#64748B';
      ctx.font = '26px system-ui, sans-serif';
      ctx.fillText('SceneLex（词境）· 100% 免费零广告 3D 粘土实景英语平台', 76, 1835);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `scenelex-achievements-${cefrEstimate}.png`;
      a.click();
    } finally {
      setExporting(false);
    }
  };

  return (
    <section
      data-testid="unit-trophy-room"
      className="mt-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
            <Award className="h-5 w-5 text-amber-500" />
            {isTW ? `12 大領域 3D 粘土收藏徽章館 (${unlockedCount}/12)` : `12 大领域 3D 粘土收藏徽章馆 (${unlockedCount}/12)`}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {isTW
              ? '每個領域掌握 5 個核心詞即可點亮專屬 3D 粘土微縮勳章 · 當前估值 CEFR '
              : '每个领域掌握 5 个核心词即可点亮专属 3D 粘土微缩勋章 · 当前估值 CEFR '}
            <span className="font-mono-code font-bold text-[var(--color-primary)]">{cefrEstimate}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportVerticalPoster}
          disabled={exporting}
          className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-slate-950 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          {isTW ? '導出小紅書/朋友圈豎版戰績卡' : '导出小红书/朋友圈竖版战绩卡'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {unitStats.map(({ unit, masteredCount, total, pct, clayImg, unlocked }) => (
          <Link
            key={unit.id}
            href={`/units/${unit.id}`}
            className={[
              'group relative overflow-hidden rounded-2xl border p-2.5 transition hover:-translate-y-0.5',
              unlocked
                ? 'border-[var(--color-primary)]/40 bg-[var(--bg-card)] shadow-sm'
                : 'border-[var(--border-subtle)] bg-[var(--bg-muted)]/50 opacity-80 hover:opacity-100',
            ].join(' ')}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-muted)]">
              {clayImg && (
                <img
                  src={clayImg}
                  alt={unit.en}
                  loading="lazy"
                  className={[
                    'h-full w-full object-cover transition duration-300 group-hover:scale-105',
                    unlocked ? '' : 'grayscale-[70%] brightness-95',
                  ].join(' ')}
                />
              )}
              <span
                className={[
                  'absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full shadow-sm',
                  unlocked ? 'bg-emerald-500 text-white' : 'bg-slate-800/75 text-white',
                ].join(' ')}
              >
                {unlocked ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Lock className="h-3 w-3" />}
              </span>
            </div>
            <div className="mt-2">
              <div className="flex items-center justify-between text-[10px] font-mono-code text-[var(--text-muted)]">
                <span>U{String(unit.number).padStart(2, '0')}</span>
                <span>{masteredCount}/{total}</span>
              </div>
              <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                {isTW ? unit.zhTW : unit.zhCN}
              </p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className="h-full rounded-full bg-[var(--color-primary)] transition-all"
                  style={{ width: `${Math.min(100, pct)}%` }}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
