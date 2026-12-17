'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Check, Focus, Sun, Sunset, Moon } from 'lucide-react';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import { getClayArtworkUrl } from '@/components/illustrations/ClayArtworkMap';
import { playObjectFoley } from '@/lib/foley-fx';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

type LightingMood = 'day' | 'golden' | 'night';

export interface LivingSceneCanvasProps {
  scene: SceneData;
  topicVisual?: TopicVisualMetadata | null;
  selectedId: string | null;
  masteredIds: Set<string>;
  blindMode: boolean;
  /** Brain-science Silhouette Recall: turns unrevealed scene objects into dark spatial silhouettes */
  silhouetteMode?: boolean;
  /** Hotspot IDs revealed during Silhouette Recall */
  revealedIds?: Set<string>;
  /** Optional subset of hotspot IDs to display (used by 4-word Focus Session batches!) */
  visibleHotspotIds?: Set<string>;
  showChinese: boolean;
  /** Optional hide English text (used in Classroom Projector mode) */
  hideEnglish?: boolean;
  locale: Locale;
  feedbackMap?: Record<string, 'correct' | 'wrong'>;
  onSelectHotspot: (hotspot: Hotspot) => void;
  /** Optional compact floating controls */
  toolbarActions?: ReactNode;
  /** Hide floating zoom controls (e.g. compact homepage interactive hero) */
  compact?: boolean;
}

const VIEWBOX_W = 1200;
const VIEWBOX_H = 760;

