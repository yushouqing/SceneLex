'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  EyeOff,
  PenTool,
  BookOpen,
  Eye,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Play,
  Square,
  Layers,
  Keyboard,
  Box,
  Printer,
  Monitor,
  Rocket,
} from 'lucide-react';
import { LivingSceneCanvas } from './LivingSceneCanvas';
import { Isometric3DDiorama } from './Isometric3DDiorama';
import { VocabDetailCard } from './VocabDetailCard';
import { BlindRecallPanel, type BlindRecallVariant } from './BlindRecallPanel';
import { SentenceGrammarLab } from './SentenceGrammarLab';
import { StoryDialogueLab } from './StoryDialogueLab';
import { DictationShadowingLab } from './DictationShadowingLab';
import { PrintableStudySheet } from './PrintableStudySheet';
import { ClassroomProjectorOverlay } from './ClassroomProjectorOverlay';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import {
  playCelebrationFanfare,
  playCorrectChime,
  playTapTone,
  playWrongBuzz,
} from '@/lib/sound-fx';
import { SCENES } from '@/data/scenes';
import { getUnitById } from '@/data/units';
import type { Hotspot, SceneData } from '@/types/scenelex';

type StudioMode = 'explore' | 'blind' | 'sentence' | 'story' | 'dictation';

