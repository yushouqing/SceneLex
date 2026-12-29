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
  Printer,
  Monitor,
  Rocket,
  MoreHorizontal,
  Zap,
  MessageSquare,
  Share2,
} from 'lucide-react';
import { LivingSceneCanvas } from './LivingSceneCanvas';
import { VocabDetailCard } from './VocabDetailCard';
import { BlindRecallPanel, type BlindRecallVariant } from './BlindRecallPanel';
import { SentenceGrammarLab } from './SentenceGrammarLab';
import { StoryDialogueLab } from './StoryDialogueLab';
import { DictationShadowingLab } from './DictationShadowingLab';
import { PrintableStudySheet } from './PrintableStudySheet';
import { ClassroomProjectorOverlay } from './ClassroomProjectorOverlay';
import { FocusSessionOverlay, type AdjacentSceneRef } from './FocusSessionOverlay';
import { ClayQuestBanner } from './ClayQuestBanner';
import { getQuestForScene } from '@/data/quests';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import { shuffleAvoidingSameOrder } from '@/lib/shuffle';
import {
  playCelebrationFanfare,
  playCorrectChime,
  playTapTone,
  playWrongBuzz,
} from '@/lib/sound-fx';
import { withBasePath } from '@/lib/base-path';
import { getUnitById } from '@/data/units';
import { getClayArtworkUrl } from '@/components/illustrations/ClayArtworkMap';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { Hotspot, SceneData } from '@/types/scenelex';

type StudioTab = 'explore' | 'practice' | 'story';
type PracticeSubMode = 'blind' | 'dictation' | 'sentence';

export interface SceneStudioClientProps {
  scene: SceneData;
  topicVisual?: TopicVisualMetadata | null;
  prevScene?: AdjacentSceneRef | null;
  nextScene?: AdjacentSceneRef | null;
}

