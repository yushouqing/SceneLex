'use client';

import { useEffect, useRef, useState } from 'react';
import { X, Eye, EyeOff, Volume2, Play, Square, Monitor } from 'lucide-react';
import { LivingSceneCanvas } from './LivingSceneCanvas';
import { speakText } from '@/lib/speech';
import { playTapTone } from '@/lib/sound-fx';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

interface ClassroomProjectorOverlayProps {
  scene: SceneData;
  topicVisual?: TopicVisualMetadata | null;
  locale: Locale;
  masteredIds: Set<string>;
  onClose: () => void;
}

/**
 * Fullscreen Classroom Projector / Interactive Whiteboard Mode.
 * Designed so English teachers & parents can project any of the 168 scenes on
 * a smartboard/TV, toggle English/Chinese masks independently, and tap to read aloud!
 */
export function ClassroomProjectorOverlay({
  scene,
  topicVisual,
  locale,
  masteredIds,
  onClose,
}: ClassroomProjectorOverlayProps) {
  const isTW = locale === 'zh-TW';
  const [selectedId, setSelectedId] = useState<string | null>(scene.hotspots[0]?.id ?? null);
  const [showEnglish, setShowEnglish] = useState(true);
  const [showChinese, setShowChinese] = useState(true);
  const [autoPlaying, setAutoPlaying] = useState(false);

  const selected = scene.hotspots.find((h) => h.id === selectedId) ?? scene.hotspots[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const autoIdxRef = useRef(0);

  useEffect(() => {
    if (!autoPlaying) return;
    const startIdx = scene.hotspots.findIndex((h) => h.id === selectedId);
    autoIdxRef.current = startIdx >= 0 ? startIdx : 0;
    const timer = setInterval(() => {
      const nextIdx = autoIdxRef.current + 1;
      if (nextIdx >= scene.hotspots.length) {
        setAutoPlaying(false);
        return;
      }
      autoIdxRef.current = nextIdx;
      const next = scene.hotspots[nextIdx];
      if (next) {
        setSelectedId(next.id);
        speakText(next.vocab.word);
      }
    }, 2600);
    return () => clearInterval(timer);
    // Intentionally omit selectedId so interval doesn't tear down on each step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaying, scene.hotspots]);

  const handleSelect = (h: Hotspot) => {
    setAutoPlaying(false);
    setSelectedId(h.id);
    playTapTone();
    speakText(h.vocab.word);
  };

  return (
    <div
      data-testid="classroom-projector-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={isTW ? '教師課堂白板模式' : '教师课堂白板模式'}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950 p-3 text-white sm:p-5"
    >
      {/* Top Projector Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono-code text-xs font-bold text-white"
            style={{ backgroundColor: scene.accentColor }}
          >
            <Monitor className="h-3.5 w-3.5" />
            {scene.topicCode}
          </span>
          <h2 className="font-display text-lg font-bold sm:text-xl">
            {scene.title.en} · {isTW ? scene.title.zhTW : scene.title.zhCN}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowEnglish((v) => !v)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-800 px-3 font-semibold hover:bg-slate-700 cursor-pointer"
          >
            {showEnglish ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showEnglish ? (isTW ? '遮蔽英文' : '遮蔽英文') : isTW ? '顯示英文' : '显示英文'}
          </button>
          <button
            type="button"
            onClick={() => setShowChinese((v) => !v)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-800 px-3 font-semibold hover:bg-slate-700 cursor-pointer"
          >
            {showChinese ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showChinese ? (isTW ? '遮蔽中文' : '遮蔽中文') : isTW ? '顯示中文' : '显示中文'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (!autoPlaying && selected) speakText(selected.vocab.word);
              setAutoPlaying((v) => !v);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 font-bold hover:bg-teal-500 cursor-pointer"
          >
            {autoPlaying ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {autoPlaying ? (isTW ? '停止帶讀' : '停止带读') : isTW ? '全班跟讀' : '全班跟读'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-rose-600 px-3 font-bold hover:bg-rose-500 cursor-pointer"
          >
            <X className="h-4 w-4" />
            ESC
          </button>
        </div>
      </div>

      {/* Main Full-Viewport Canvas + Big Bottom Spotlight Banner */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-3 overflow-auto">
        <LivingSceneCanvas
          scene={scene}
          topicVisual={topicVisual}
          selectedId={selectedId}
          masteredIds={masteredIds}
          blindMode={false}
          showChinese={showChinese}
          hideEnglish={!showEnglish}
          locale={locale}
          onSelectHotspot={handleSelect}
        />

        {selected && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 px-5 py-3.5 border border-slate-700">
            <div className="flex flex-wrap items-baseline gap-3">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono-code text-sm font-bold text-white"
                style={{ backgroundColor: selected.kind === 'action' ? '#D97706' : '#0F766E' }}
              >
                {selected.badge}
              </span>
              {showEnglish && (
                <span className="text-2xl font-bold tracking-tight text-white">
                  {selected.vocab.word}
                </span>
              )}
              {showEnglish && (
                <span className="font-mono-code text-sm text-teal-300">{selected.vocab.ipa}</span>
              )}
              {showChinese && (
                <span className="text-xl font-semibold text-amber-300">
                  {isTW ? selected.vocab.zhTW : selected.vocab.zhCN}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakText(selected.vocab.example.en)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-600 px-4 text-xs font-bold text-white hover:bg-teal-500 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {isTW ? '全班朗讀例句' : '全班朗读例句'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
