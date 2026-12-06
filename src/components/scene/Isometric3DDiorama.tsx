'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Box, RotateCcw, Play, Pause, Volume2 } from 'lucide-react';
import { TOPIC_VISUALS } from '@/data/scenes';
import { ConcreteObjectIllustration } from '@/components/illustrations/concrete/ConcreteObjectArt';
import { ActionVignetteIllustration } from '@/components/illustrations/concrete/ActionVignettesArt';
import { resolveConcreteObjectsForTopic } from '@/components/illustrations/concrete/resolver';
import { playTapTone } from '@/lib/sound-fx';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

interface Isometric3DDioramaProps {
  scene: SceneData;
  selectedId: string | null;
  masteredIds: Set<string>;
  showChinese: boolean;
  locale: Locale;
  onSelectHotspot: (hotspot: Hotspot) => void;
}

type CameraPreset = 'iso' | 'front' | 'top' | 'side';

const CAMERA_ANGLES: Record<CameraPreset, { rx: number; rz: number }> = {
  iso: { rx: 56, rz: -34 },
  front: { rx: 34, rz: -6 },
  top: { rx: 14, rz: 0 },
  side: { rx: 58, rz: 24 },
};

/**
 * Interactive Zero-Dependency CSS 3D Isometric Diorama Room (`preserve-3d`).
 * Turns ANY of the 168 scenes (including flagship pilots like Kitchen, Coffee Shop,
 * Airport & Cosmos) into a rotatable 3D spatial miniature stage with drag-to-orbit,
 * preset camera angles, upright Z-extruded concrete objects, and click-to-pronounce!
 */