export function SceneStudioClient({
  scene,
  topicVisual = null,
  prevScene = null,
  nextScene = null,
}: SceneStudioClientProps) {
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

  const [tab, setTab] = useState<StudioTab>('explore');
  const [practiceSub, setPracticeSub] = useState<PracticeSubMode>('blind');
  const [selectedId, setSelectedId] = useState<string>(scene.hotspots[0]?.id ?? '');
  const [showChinese, setShowChinese] = useState<boolean>(true);
  const [showFocusSession, setShowFocusSession] = useState<boolean>(false);
  const [showPrintSheet, setShowPrintSheet] = useState<boolean>(false);
  const [showProjector, setShowProjector] = useState<boolean>(false);
  const [toolboxOpen, setToolboxOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [questActive, setQuestActive] = useState<boolean>(false);
  const [questStepIdx, setQuestStepIdx] = useState<number>(0);
  const [questCompleted, setQuestCompleted] = useState<boolean>(false);
  const [questWrongHint, setQuestWrongHint] = useState<string | null>(null);
  const toolboxRef = useRef<HTMLDivElement | null>(null);

  const sceneQuest = getQuestForScene(scene);

  const isBlindActive = tab === 'practice' && practiceSub === 'blind';
  const hasClayArtwork = Boolean(getClayArtworkUrl(scene.id));

  // Blind Recall game state (Classic / Audio-Only / Silhouette)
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

  // Close toolbox popover on outside click
  useEffect(() => {
    if (!toolboxOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (toolboxRef.current && !toolboxRef.current.contains(e.target as Node)) {
        setToolboxOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [toolboxOpen]);

  const toggleAutoTour = useCallback(() => {
    setToolboxOpen(false);
    if (isAutoTour) {
      stopAutoTour();
      return;
    }
    if (scene.hotspots.length === 0) return;
    clearPendingTimer();
    setTab('explore');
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
  }, [isAutoTour, stopAutoTour, clearPendingTimer, scene.hotspots, selectedId]);

  const startBlindRound = useCallback(
    (nextVariant?: BlindRecallVariant) => {
      clearPendingTimer();
      const v = nextVariant ?? blindVariant;
      const nextQueue = shuffleAvoidingSameOrder(scene.hotspots);
      setBlindQueue(nextQueue);
      setBlindIdx(0);
      setBlindScore(0);
      setBlindCombo(0);
      setBlindFeedback(null);
      setFeedbackMap({});
      setRevealedSilhouettes(new Set());
      setBlindFinished(false);
      if (v === 'audio-only' && nextQueue[0]) {
        speakText(nextQueue[0].vocab.word, { rate: 0.92 });
      }
    },
    [scene.hotspots, clearPendingTimer, blindVariant]
  );

  const advanceBlindQuestion = useCallback(
    (nextIndex: number) => {
      if (nextIndex >= blindQueue.length) {
        setBlindFinished(true);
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
    [blindQueue, blindVariant]
  );

  const startQuest = useCallback(() => {
    stopAutoTour();
    clearPendingTimer();
    setTab('explore');
    setQuestActive(true);
    setQuestStepIdx(0);
    setQuestCompleted(false);
    setQuestWrongHint(null);
    setFeedbackMap({});
    const first = sceneQuest.steps[0];
    if (first) {
      speakText(first.cueEn, { accent: 'en-US', rate: 0.94 });
    }
  }, [stopAutoTour, clearPendingTimer, sceneQuest]);

  const handleSelectHotspot = useCallback(
    (hotspot: Hotspot) => {
      if (questActive && !questCompleted) {
        const expected = sceneQuest.steps[questStepIdx];
        if (expected && hotspot.id === expected.targetHotspotId) {
          setSelectedId(hotspot.id);
          setQuestWrongHint(null);
          setFeedbackMap({ [hotspot.id]: 'correct' });
          playCorrectChime(questStepIdx + 1);
          markMastered(hotspot.vocab.id, scene.slug);
          const nextIdx = questStepIdx + 1;
          if (nextIdx >= sceneQuest.steps.length) {
            setQuestCompleted(true);
            playCelebrationFanfare();
            speakText(hotspot.vocab.word);
          } else {
            setQuestStepIdx(nextIdx);
            const nextStep = sceneQuest.steps[nextIdx];
            setTimeout(() => {
              setFeedbackMap({});
              if (nextStep) speakText(nextStep.cueEn, { accent: 'en-US', rate: 0.94 });
            }, 420);
          }
        } else {
          setFeedbackMap({ [hotspot.id]: 'wrong' });
          playWrongBuzz();
          setQuestWrongHint(
            isTW
              ? `你點了「${hotspot.vocab.word}（${hotspot.vocab.zhTW}）」，再聽聽任務提示找對目標喔！`
              : `你点了「${hotspot.vocab.word}（${hotspot.vocab.zhCN}）」，再听听任务提示找对目标哦！`
          );
        }
        return;
      }

      if (isBlindActive) {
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
      questActive,
      questCompleted,
      sceneQuest,
      questStepIdx,
      isBlindActive,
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

  // Global keyboard shortcuts (disabled when fullscreen overlays are open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showFocusSession || showPrintSheet || showProjector) return;
      if (e.key === 'Escape' && toolboxOpen) {
        setToolboxOpen(false);
        return;
      }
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
        if (isBlindActive) {
          clearPendingTimer();
          setTab('explore');
        } else {
          startBlindRound();
          setPracticeSub('blind');
          setTab('practice');
        }
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setShowChinese((v) => !v);
      } else if (e.key === ' ' && tab === 'explore' && selectedHotspot) {
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
          return;
        }
        e.preventDefault();
        speakText(selectedHotspot.vocab.word);
      } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && tab === 'explore') {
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
  }, [
    showFocusSession,
    showPrintSheet,
    showProjector,
    toolboxOpen,
    isBlindActive,
    tab,
    selectedHotspot,
    selectedId,
    scene.hotspots,
    startBlindRound,
    clearPendingTimer,
    stopAutoTour,
  ]);

  // Teacher Assignment Deep-Link protocol: ?mode=focus|blind|dictation|sentence|story&variant=audio-only|silhouette&hideZh=1
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('hideZh') === '1') {
      setShowChinese(false);
    }
    const modeParam = params.get('mode');
    if (modeParam === 'focus') {
      setShowFocusSession(true);
    } else if (modeParam === 'blind') {
      const v = params.get('variant');
      const nextVar: BlindRecallVariant =
        v === 'audio-only' || v === 'silhouette' ? v : 'standard';
      setBlindVariant(nextVar);
      setPracticeSub('blind');
      setTab('practice');
      startBlindRound(nextVar);
    } else if (modeParam === 'dictation') {
      setPracticeSub('dictation');
      setTab('practice');
    } else if (modeParam === 'sentence') {
      setPracticeSub('sentence');
      setTab('practice');
    } else if (modeParam === 'story') {
      setTab('story');
    }
  }, []);

  const copyAssignmentLink = () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${withBasePath(`/scenes/${scene.slug}`)}?mode=focus&hideZh=1`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const parentUnit = getUnitById(scene.unitId);
  const masteredInScene = scene.hotspots.filter((h) => masteredSet.has(h.vocab.id)).length;

  const switchMainTab = (nextTab: StudioTab) => {
    clearPendingTimer();
    stopAutoTour();
    if (nextTab === 'practice' && practiceSub === 'blind') {
      startBlindRound();
    }
    setTab(nextTab);
  };

  const switchPracticeSub = (nextSub: PracticeSubMode) => {
    clearPendingTimer();
    stopAutoTour();
    setPracticeSub(nextSub);
    if (nextSub === 'blind') {
      startBlindRound();
    }
  };

  const mainTabs: Array<{ id: StudioTab; label: string; icon: typeof Compass }> = [
    { id: 'explore', label: isTW ? '1. 看圖學' : '1. 看图学', icon: Compass },
    { id: 'practice', label: isTW ? '2. 闖關練' : '2. 闯关练', icon: Zap },
    { id: 'story', label: isTW ? '3. 情景說' : '3. 情景说', icon: MessageSquare },
  ];

  const practiceTabs: Array<{ id: PracticeSubMode; label: string; icon: typeof EyeOff }> = [
    { id: 'blind', label: isTW ? '盲測找物' : '盲测找物', icon: EyeOff },
    { id: 'dictation', label: isTW ? '聽寫與跟讀' : '听写与跟读', icon: Keyboard },
    { id: 'sentence', label: isTW ? '拼句微語法' : '拼句微语法', icon: PenTool },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Subtle Editorial Top Accent Line */}
      <div
        className="mb-5 h-1 w-full rounded-full opacity-90"
        style={{ backgroundColor: scene.accentColor }}
      />

      {/* Calm Minimalist Header: Breadcrumb + Title | Primary CTA + Toolbox */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[var(--text-muted)]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--color-primary)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {isTW ? '12 領域地圖' : '12 领域地图'}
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
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-accent)]">
              <Sparkles className="h-3 w-3" />
              {hasClayArtwork
                ? isTW
                  ? '3D 粘土微縮模型'
                  : '3D 粘土微缩模型'
                : isTW
                  ? '3D 粘土微縮實景'
                  : '3D 粘土微缩实景'}
            </span>
          </div>

          <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
            <span
              className="rounded-md px-2 py-0.5 font-mono-code text-xs font-bold text-white"
              style={{ backgroundColor: scene.accentColor }}
            >
              {scene.topicCode}
            </span>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {scene.title.en}
            </h1>
            <span className="text-lg font-semibold text-[var(--color-primary)]">
              {isTW ? scene.title.zhTW : scene.title.zhCN}
            </span>
          </div>
        </div>

        {/* Minimalist Right Controls: Playable Quest + 3-Min CTA + Mastery Pill + Toolbox Drawer */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startQuest}
            data-testid="start-clay-quest-btn"
            className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-amber-400 px-3.5 text-xs font-extrabold text-slate-950 shadow-sm hover:brightness-105 cursor-pointer sm:px-4"
          >
            <span>{sceneQuest.emoji}</span>
            {isTW ? '實景劇情任務' : '实景剧情任务'}
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoTour();
              setQuestActive(false);
              setShowFocusSession(true);
            }}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-4 text-xs font-bold text-white shadow-sm hover:brightness-105 cursor-pointer sm:px-5 sm:text-sm"
          >
            <Rocket className="h-4 w-4" />
            {isTW ? '開始 3 分鐘速通' : '开始 3 分钟速通'}
          </button>

          <div
            title={isTW ? '本場景掌握進度' : '本场景掌握进度'}
            className="hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-center shadow-sm sm:block"
          >
            <div className="font-mono-code text-sm font-bold text-[var(--color-primary)]">
              {masteredInScene}/{scene.hotspots.length}
            </div>
          </div>

          {/* Overflow Teaching-Aid Toolbox Popover */}
          <div ref={toolboxRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={toolboxOpen}
              aria-label={isTW ? '教輔工具箱' : '教辅工具箱'}
              onClick={() => setToolboxOpen((v) => !v)}
              className={[
                'inline-flex h-11 items-center gap-1.5 rounded-2xl border px-3 text-xs font-semibold shadow-sm transition cursor-pointer',
                toolboxOpen
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              <MoreHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">{isTW ? '工具箱' : '工具箱'}</span>
            </button>

            {toolboxOpen && (
              <div
                role="menu"
                aria-label={isTW ? '教輔與顯示工具' : '教辅与显示工具'}
                className="absolute right-0 top-13 z-40 w-56 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={toggleAutoTour}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  {isAutoTour ? (
                    <Square className="h-4 w-4 text-[var(--color-accent)]" />
                  ) : (
                    <Play className="h-4 w-4 text-[var(--color-primary)]" />
                  )}
                  <span>
                    {isAutoTour
                      ? isTW
                        ? '停止漫遊跟讀'
                        : '停止漫游跟读'
                      : isTW
                        ? '全圖跟讀漫遊'
                        : '全图跟读漫游'}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowChinese((v) => !v);
                    setToolboxOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  {showChinese ? (
                    <EyeOff className="h-4 w-4 text-[var(--text-muted)]" />
                  ) : (
                    <Eye className="h-4 w-4 text-[var(--color-primary)]" />
                  )}
                  <span>
                    {showChinese
                      ? isTW
                        ? '隱藏中文釋義 (H)'
                        : '隐藏中文释义 (H)'
                      : isTW
                        ? '顯示中文釋義 (H)'
                        : '显示中文释义 (H)'}
                  </span>
                </button>

                <div className="my-1.5 border-t border-[var(--border-subtle)]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolboxOpen(false);
                    setShowPrintSheet(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  <Printer className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>{isTW ? 'A4 教輔列印工坊' : 'A4 教辅打印工坊'}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolboxOpen(false);
                    setShowProjector(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  <Monitor className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>{isTW ? '課堂全螢幕白板' : '课堂全屏白板'}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={copyAssignmentLink}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Share2 className="h-4 w-4 text-[var(--color-accent)]" />
                  )}
                  <span>
                    {copiedLink
                      ? isTW
                        ? '已複製課堂作業連結 ✓'
                        : '已复制课堂作业链接 ✓'
                      : isTW
                        ? '複製 3 分鐘作業直達連結'
                        : '复制 3 分钟作业直达链接'}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    toggleSound();
                    setToolboxOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4 text-[var(--color-primary)]" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-[var(--text-muted)]" />
                    )}
                    {isTW ? '互動音效' : '互动音效'}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {soundEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Clean 3-Mode Pill Switcher (Minimalist Subtraction!) */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Learning modes"
          className="inline-flex rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 shadow-sm"
        >
          {mainTabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchMainTab(item.id)}
                className={[
                  'inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-xs font-bold transition cursor-pointer sm:text-sm',
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Auto-Tour Status Chip (Only appears when Auto-Tour is running) */}
        {isAutoTour && (
          <button
            type="button"
            aria-pressed="true"
            onClick={stopAutoTour}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 text-xs font-bold text-white shadow-sm cursor-pointer"
          >
            <Square className="h-3 w-3" />
            {isTW ? '正在全圖漫遊跟讀 · 點此停止' : '正在全图漫游跟读 · 点此停止'}
          </button>
        )}
      </div>

      {/* Main Split Gallery Workspace */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Frameless 3D Clay / Living Canvas */}
        <div className="lg:col-span-7 xl:col-span-8">
          {questActive && (
            <ClayQuestBanner
              quest={sceneQuest}
              stepIdx={questStepIdx}
              completed={questCompleted}
              wrongHint={questWrongHint}
              locale={locale}
              onRestart={startQuest}
              onExit={() => {
                setQuestActive(false);
                setFeedbackMap({});
              }}
            />
          )}
          <LivingSceneCanvas
            scene={scene}
            topicVisual={topicVisual}
            selectedId={isBlindActive ? null : selectedId}
            masteredIds={masteredSet}
            blindMode={isBlindActive || (questActive && !questCompleted)}
            silhouetteMode={isBlindActive && blindVariant === 'silhouette'}
            revealedIds={revealedSilhouettes}
            showChinese={showChinese}
            locale={locale}
            feedbackMap={isBlindActive ? feedbackMap : undefined}
            onSelectHotspot={handleSelectHotspot}
          />

          {/* Bottom Differentiated Band: More Vocabulary */}
          <div className="mt-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              <Sparkles className="h-4 w-4" />
              {isTW ? '拓展詞彙帶 More Vocabulary' : '拓展词汇带 More Vocabulary'}
            </div>
            <div
              className={[
                'mt-3 grid grid-cols-1 gap-3',
                scene.moreVocabulary.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3',
              ].join(' ')}
            >
              {scene.moreVocabulary.map((item) => (
                <div key={item.term} className="rounded-2xl bg-[var(--bg-muted)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text-primary)]">{item.term}</span>
                    <button
                      type="button"
                      onClick={() => speakText(item.term)}
                      aria-label={`Speak ${item.term}`}
                      className="text-[var(--color-primary)] hover:scale-110 transition cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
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

        {/* Right: Clean Mode-Specific Panel */}
        <div className="space-y-4 lg:col-span-5 xl:col-span-4">
          {tab === 'explore' && selectedHotspot && (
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
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {isTW ? '本頁詞表' : '本页词表'} ({scene.hotspots.length})
                  </h3>
                  <button
                    type="button"
                    onClick={toggleAutoTour}
                    aria-pressed={isAutoTour}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] cursor-pointer"
                  >
                    {isAutoTour ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    {isAutoTour
                      ? isTW
                        ? '停止漫遊'
                        : '停止漫游'
                      : isTW
                        ? '全圖跟讀漫遊'
                        : '全图跟读漫游'}
                  </button>
                </div>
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

          {tab === 'practice' && (
            <>
              {/* Clean 3-Way Practice Mode Switcher */}
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-sm">
                {practiceTabs.map((pt) => {
                  const Icon = pt.icon;
                  const active = practiceSub === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => switchPracticeSub(pt.id)}
                      className={[
                        'inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl px-2 text-xs font-bold transition cursor-pointer',
                        active
                          ? 'bg-[var(--color-primary)] text-white shadow-sm'
                          : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{pt.label}</span>
                    </button>
                  );
                })}
              </div>

              {practiceSub === 'blind' && (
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

              {practiceSub === 'dictation' && (
                <DictationShadowingLab
                  scene={scene}
                  locale={locale}
                  onSelectHotspot={(h) => setSelectedId(h.id)}
                  onMarkMastered={(id) => markMastered(id, scene.slug)}
                  onRecordMistake={recordMistake}
                />
              )}

              {practiceSub === 'sentence' && <SentenceGrammarLab scene={scene} locale={locale} />}
            </>
          )}

          {tab === 'story' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-primary)]">
                <BookOpen className="h-4 w-4" />
                {isTW ? '真實情境故事與互動角色扮演' : '真实情景故事与互动角色扮演'}
              </div>
              <StoryDialogueLab scene={scene} locale={locale} />
            </div>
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

      {/* Duolingo-Style 3-Minute Zero-Distraction Focus Session */}
      {showFocusSession && (
        <FocusSessionOverlay
          scene={scene}
          topicVisual={topicVisual}
          nextScene={nextScene}
          locale={locale}
          masteredIds={masteredSet}
          streakDays={state.streakDays}
          onMarkMastered={(vocabId) => markMastered(vocabId, scene.slug)}
          onRecordMistake={recordMistake}
          onClose={() => setShowFocusSession(false)}
        />
      )}

      {/* Printable A4 Study Sheet Studio Modal */}
      {showPrintSheet && (
        <PrintableStudySheet
          scene={scene}
          topicVisual={topicVisual}
          locale={locale}
          onClose={() => setShowPrintSheet(false)}
        />
      )}

      {/* Fullscreen Classroom Projector / Whiteboard Overlay */}
      {showProjector && (
        <ClassroomProjectorOverlay
          scene={scene}
          topicVisual={topicVisual}
          locale={locale}
          masteredIds={masteredSet}
          onClose={() => setShowProjector(false)}
        />
      )}
    </div>
  );
}
