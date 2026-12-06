'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Check, Sparkles, Focus } from 'lucide-react';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

export interface LivingSceneCanvasProps {
  scene: SceneData;
  selectedId: string | null;
  masteredIds: Set<string>;
  blindMode: boolean;
  /** Brain-science Silhouette Recall: turns unrevealed scene objects into dark spatial silhouettes */
  silhouetteMode?: boolean;
  /** Hotspot IDs revealed during Silhouette Recall */
  revealedIds?: Set<string>;
  showChinese: boolean;
  /** Optional hide English text (used in Classroom Projector mode) */
  hideEnglish?: boolean;
  locale: Locale;
  feedbackMap?: Record<string, 'correct' | 'wrong'>;
  onSelectHotspot: (hotspot: Hotspot) => void;
  /** Optional extra toolbar controls (e.g. 3D Diorama / Projector Mode) */
  toolbarActions?: ReactNode;
}

const VIEWBOX_W = 1200;
const VIEWBOX_H = 760;

export function LivingSceneCanvas({
  scene,
  selectedId,
  masteredIds,
  blindMode,
  silhouetteMode = false,
  revealedIds,
  showChinese,
  hideEnglish = false,
  locale,
  feedbackMap = {},
  onSelectHotspot,
  toolbarActions,
}: LivingSceneCanvasProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [parallaxEnabled, setParallaxEnabled] = useState<boolean>(true);
  const [spotlightEnabled, setSpotlightEnabled] = useState<boolean>(false);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [pulseState, setPulseState] = useState<{ id: string; key: number } | null>(null);

  const cycleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.round((prev + delta) * 100) / 100;
      return Math.min(1.75, Math.max(1, next));
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!parallaxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleHotspotClick = (h: Hotspot) => {
    setPulseState({ id: h.id, key: Date.now() });
    onSelectHotspot(h);
  };

  const activeSpotlight = spotlightEnabled && !blindMode ? scene.hotspots.find((h) => h.id === selectedId) : null;
  const maskId = `spotlight-mask-${scene.id}`;

  return (
    <div className="flex flex-col gap-3">
      {/* Canvas Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] font-bold text-[var(--on-primary)]">
              1
            </span>
            {locale === 'zh-TW' ? '名詞 / 物件' : '名词 / 物品'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[var(--color-accent)] text-[10px] font-bold text-[var(--on-accent)]">
              A
            </span>
            {locale === 'zh-TW' ? '動詞 / 動作短語' : '动词 / 动作短语'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {toolbarActions}

          {/* 2.5D Parallax Toggle */}
          <button
            type="button"
            aria-pressed={parallaxEnabled}
            onClick={() => {
              setParallaxEnabled((v) => !v);
              setParallax({ x: 0, y: 0 });
            }}
            title={locale === 'zh-TW' ? '切換 2.5D 立體書視差景深' : '切换 2.5D 立体书视差景深'}
            className={[
              'inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition cursor-pointer',
              parallaxEnabled
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]',
            ].join(' ')}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>2.5D</span>
          </button>

          {/* Spotlight Focus Toggle */}
          {!blindMode && (
            <button
              type="button"
              aria-pressed={spotlightEnabled}
              onClick={() => setSpotlightEnabled((v) => !v)}
              title={locale === 'zh-TW' ? '聚光燈聚焦模式' : '聚光灯聚焦模式'}
              className={[
                'inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition cursor-pointer',
                spotlightEnabled
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]',
              ].join(' ')}
            >
              <Focus className="h-3.5 w-3.5" />
              <span>{locale === 'zh-TW' ? '聚光' : '聚光'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => cycleZoom(-0.35)}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 text-[var(--text-primary)] transition hover:border-[var(--color-primary)] disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="font-mono-code min-w-[40px] text-center text-[var(--text-muted)]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => cycleZoom(0.35)}
            disabled={zoom >= 1.75}
            aria-label="Zoom in"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 text-[var(--text-primary)] transition hover:border-[var(--color-primary)] disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Living Canvas */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={[
          'relative overflow-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm',
          silhouetteMode ? 'scene-silhouette-active' : '',
        ].join(' ')}
      >
        <div
          className="relative origin-top-left transition-transform duration-200"
          style={{
            width: `${zoom * 100}%`,
            aspectRatio: `${VIEWBOX_W} / ${VIEWBOX_H}`,
          }}
        >
          <svg
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            className="h-full w-full select-none block"
            role="img"
            aria-label={`${scene.title.en} interactive illustration`}
          >
            <SceneArtwork
              sceneId={scene.id}
              parallax={parallaxEnabled ? parallax : { x: 0, y: 0 }}
              revealedIds={revealedIds}
            />

            {/* Spotlight Dimming Mask focusing eye cleanly on active object */}
            {activeSpotlight && (
              <g className="pointer-events-none">
                <defs>
                  <mask id={maskId}>
                    <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="#FFFFFF" />
                    <rect
                      x={activeSpotlight.x - 6}
                      y={activeSpotlight.y - 6}
                      width={activeSpotlight.w + 12}
                      height={activeSpotlight.h + 12}
                      rx="18"
                      fill="#000000"
                    />
                  </mask>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width={VIEWBOX_W}
                  height={VIEWBOX_H}
                  fill="#0F172A"
                  fillOpacity="0.28"
                  mask={`url(#${maskId})`}
                />
              </g>
            )}

            {/* Highlight overlays for hovered / selected / feedback regions */}
            {scene.hotspots.map((h) => {
              const isSelected = selectedId === h.id;
              const isHovered = hoveredId === h.id;
              const fb = feedbackMap[h.id];
              const strokeColor =
                fb === 'correct'
                  ? '#16A34A'
                  : fb === 'wrong'
                    ? '#DC2626'
                    : h.kind === 'action'
                      ? '#D97706'
                      : '#0D9488';
              const fillOpacity =
                fb === 'correct'
                  ? 0.28
                  : fb === 'wrong'
                    ? 0.28
                    : isSelected
                      ? 0.2
                      : isHovered
                        ? 0.14
                        : 0;

              return (
                <rect
                  key={`region-${h.id}`}
                  x={h.x}
                  y={h.y}
                  width={h.w}
                  height={h.h}
                  rx="14"
                  fill={strokeColor}
                  fillOpacity={fillOpacity}
                  stroke={isSelected || isHovered || fb ? strokeColor : 'transparent'}
                  strokeWidth={isSelected || fb ? 4 : 2.5}
                  className="pointer-events-none transition-all duration-150"
                />
              );
            })}
          </svg>

          {/* Accessible Interactive Hitboxes + Dual-Track Badges + Sonar Synesthesia */}
          {scene.hotspots.map((h) => {
            const isSelected = selectedId === h.id;
            const isMastered = masteredIds.has(h.vocab.id);
            const fb = feedbackMap[h.id];
            const meaning = locale === 'zh-TW' ? h.vocab.zhTW : h.vocab.zhCN;
            const accessibleName = blindMode
              ? `${h.badge} ${h.kind === 'action' ? 'action' : 'item'}`
              : `${h.badge} ${h.vocab.word} ${meaning}`;

            const leftPct = (h.x / VIEWBOX_W) * 100;
            const topPct = (h.y / VIEWBOX_H) * 100;
            const widthPct = (h.w / VIEWBOX_W) * 100;
            const heightPct = (h.h / VIEWBOX_H) * 100;
            const badgeLeftInBox = ((h.badgeX - h.x) / h.w) * 100;
            const badgeTopInBox = ((h.badgeY - h.y) / h.h) * 100;
            const nearTop = h.badgeY < 160;
            const isPulsing = pulseState?.id === h.id;

            return (
              <button
                key={h.id}
                type="button"
                aria-label={accessibleName}
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredId(h.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === h.id ? null : prev))}
                onFocus={() => setHoveredId(h.id)}
                onBlur={() => setHoveredId((prev) => (prev === h.id ? null : prev))}
                onClick={() => handleHotspotClick(h)}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                  height: `${heightPct}%`,
                }}
                className={[
                  'group absolute min-h-[44px] min-w-[44px] cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]',
                  fb === 'wrong' ? 'animate-shake' : '',
                ].join(' ')}
              >
                {/* Audio-Visual Synesthesia Sonar Ring emitted on click */}
                {isPulsing && (
                  <span
                    key={pulseState.key}
                    style={{
                      left: `${Math.min(92, Math.max(8, badgeLeftInBox))}%`,
                      top: `${Math.min(90, Math.max(10, badgeTopInBox))}%`,
                    }}
                    className={[
                      'pointer-events-none absolute -ml-4 -mt-4 h-8 w-8 rounded-full border-2 animate-sonar',
                      h.kind === 'action' ? 'border-amber-500' : 'border-teal-500',
                    ].join(' ')}
                  />
                )}

                {/* Badge pin */}
                <span
                  style={{
                    left: `${Math.min(92, Math.max(8, badgeLeftInBox))}%`,
                    top: `${Math.min(90, Math.max(10, badgeTopInBox))}%`,
                  }}
                  className={[
                    'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center text-xs font-bold shadow-md transition-transform duration-150 group-hover:scale-110',
                    isPulsing ? 'animate-pop' : '',
                    h.kind === 'action' ? 'rounded-md' : 'rounded-full',
                    fb === 'correct'
                      ? 'bg-[#16A34A] text-white ring-4 ring-green-300/70 scale-110'
                      : fb === 'wrong'
                        ? 'bg-[#DC2626] text-white ring-4 ring-red-300/70'
                        : isSelected
                          ? h.kind === 'action'
                            ? 'bg-[var(--color-accent-hover)] text-[var(--on-accent)] ring-4 ring-amber-300/80 scale-110'
                            : 'bg-[var(--color-primary-hover)] text-[var(--on-primary)] ring-4 ring-teal-300/80 scale-110'
                          : isMastered
                            ? 'bg-[#15803D] text-white ring-2 ring-white'
                            : h.kind === 'action'
                              ? 'bg-[var(--color-accent)] text-[var(--on-accent)] ring-2 ring-white'
                              : 'bg-[var(--color-primary)] text-[var(--on-primary)] ring-2 ring-white',
                  ].join(' ')}
                >
                  {isMastered && !isSelected && !blindMode ? (
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  ) : (
                    h.badge
                  )}
                </span>

                {/* Floating label in Explore mode — flips below badge when near top edge */}
                {!blindMode && (isSelected || hoveredId === h.id) && (!hideEnglish || showChinese) && (
                  <span
                    style={{
                      left: `${Math.min(82, Math.max(18, badgeLeftInBox))}%`,
                      top: nearTop
                        ? `${Math.min(98, badgeTopInBox + 42)}%`
                        : `${Math.max(4, badgeTopInBox - 34)}%`,
                    }}
                    className={[
                      'pointer-events-none absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-left shadow-lg',
                      nearTop ? 'translate-y-2' : '-translate-y-full',
                    ].join(' ')}
                  >
                    {!hideEnglish && (
                      <span className="block text-xs font-semibold text-[var(--text-primary)]">
                        {h.vocab.word}
                      </span>
                    )}
                    {showChinese && (
                      <span className="block text-[11px] text-[var(--text-muted)]">
                        {meaning}
                      </span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