export function Isometric3DDiorama({
  scene,
  selectedId,
  masteredIds,
  showChinese,
  locale,
  onSelectHotspot,
}: Isometric3DDioramaProps) {
  const isTW = locale === 'zh-TW';
  const [rotX, setRotX] = useState(56);
  const [rotZ, setRotZ] = useState(-34);
  const [autoSpin, setAutoSpin] = useState(false);
  const [preset, setPreset] = useState<CameraPreset>('iso');
  const dragRef = useRef<{ active: boolean; x: number; y: number; rx: number; rz: number }>({
    active: false,
    x: 0,
    y: 0,
    rx: 56,
    rz: -34,
  });

  useEffect(() => {
    if (!autoSpin) return;
    const timer = setInterval(() => {
      setRotZ((z) => (z + 0.7 > 45 ? -45 : z + 0.7));
    }, 40);
    return () => clearInterval(timer);
  }, [autoSpin]);

  const applyPreset = (p: CameraPreset) => {
    setAutoSpin(false);
    setPreset(p);
    setRotX(CAMERA_ANGLES[p].rx);
    setRotZ(CAMERA_ANGLES[p].rz);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setAutoSpin(false);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, rx: rotX, rz: rotZ };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRotZ(Math.max(-68, Math.min(48, dragRef.current.rz + dx * 0.35)));
    setRotX(Math.max(12, Math.min(72, dragRef.current.rx - dy * 0.28)));
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const visual = TOPIC_VISUALS[scene.id];
  const objectHotspots = scene.hotspots.filter((h) => h.kind === 'object').slice(0, 8);
  const actionHotspots = scene.hotspots.filter((h) => h.kind === 'action').slice(0, 4);

  // Derive concrete subjects cleanly for both topic scenes and the 12 flagship scenes
  const derivedSubjects =
    visual?.objectSubjects ??
    resolveConcreteObjectsForTopic(
      objectHotspots.map((h) => ({
        word: h.vocab.word,
        ipa: h.vocab.ipa,
        zhCN: h.vocab.zhCN,
        zhTW: h.vocab.zhTW,
        partOfSpeech: h.vocab.partOfSpeech,
        tags: h.vocab.tags,
        collocation: h.vocab.collocation,
        example: h.vocab.example,
        motif: 'study-books',
      }))
    );

  const isSpace = scene.slug === 'the-universe-astronomy';
  const floorBg = isSpace
    ? 'radial-gradient(circle at 50% 50%, #1E3A8A 0%, #0F172A 75%)'
    : 'linear-gradient(135deg, #FEF9C3 0%, #E0F2FE 55%, #DCFCE7 100%)';

  return (
    <div
      data-testid="isometric-3d-diorama"
      className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm"
    >
      {/* 3D Camera Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
          <Box className="h-4 w-4" />
          <span>{isTW ? '3D 等軸立體實景屋（拖曳旋轉角度 · 點擊立體物件發音）' : '3D 等轴立体实景屋（拖拽旋转角度 · 点击立体物件发音）'}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['iso', isTW ? '等軸立體' : '等轴立体'],
              ['front', isTW ? '平視立面' : '平视立面'],
              ['top', isTW ? '俯瞰地圖' : '俯瞰地图'],
              ['side', isTW ? '側角環視' : '侧角环视'],
            ] as Array<[CameraPreset, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => applyPreset(id)}
              className={[
                'min-h-[32px] rounded-lg px-2.5 text-[11px] font-semibold transition cursor-pointer',
                preset === id && !autoSpin
                  ? 'bg-[var(--color-primary)] text-[var(--on-primary)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              {label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={[
              'inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold transition cursor-pointer',
              autoSpin
                ? 'bg-[var(--color-accent)] text-[var(--on-accent)]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-primary)]',
            ].join(' ')}
          >
            {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {isTW ? '環繞' : '环绕'}
          </button>

          <button
            type="button"
            onClick={() => applyPreset('iso')}
            aria-label="Reset 3D camera"
            className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 3D Interactive Stage Viewport */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="perspective-1200 relative flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] active:cursor-grabbing sm:h-[490px]"
        style={{
          background: isSpace
            ? 'radial-gradient(circle at 50% 35%, #1E1B4B 0%, #020617 90%)'
            : 'radial-gradient(circle at 50% 25%, #F0F9FF 0%, #E2E8F0 95%)',
        }}
      >
        {/* 3D Rotatable Isometric Room Slab */}
        <div
          className="preserve-3d relative h-[320px] w-[460px] transition-transform duration-150 ease-out sm:h-[340px] sm:w-[540px]"
          style={{
            transform: `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
          }}
        >
          {/* Architectural Floor Platform with 3D Extruded Base */}
          <div
            className="absolute inset-0 rounded-2xl border-[3px] border-slate-800 shadow-2xl"
            style={{
              background: floorBg,
              boxShadow: '0 28px 46px rgba(15, 23, 42, 0.35)',
            }}
          />

          {/* 3D Back Architectural Wall (extruded vertically along Z) */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-0 h-[110px] origin-top rounded-t-2xl border-2 border-slate-800/80"
            style={{
              transform: 'rotateX(-90deg)',
              background: isSpace
                ? 'linear-gradient(180deg, #0F172A 0%, #312E81 100%)'
                : `linear-gradient(180deg, #FFFFFF 0%, ${scene.accentColor}22 100%)`,
            }}
          >
            <div className="flex h-full items-center justify-between px-6">
              <span
                className="rounded-lg px-2.5 py-1 font-mono-code text-xs font-bold text-white shadow"
                style={{ backgroundColor: scene.accentColor }}
              >
                {scene.topicCode} · 3D DIORAMA
              </span>
              <span className="text-xs font-bold opacity-70" style={{ color: isSpace ? '#E0F2FE' : '#1E293B' }}>
                {scene.title.en}
              </span>
            </div>
          </div>

          {/* 3D Left Architectural Side Wall */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 top-0 w-[110px] origin-left rounded-l-2xl border-2 border-slate-800/70"
            style={{
              transform: 'rotateY(90deg)',
              background: isSpace
                ? 'linear-gradient(90deg, #1E1B4B 0%, #0F172A 100%)'
                : `linear-gradient(90deg, ${scene.accentColor}28 0%, #F8FAFC 100%)`,
            }}
          />

          {/* 8 Upright Z-Extruded Concrete 3D Objects standing on the room floor */}
          <div className="preserve-3d absolute inset-4 grid grid-cols-4 grid-rows-2 gap-3">
            {objectHotspots.map((h, idx) => {
              const isSelected = selectedId === h.id;
              const isMastered = masteredIds.has(h.vocab.id);
              const subject = derivedSubjects[idx] ?? 'book-stack';
              const meaning = isTW ? h.vocab.zhTW : h.vocab.zhCN;

              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    playTapTone();
                    onSelectHotspot(h);
                  }}
                  style={{
                    transform: `translateZ(${isSelected ? 46 : 20}px)`,
                  }}
                  className={[
                    'preserve-3d group relative flex flex-col items-center justify-center rounded-xl border-2 p-1.5 transition-all duration-200 cursor-pointer',
                    isSelected
                      ? 'border-[var(--color-primary)] bg-white shadow-xl ring-4 ring-teal-300/60'
                      : isMastered
                        ? 'border-green-600 bg-white/95 shadow-md'
                        : 'border-slate-700/80 bg-white/90 shadow-md hover:border-[var(--color-primary)]',
                  ].join(' ')}
                >
                  {/* Upright Standing Concrete Pop-Up Standee */}
                  <div
                    className="h-[74px] w-[92px] transition-transform duration-200 group-hover:scale-110"
                    style={{
                      transform: 'rotateX(-34deg) translateY(-6px)',
                    }}
                  >
                    <svg viewBox="0 0 200 160" className="h-full w-full drop-shadow-md" aria-hidden="true">
                      <ConcreteObjectIllustration subject={subject} accent={scene.accentColor} />
                    </svg>
                  </div>
                  <div className="mt-0.5 flex max-w-full items-center gap-1 text-[10px] font-bold text-slate-900">
                    <span
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] text-white"
                      style={{ backgroundColor: isMastered ? '#15803D' : scene.accentColor }}
                    >
                      {h.badge}
                    </span>
                    <span className="truncate">{h.vocab.word}</span>
                  </div>
                  {showChinese && (
                    <span className="max-w-full truncate text-[9px] text-slate-500">{meaning}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 4 Action Triggers inside 3D Mode */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {actionHotspots.map((h, idx) => {
          const isSelected = selectedId === h.id;
          const actionKey = visual?.actionSubjects[idx] ?? 'act-check';
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => {
                playTapTone();
                onSelectHotspot(h);
              }}
              className={[
                'flex items-center gap-2 rounded-xl border p-2 text-left transition cursor-pointer',
                isSelected
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] hover:border-[var(--color-accent)]',
              ].join(' ')}
            >
              <svg viewBox="0 0 224 104" className="h-9 w-14 shrink-0 rounded-lg bg-amber-50" aria-hidden="true">
                <ActionVignetteIllustration action={actionKey} accent={scene.accentColor} />
              </svg>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-xs font-bold text-[var(--text-primary)]">
                  <span className="rounded bg-[var(--color-accent)] px-1 text-[10px] text-white">{h.badge}</span>
                  <span className="truncate">{h.vocab.word}</span>
                </div>
                {showChinese && (
                  <div className="truncate text-[11px] text-[var(--text-muted)]">
                    {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                  </div>
                )}
              </div>
              <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