export function LivingSceneCanvas({
  scene,
  topicVisual,
  selectedId,
  masteredIds,
  blindMode,
  silhouetteMode = false,
  revealedIds,
  visibleHotspotIds,
  showChinese,
  hideEnglish = false,
  locale,
  feedbackMap = {},
  onSelectHotspot,
  toolbarActions,
  compact = false,
}: LivingSceneCanvasProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [spotlightEnabled, setSpotlightEnabled] = useState<boolean>(false);
  const [lightingMood, setLightingMood] = useState<LightingMood>('day');
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [glint, setGlint] = useState<{ x: number; y: number; active: boolean }>({ x: 50, y: 50, active: false });
  const [pulseState, setPulseState] = useState<{ id: string; key: number } | null>(null);

  const isClayPhoto = Boolean(getClayArtworkUrl(scene.id));
  const renderedHotspots = visibleHotspotIds
    ? scene.hotspots.filter((h) => visibleHotspotIds.has(h.id))
    : scene.hotspots;

  const cycleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.round((prev + delta) * 100) / 100;
      return Math.min(1.75, Math.max(1, next));
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;
    setGlint({ x: Math.round(gx), y: Math.round(gy), active: true });
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setGlint((prev) => ({ ...prev, active: false }));
  };

  const handleHotspotClick = (h: Hotspot) => {
    setPulseState({ id: h.id, key: Date.now() });
    playObjectFoley(h.vocab.word, scene.slug);
    onSelectHotspot(h);
  };

  const cycleLighting = () => {
    setLightingMood((prev) => (prev === 'day' ? 'golden' : prev === 'golden' ? 'night' : 'day'));
  };

  const moodFilter =
    lightingMood === 'golden'
      ? 'sepia(0.15) saturate(1.18) brightness(1.03)'
      : lightingMood === 'night'
        ? 'brightness(0.76) contrast(1.08) saturate(0.92) hue-rotate(-8deg)'
        : 'none';

  const activeSpotlight =
    (spotlightEnabled || Boolean(visibleHotspotIds)) && !blindMode
      ? renderedHotspots.find((h) => h.id === selectedId)
      : null;
  const maskId = `spotlight-mask-${scene.id}`;

  return (
    <div className="relative flex flex-col">
      {/* Gallery-Clean Frameless Interactive Living Canvas */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={[
          'relative overflow-auto rounded-3xl border border-[var(--border-subtle)] bg-[#FAF8F4] shadow-md dark:bg-[var(--bg-card)]',
          silhouetteMode ? 'scene-silhouette-active' : '',
        ].join(' ')}
      >
        <div
          className="relative origin-top-left transition-transform duration-200 will-change-transform"
          style={{
            width: `${zoom * 100}%`,
            aspectRatio: `${VIEWBOX_W} / ${VIEWBOX_H}`,
            transform:
              zoom === 1 && glint.active
                ? `perspective(1400px) rotateX(${(-parallax.y * 1.1).toFixed(2)}deg) rotateY(${(parallax.x * 1.3).toFixed(2)}deg)`
                : undefined,
          }}
        >
          <svg
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            className="block h-full w-full select-none transition-[filter] duration-500"
            style={{ filter: moodFilter }}
            role="img"
            aria-label={`${scene.title.en} interactive illustration`}
          >
            <SceneArtwork
              sceneId={scene.id}
              topicVisual={topicVisual}
              parallax={isClayPhoto ? { x: 0, y: 0 } : parallax}
              revealedIds={revealedIds}
            />

            {/* Spotlight Dimming Mask focusing eye cleanly on active object */}
            {activeSpotlight && (
              <g className="pointer-events-none">
                <defs>
                  <mask id={maskId}>
                    <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="#FFFFFF" />
                    <rect
                      x={activeSpotlight.x - 8}
                      y={activeSpotlight.y - 8}
                      width={activeSpotlight.w + 16}
                      height={activeSpotlight.h + 16}
                      rx="22"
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

            {/* Soft luminous glow highlight for hovered / selected / feedback regions */}
            {renderedHotspots.map((h) => {
              const isSelected = selectedId === h.id;
              const isHovered = hoveredId === h.id;
              const fb = feedbackMap[h.id];
              const strokeColor =
                fb === 'correct'
                  ? '#16A34A'
                  : fb === 'wrong'
                    ? '#DC2626'
                    : h.kind === 'action'
                      ? '#EA580C'
                      : '#0F766E';
              const fillOpacity =
                fb === 'correct'
                  ? 0.28
                  : fb === 'wrong'
                    ? 0.28
                    : isSelected
                      ? isClayPhoto
                        ? 0.14
                        : 0.2
                      : isHovered
                        ? 0.12
                        : 0;

              return (
                <rect
                  key={`region-${h.id}`}
                  x={h.x}
                  y={h.y}
                  width={h.w}
                  height={h.h}
                  rx="18"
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
          {renderedHotspots.map((h) => {
            const isSelected = selectedId === h.id;
            const isMastered = masteredIds.has(h.vocab.id);
            const fb = feedbackMap[h.id];
            const meaning = locale === 'zh-TW' ? h.vocab.zhTW : h.vocab.zhCN;
            const accessibleName = blindMode
              ? `${h.badge} ${h.kind === 'action' ? 'action' : 'item'}`
              : `${h.badge} ${h.vocab.word} ${meaning}`;

            const leftPct = Number(((h.x / VIEWBOX_W) * 100).toFixed(3));
            const topPct = Number(((h.y / VIEWBOX_H) * 100).toFixed(3));
            const widthPct = Number(((h.w / VIEWBOX_W) * 100).toFixed(3));
            const heightPct = Number(((h.h / VIEWBOX_H) * 100).toFixed(3));
            const badgeLeftInBox = Number((((h.badgeX - h.x) / h.w) * 100).toFixed(3));
            const badgeTopInBox = Number((((h.badgeY - h.y) / h.h) * 100).toFixed(3));
            const nearTop = h.badgeY < 160;
            const nearLeft = h.badgeX < 175;
            const nearRight = h.badgeX > 1025;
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
                  'group absolute min-h-[44px] min-w-[44px] cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]',
                  fb === 'wrong' ? 'animate-shake' : '',
                ].join(' ')}
              >
                {/* Audio-Visual Synesthesia Sonar Ring emitted on click */}
                {isPulsing && (
                  <span
                    key={pulseState.key}
                    style={{
                      left: `${Number(Math.min(92, Math.max(8, badgeLeftInBox)).toFixed(3))}%`,
                      top: `${Number(Math.min(90, Math.max(10, badgeTopInBox)).toFixed(3))}%`,
                    }}
                    className={[
                      'pointer-events-none absolute -ml-4 -mt-4 h-8 w-8 rounded-full border-2 animate-sonar',
                      h.kind === 'action' ? 'border-orange-500' : 'border-teal-500',
                    ].join(' ')}
                  />
                )}

                {/* Tactile Badge Pin */}
                <span
                  style={{
                    left: `${Number(Math.min(92, Math.max(8, badgeLeftInBox)).toFixed(3))}%`,
                    top: `${Number(Math.min(90, Math.max(10, badgeTopInBox)).toFixed(3))}%`,
                  }}
                  className={[
                    'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center text-xs font-extrabold shadow-lg transition-transform duration-150 group-hover:scale-115',
                    isPulsing ? 'animate-pop' : '',
                    h.kind === 'action' ? 'rounded-lg' : 'rounded-full',
                    fb === 'correct'
                      ? 'bg-[#16A34A] text-white ring-4 ring-green-300/75 scale-115'
                      : fb === 'wrong'
                        ? 'bg-[#DC2626] text-white ring-4 ring-red-300/75'
                        : isSelected
                          ? h.kind === 'action'
                            ? 'bg-[var(--color-accent)] text-[var(--on-accent)] ring-4 ring-orange-200 scale-115'
                            : 'bg-[var(--color-primary)] text-[var(--on-primary)] ring-4 ring-teal-200 scale-115'
                          : isMastered
                            ? 'bg-[#15803D] text-white ring-2 ring-white'
                            : h.kind === 'action'
                              ? 'bg-[var(--color-accent)]/95 text-[var(--on-accent)] ring-2 ring-white'
                              : 'bg-[var(--color-primary)]/95 text-[var(--on-primary)] ring-2 ring-white',
                  ].join(' ')}
                >
                  {isMastered && !isSelected && !blindMode ? (
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  ) : (
                    h.badge
                  )}
                </span>

                {/* Crisp Floating Word Plaque (edge-safe on all 4 sides) */}
                {!blindMode && (isSelected || hoveredId === h.id) && (!hideEnglish || showChinese) && (
                  <span
                    style={{
                      left: nearLeft
                        ? '4%'
                        : nearRight
                          ? '96%'
                          : `${Number(Math.min(82, Math.max(18, badgeLeftInBox)).toFixed(3))}%`,
                      top: nearTop
                        ? `${Number(Math.min(98, badgeTopInBox + 42).toFixed(3))}%`
                        : `${Number(Math.max(4, badgeTopInBox - 34).toFixed(3))}%`,
                    }}
                    className={[
                      'pointer-events-none absolute z-20 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-3 py-1.5 text-left shadow-xl backdrop-blur-sm',
                      nearLeft ? 'translate-x-0' : nearRight ? '-translate-x-full' : '-translate-x-1/2',
                      nearTop ? 'translate-y-2' : '-translate-y-full',
                    ].join(' ')}
                  >
                    {!hideEnglish && (
                      <span className="block text-xs font-bold text-[var(--text-primary)]">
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

          {/* Subtle Studio Specular Rim-Light Glint & Day/Golden/Night Optical Vignette */}
          {glint.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                background: `radial-gradient(420px circle at ${glint.x}% ${glint.y}%, rgba(255,252,240,0.16), transparent 65%)`,
              }}
            />
          )}
          {lightingMood === 'golden' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(125deg, rgba(251,191,36,0.18) 0%, rgba(249,115,22,0.06) 45%, rgba(15,23,42,0.12) 100%)',
              }}
            />
          )}
          {lightingMood === 'night' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(254,240,138,0.12) 0%, rgba(15,23,42,0.34) 70%, rgba(2,6,23,0.52) 100%)',
              }}
            />
          )}
        </div>

        {/* Minimal Floating Top-Right Glass Pill (Lighting Timeline + Zoom + Spotlight) */}
        {!compact && (
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-full border border-[#E6E0D4] bg-white/95 px-2 py-1 text-[11px] text-[#161B22] shadow-md backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100">
            {toolbarActions}
            <button
              type="button"
              onClick={cycleLighting}
              data-testid="lighting-mood-btn"
              title={
                locale === 'zh-TW'
                  ? '切換光影氛圍：清晨日光 / 午後暖陽 / 深夜檯燈'
                  : '切换光影氛围：清晨日光 / 午后暖阳 / 深夜台灯'
              }
              className={[
                'inline-flex h-7 items-center gap-1 rounded-full px-2 font-semibold transition cursor-pointer',
                lightingMood === 'day'
                  ? 'text-[#525B68] hover:text-[#161B22] dark:text-slate-300'
                  : lightingMood === 'golden'
                    ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                    : 'bg-indigo-900 text-amber-200',
              ].join(' ')}
            >
              {lightingMood === 'day' ? (
                <Sun className="h-3.5 w-3.5 text-amber-500" />
              ) : lightingMood === 'golden' ? (
                <Sunset className="h-3.5 w-3.5 text-orange-500" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-amber-300" />
              )}
              <span className="hidden sm:inline">
                {lightingMood === 'day'
                  ? locale === 'zh-TW' ? '日光' : '日光'
                  : lightingMood === 'golden'
                    ? locale === 'zh-TW' ? '暖陽' : '暖阳'
                    : locale === 'zh-TW' ? '夜燈' : '夜灯'}
              </span>
            </button>
            {!blindMode && (
              <button
                type="button"
                aria-pressed={spotlightEnabled}
                onClick={() => setSpotlightEnabled((v) => !v)}
                title={locale === 'zh-TW' ? '聚光燈聚焦模式' : '聚光灯聚焦模式'}
                className={[
                  'inline-flex h-7 items-center gap-1 rounded-full px-2 font-semibold transition cursor-pointer',
                  spotlightEnabled
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[#525B68] hover:text-[#161B22] dark:text-slate-300 dark:hover:text-white',
                ].join(' ')}
              >
                <Focus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{locale === 'zh-TW' ? '聚光' : '聚光'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => cycleZoom(-0.35)}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#161B22] hover:bg-black/5 disabled:opacity-35 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono-code min-w-[36px] text-center text-[10px] font-bold text-[#525B68] dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => cycleZoom(0.35)}
              disabled={zoom >= 1.75}
              aria-label="Zoom in"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#161B22] hover:bg-black/5 disabled:opacity-35 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#161B22] hover:bg-black/5 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