export function SceneStudioClient({ scene }: { scene: SceneData }) {
  const {
    state,
    locale,
    soundEnabled,
    masteredSet,
    markMastered,
    addToReview,
    recordMistake,
    toggleSound,
  } = useAppState();
  const isTW = locale === 'zh-TW';

  const [mode, setMode] = useState<StudioMode>('explore');
  const [selectedId, setSelectedId] = useState<string>(scene.hotspots[0]?.id ?? '');
  const [showChinese, setShowChinese] = useState<boolean>(true);
  const [view3D, setView3D] = useState<boolean>(false);
  const [showPrintSheet, setShowPrintSheet] = useState<boolean>(false);
  const [showProjector, setShowProjector] = useState<boolean>(false);

  // 5-Minute Guided Flow completion tracker
  const [completedSteps, setCompletedSteps] = useState<Set<StudioMode>>(() => new Set());
  const markStepDone = useCallback((step: StudioMode) => {
    setCompletedSteps((prev) => {
      if (prev.has(step)) return prev;
      const next = new Set(prev);
      next.add(step);
      return next;
    });
  }, []);

  // Blind Recall game state (supports Classic / Audio-Only / Silhouette!)
  const [blindVariant, setBlindVariant] = useState<BlindRecallVariant>('standard');
  const [blindQueue, setBlindQueue] = useState<Hotspot[]>(() => [...scene.hotspots]);
  const [blindIdx, setBlindIdx] = useState(0);
  const [blindScore, setBlindScore] = useState(0);
  const [blindCombo, setBlindCombo] = useState(0);
  const [blindFeedback, setBlindFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [revealedSilhouettes, setRevealedSilhouettes] = useState<Set<string>>(() => new Set());
  const [blindFinished, setBlindFinished] = useState(false);

  // Anti-double-click guard for Blind Recall transitions
  const advancingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Audio Auto-Tour ("全图跟读漫游")
  const [isAutoTour, setIsAutoTour] = useState(false);
  const autoTourTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoTourIndexRef = useRef(0);

  const selectedHotspot = scene.hotspots.find((h) => h.id === selectedId) ?? scene.hotspots[0];
  const currentBlindTarget = !blindFinished ? blindQueue[blindIdx] ?? null : null;

  const stopAutoTour = useCallback(() => {
    if (autoTourTimerRef.current) {
      clearInterval(autoTourTimerRef.current);
      autoTourTimerRef.current = null;
    }
    setIsAutoTour(false);
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    advancingRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
      if (autoTourTimerRef.current) {
        clearInterval(autoTourTimerRef.current);
        autoTourTimerRef.current = null;
      }
    };
  }, [clearPendingTimer]);

  const toggleAutoTour = useCallback(() => {
    if (isAutoTour) {
      stopAutoTour();
      return;
    }
    if (scene.hotspots.length === 0) return;
    clearPendingTimer();
    setView3D(false);
    setMode('explore');
    const currentIdx = scene.hotspots.findIndex((h) => h.id === selectedId);
    const startIdx = currentIdx >= 0 ? currentIdx : 0;
    autoTourIndexRef.current = startIdx;
    const first = scene.hotspots[startIdx];
    if (first) {
      setSelectedId(first.id);
      speakText(first.vocab.word);
    }
    setIsAutoTour(true);
    autoTourTimerRef.current = setInterval(() => {
      const next = autoTourIndexRef.current + 1;
      if (next >= scene.hotspots.length) {
        stopAutoTour();
        markStepDone('explore');
        playCelebrationFanfare();
        return;
      }
      autoTourIndexRef.current = next;
      const item = scene.hotspots[next];
      if (item) {
        setSelectedId(item.id);
        speakText(item.vocab.word);
      }
    }, 2400);
  }, [isAutoTour, stopAutoTour, clearPendingTimer, scene.hotspots, selectedId, markStepDone]);

  const startBlindRound = useCallback(
    (nextVariant?: BlindRecallVariant) => {
      clearPendingTimer();
      const v = nextVariant ?? blindVariant;
      setBlindQueue([...scene.hotspots]);
      setBlindIdx(0);
      setBlindScore(0);
      setBlindCombo(0);
      setBlindFeedback(null);
      setFeedbackMap({});
      setRevealedSilhouettes(new Set());
      setBlindFinished(false);
      if (v === 'audio-only' && scene.hotspots[0]) {
        speakText(scene.hotspots[0].vocab.word, { rate: 0.92 });
      }
    },
    [scene.hotspots, clearPendingTimer, blindVariant]
  );

  const advanceBlindQuestion = useCallback(
    (nextIndex: number) => {
      if (nextIndex >= blindQueue.length) {
        setBlindFinished(true);
        markStepDone('blind');
        playCelebrationFanfare();
      } else {
        setBlindIdx(nextIndex);
        if (blindVariant === 'audio-only' && blindQueue[nextIndex]) {
          speakText(blindQueue[nextIndex].vocab.word, { rate: 0.92 });
        }
      }
      setFeedbackMap({});
      advancingRef.current = false;
    },
    [blindQueue, blindVariant, markStepDone]
  );

  const handleSelectHotspot = useCallback(
    (hotspot: Hotspot) => {
      if (mode === 'blind') {
        if (blindFinished || !currentBlindTarget || advancingRef.current) return;

        if (hotspot.id === currentBlindTarget.id) {
          advancingRef.current = true;
          const nextCombo = blindCombo + 1;
          setBlindScore((s) => s + 1);
          setBlindCombo(nextCombo);
          setFeedbackMap({ [hotspot.id]: 'correct' });
          setRevealedSilhouettes((prev) => {
            const next = new Set(prev);
            next.add(hotspot.id);
            return next;
          });
          setBlindFeedback({
            ok: true,
            message: isTW
              ? `答對了！${hotspot.vocab.word}（${hotspot.vocab.zhTW}）`
              : `答对了！${hotspot.vocab.word}（${hotspot.vocab.zhCN}）`,
          });
          playCorrectChime(nextCombo);
          markMastered(hotspot.vocab.id, scene.slug);
          speakText(hotspot.vocab.word);
          const nextIdx = blindIdx + 1;
          timerRef.current = setTimeout(() => advanceBlindQuestion(nextIdx), 450);
        } else {
          setBlindCombo(0);
          setFeedbackMap({ [hotspot.id]: 'wrong' });
          playWrongBuzz();
          recordMistake(currentBlindTarget.vocab.id);
          setBlindFeedback({
            ok: false,
            message: isTW
              ? `那是「${hotspot.vocab.word}」，請再找找目標位置`
              : `那是「${hotspot.vocab.word}」，请再找找目标位置`,
          });
        }
        return;
      }

      stopAutoTour();
      playTapTone();
      setSelectedId(hotspot.id);
      speakText(hotspot.vocab.word);
    },
    [
      mode,
      blindFinished,
      currentBlindTarget,
      blindCombo,
      isTW,
      markMastered,
      scene.slug,
      blindIdx,
      advanceBlindQuestion,
      recordMistake,
      stopAutoTour,
    ]
  );

  const handleSkipBlind = useCallback(() => {
    if (!currentBlindTarget || advancingRef.current) return;
    advancingRef.current = true;
    recordMistake(currentBlindTarget.vocab.id);
    setBlindCombo(0);
    setFeedbackMap({ [currentBlindTarget.id]: 'correct' });
    setRevealedSilhouettes((prev) => {
      const next = new Set(prev);
      next.add(currentBlindTarget.id);
      return next;
    });
    setBlindFeedback({
      ok: false,
      message: isTW
        ? `正確位置已高亮：${currentBlindTarget.badge}. ${currentBlindTarget.vocab.word}`
        : `正确位置已高亮：${currentBlindTarget.badge}. ${currentBlindTarget.vocab.word}`,
    });
    const nextIdx = blindIdx + 1;
    timerRef.current = setTimeout(() => advanceBlindQuestion(nextIdx), 600);
  }, [currentBlindTarget, recordMistake, isTW, blindIdx, advanceBlindQuestion]);

  // Global keyboard shortcuts on the scene studio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        stopAutoTour();
        setView3D(false);
        if (mode === 'blind') {
          clearPendingTimer();
          setMode('explore');
        } else {
          startBlindRound();
          setMode('blind');
        }
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setShowChinese((v) => !v);
      } else if (e.key === ' ' && mode === 'explore' && selectedHotspot) {
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
          return;
        }
        e.preventDefault();
        speakText(selectedHotspot.vocab.word);
      } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && mode === 'explore') {
        e.preventDefault();
        const idx = scene.hotspots.findIndex((h) => h.id === selectedId);
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + delta + scene.hotspots.length) % scene.hotspots.length;
        const nextHotspot = scene.hotspots[nextIdx];
        if (nextHotspot) {
          setSelectedId(nextHotspot.id);
          speakText(nextHotspot.vocab.word);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, selectedHotspot, selectedId, scene.hotspots, startBlindRound, clearPendingTimer, stopAutoTour]);

  const currentSceneIndex = SCENES.findIndex((s) => s.slug === scene.slug);
  const prevScene = currentSceneIndex > 0 ? SCENES[currentSceneIndex - 1] : null;
  const nextScene =
    currentSceneIndex >= 0 && currentSceneIndex < SCENES.length - 1
      ? SCENES[currentSceneIndex + 1]
      : null;
  const parentUnit = getUnitById(scene.unitId);

  const masteredInScene = scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length;

  const tabs: Array<{ id: StudioMode; label: string; shortLabel: string; icon: typeof Compass }> = [
    { id: 'explore', label: isTW ? '1. 探索點讀' : '1. 探索点读', shortLabel: isTW ? '① 漫遊' : '① 漫游', icon: Compass },
    { id: 'blind', label: isTW ? '2. 盲測找物' : '2. 盲测找物', shortLabel: isTW ? '② 盲測' : '② 盲测', icon: EyeOff },
    { id: 'sentence', label: isTW ? '3. 拼句微語法' : '3. 拼句微语法', shortLabel: isTW ? '③ 語法' : '③ 语法', icon: PenTool },
    { id: 'story', label: isTW ? '4. 故事與對話' : '4. 故事与对话', shortLabel: isTW ? '④ 對話' : '④ 对话', icon: BookOpen },
    { id: 'dictation', label: isTW ? '5. 聽寫與跟讀' : '5. 听写与跟读', shortLabel: isTW ? '⑤ 聽寫' : '⑤ 听写', icon: Keyboard },
  ];

  const switchMode = (nextMode: StudioMode) => {
    clearPendingTimer();
    stopAutoTour();
    if (nextMode === 'blind') {
      setView3D(false);
      startBlindRound();
    }
    if (nextMode === 'sentence') markStepDone('sentence');
    if (nextMode === 'story') markStepDone('story');
    setMode(nextMode);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Unit Accent Top Bar & Breadcrumb */}
      <div className="mb-5 h-1.5 w-full rounded-full" style={{ backgroundColor: scene.accentColor }} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--text-muted)]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--color-primary)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {isTW ? '12 領域全景地圖' : '12 领域全景地图'}
            </Link>
            {parentUnit && (
              <>
                <span aria-hidden="true">/</span>
                <Link
                  href={`/units/${parentUnit.id}`}
                  className="inline-flex items-center gap-1 hover:text-[var(--color-primary)]"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Unit {parentUnit.number}: {isTW ? parentUnit.zhTW : parentUnit.zhCN}
                </Link>
              </>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
            <span
              className="rounded-md px-2 py-0.5 font-mono-code text-xs font-bold text-white"
              style={{ backgroundColor: scene.accentColor }}
            >
              {scene.topicCode}
            </span>
            <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {scene.title.en}
            </h1>
            <span className="text-lg font-semibold text-[var(--color-primary)]">
              {isTW ? scene.title.zhTW : scene.title.zhCN}
            </span>
          </div>
          <p className="mt-1 max-w-3xl text-sm text-[var(--text-muted)]">
            {isTW ? scene.subtitle.zhTW : scene.subtitle.zhCN}
          </p>
        </div>

        {/* Right Header Actions: Print A4, Projector Mode, Sound Toggle & Mastery */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPrintSheet(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] shadow-sm transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            {isTW ? 'A4 教輔列印' : 'A4 教辅打印'}
          </button>

          <button
            type="button"
            onClick={() => setShowProjector(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] shadow-sm transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            <Monitor className="h-3.5 w-3.5" />
            {isTW ? '課堂白板' : '课堂白板'}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] shadow-sm transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-right shadow-sm">
            <div className="text-[10px] font-medium text-[var(--text-muted)]">
              {isTW ? '本場景掌握' : '本场景掌握'}
            </div>
            <div className="font-mono-code text-base font-bold text-[var(--color-primary)]">
              {masteredInScene} / {scene.hotspots.length}
            </div>
          </div>
        </div>
      </div>

      {/* Guided 5-Minute Micro-Lesson Progress Ribbon */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-xs shadow-sm">
        <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
          <Rocket className="h-4 w-4 shrink-0" />
          <span>{isTW ? '5 分鐘微課通關路徑：' : '5 分钟微课通关路径：'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((t, idx) => {
            const done = completedSteps.has(t.id);
            const active = mode === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => switchMode(t.id)}
                className={[
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer',
                  done
                    ? 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300'
                    : active
                      ? 'bg-[var(--color-primary)] text-[var(--on-primary)]'
                      : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {done && <Check className="h-3 w-3" />}
                <span>{t.shortLabel}</span>
                {idx < tabs.length - 1 && <span className="ml-0.5 opacity-40">→</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5-Mode Tab Bar + Quick Switches */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Learning modes"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-sm"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchMode(tab.id)}
                className={[
                  'inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition cursor-pointer',
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Toggle Interactive 3D Isometric Diorama */}
          {mode !== 'blind' && (
            <button
              type="button"
              aria-pressed={view3D}
              onClick={() => {
                stopAutoTour();
                setView3D((v) => !v);
              }}
              className={[
                'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 font-bold transition cursor-pointer',
                view3D
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'border border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300',
              ].join(' ')}
            >
              <Box className="h-4 w-4" />
              {view3D ? (isTW ? '返回 2.5D 實景' : '返回 2.5D 实景') : isTW ? '3D 立體實景' : '3D 立体实景'}
            </button>
          )}

          <button
            type="button"
            aria-pressed={isAutoTour}
            onClick={toggleAutoTour}
            className={[
              'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 font-semibold transition cursor-pointer',
              isAutoTour
                ? 'bg-[var(--color-accent)] text-[var(--on-accent)] shadow-sm'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
            ].join(' ')}
          >
            {isAutoTour ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isAutoTour
              ? isTW
                ? '停止漫遊跟讀'
                : '停止漫游跟读'
              : isTW
                ? '全圖跟讀漫遊'
                : '全图跟读漫游'}
          </button>

          <button
            type="button"
            onClick={() => setShowChinese((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 font-medium text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
          >
            {showChinese ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showChinese
              ? isTW
                ? '隱藏中文 (H)'
                : '隐藏中文 (H)'
              : isTW
                ? '顯示中文 (H)'
                : '显示中文 (H)'}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 2.5D Interactive Living Canvas OR 3D Isometric Diorama */}
        <div className="lg:col-span-7 xl:col-span-8">
          {view3D && mode !== 'blind' ? (
            <Isometric3DDiorama
              scene={scene}
              selectedId={selectedId}
              masteredIds={masteredSet}
              showChinese={showChinese}
              locale={locale}
              onSelectHotspot={handleSelectHotspot}
            />
          ) : (
            <LivingSceneCanvas
              scene={scene}
              selectedId={mode === 'blind' ? null : selectedId}
              masteredIds={masteredSet}
              blindMode={mode === 'blind'}
              silhouetteMode={mode === 'blind' && blindVariant === 'silhouette'}
              revealedIds={revealedSilhouettes}
              showChinese={showChinese}
              locale={locale}
              feedbackMap={mode === 'blind' ? feedbackMap : undefined}
              onSelectHotspot={handleSelectHotspot}
            />
          )}

          {/* Bottom Differentiated Exercise Band: More Vocabulary */}
          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              <Sparkles className="h-4 w-4" />
              {isTW ? '拓展詞彙帶 More Vocabulary ✦' : '页底拓展词汇带 More Vocabulary ✦'}
            </div>
            <div
              className={[
                'mt-3 grid grid-cols-1 gap-3',
                scene.moreVocabulary.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3',
              ].join(' ')}
            >
              {scene.moreVocabulary.map((item) => (
                <div key={item.term} className="rounded-xl bg-[var(--bg-muted)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text-primary)]">{item.term}</span>
                    <button
                      type="button"
                      onClick={() => speakText(item.term)}
                      aria-label={`Speak ${item.term}`}
                      className="text-[var(--color-primary)] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {isTW ? item.definition.zhTW : item.definition.zhCN}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Mode-Specific Panel */}
        <div className="space-y-4 lg:col-span-5 xl:col-span-4">
          {mode === 'explore' && selectedHotspot && (
            <>
              <VocabDetailCard
                hotspot={selectedHotspot}
                locale={locale}
                showChinese={showChinese}
                isMastered={masteredSet.has(selectedHotspot.vocab.id)}
                isInReview={Boolean(state.cards[selectedHotspot.vocab.id])}
                onMarkMastered={() => {
                  playCorrectChime(3);
                  markMastered(selectedHotspot.vocab.id, scene.slug);
                }}
                onAddToReview={() => {
                  playTapTone();
                  addToReview(selectedHotspot.vocab.id);
                }}
              />

              {/* Compact Dual-Track Word List */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {isTW ? '本頁詞表' : '本页词表'} ({scene.hotspots.length})
                </h3>
                <div className="mt-3 max-h-[320px] space-y-1 overflow-y-auto pr-1">
                  {scene.hotspots.map((h) => {
                    const active = h.id === selectedId;
                    const mastered = masteredSet.has(h.vocab.id);
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => handleSelectHotspot(h)}
                        className={[
                          'flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition cursor-pointer',
                          active
                            ? 'bg-[var(--color-primary-soft)] font-semibold text-[var(--text-primary)]'
                            : 'hover:bg-[var(--bg-muted)] text-[var(--text-primary)]',
                        ].join(' ')}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className={[
                              'inline-flex h-5 w-5 shrink-0 items-center justify-center text-[10px] font-bold text-white',
                              h.kind === 'action' ? 'rounded bg-[var(--color-accent)]' : 'rounded-full bg-[var(--color-primary)]',
                            ].join(' ')}
                          >
                            {h.badge}
                          </span>
                          <span className="truncate">{h.vocab.word}</span>
                        </span>
                        <span className="ml-2 flex shrink-0 items-center gap-1.5 text-[var(--text-muted)]">
                          {showChinese && (
                            <span className="max-w-[96px] truncate">
                              {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                            </span>
                          )}
                          {mastered && <Check className="h-3.5 w-3.5 text-green-600" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {mode === 'blind' && (
            <BlindRecallPanel
              target={currentBlindTarget}
              currentIndex={blindIdx}
              total={blindQueue.length}
              score={blindScore}
              combo={blindCombo}
              variant={blindVariant}
              lastFeedback={blindFeedback}
              finished={blindFinished}
              locale={locale}
              onChangeVariant={(v) => {
                setBlindVariant(v);
                startBlindRound(v);
              }}
              onRestart={() => startBlindRound()}
              onSkip={handleSkipBlind}
            />
          )}

          {mode === 'sentence' && <SentenceGrammarLab scene={scene} locale={locale} />}

          {mode === 'story' && <StoryDialogueLab scene={scene} locale={locale} />}

          {mode === 'dictation' && (
            <DictationShadowingLab
              scene={scene}
              locale={locale}
              onSelectHotspot={(h) => setSelectedId(h.id)}
              onMarkMastered={(id) => markMastered(id, scene.slug)}
              onRecordMistake={recordMistake}
              onComplete={() => markStepDone('dictation')}
            />
          )}
        </div>
      </div>

      {/* Seamless 168-Topic Prev / Next Navigation Footer */}
      <nav
        aria-label="Adjacent learning topics"
        className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2"
      >
        {prevScene ? (
          <Link
            href={`/scenes/${prevScene.slug}`}
            className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition hover:border-[var(--color-primary)] hover:shadow-sm"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                {isTW ? '上一個主題' : '上一个主题'} · {prevScene.topicCode}
              </div>
              <div className="truncate font-bold text-[var(--text-primary)]">
                {prevScene.title.en} · {isTW ? prevScene.title.zhTW : prevScene.title.zhCN}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextScene && (
          <Link
            href={`/scenes/${nextScene.slug}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-right transition hover:border-[var(--color-primary)] hover:shadow-sm"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                {isTW ? '下一個主題' : '下一个主题'} · {nextScene.topicCode}
              </div>
              <div className="truncate font-bold text-[var(--text-primary)]">
                {nextScene.title.en} · {isTW ? nextScene.title.zhTW : nextScene.title.zhCN}
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
          </Link>
        )}
      </nav>

      {/* Printable A4 Study Sheet Studio Modal */}
      {showPrintSheet && (
        <PrintableStudySheet
          scene={scene}
          locale={locale}
          onClose={() => setShowPrintSheet(false)}
        />
      )}

      {/* Fullscreen Classroom Projector / Whiteboard Overlay */}
      {showProjector && (
        <ClassroomProjectorOverlay
          scene={scene}
          locale={locale}
          masteredIds={masteredSet}
          onClose={() => setShowProjector(false)}
        />
      )}
    </div>
  );
}
