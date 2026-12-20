'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  X,
  Volume2,
  ArrowRight,
  Check,
  Sparkles,
  Flame,
  Download,
  Lightbulb,
  Trophy,
  RotateCcw,
} from 'lucide-react';
import { LivingSceneCanvas } from './LivingSceneCanvas';
import { speakText } from '@/lib/speech';
import { getPhonicsBreakdown } from '@/lib/phonics';
import { shuffleAvoidingSameOrder } from '@/lib/shuffle';
import {
  playCelebrationFanfare,
  playCorrectChime,
  playTapTone,
  playWrongBuzz,
} from '@/lib/sound-fx';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

export interface AdjacentSceneRef {
  slug: string;
  topicCode: string;
  title: { en: string; zhCN: string; zhTW: string };
}

export interface FocusSessionOverlayProps {
  scene: SceneData;
  topicVisual?: TopicVisualMetadata | null;
  nextScene: AdjacentSceneRef | null;
  locale: Locale;
  masteredIds: Set<string>;
  streakDays: number;
  onMarkMastered: (vocabId: string) => void;
  onRecordMistake: (vocabId: string) => void;
  onClose: () => void;
}

const BATCH_SIZE = 4;
const MAX_FOCUS_WORDS = 12;

type SessionStage = 'learn' | 'quiz' | 'complete';

function buildShuffledBatches(hotspots: Hotspot[]): Hotspot[][] {
  const pool = shuffleAvoidingSameOrder(hotspots).slice(0, MAX_FOCUS_WORDS);
  const batches: Hotspot[][] = [];
  for (let i = 0; i < pool.length; i += BATCH_SIZE) {
    batches.push(pool.slice(i, i + BATCH_SIZE));
  }
  return batches;
}

/**
 * Pure client-side HTML5 Canvas poster generator (1080x1350 warm archival ivory style).
 * Zero external image taint, works 100% offline & statically.
 */
export function exportFocusPosterPng(params: {
  scene: SceneData;
  locale: Locale;
  totalWords: number;
  accuracyPct: number;
  maxCombo: number;
  streakDays: number;
}): boolean {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const isTW = params.locale === 'zh-TW';
  const sceneZh = isTW ? params.scene.title.zhTW : params.scene.title.zhCN;

  // Warm archival ivory backdrop
  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle top editorial color ribbon
  ctx.fillStyle = params.scene.accentColor || '#0F766E';
  ctx.fillRect(0, 0, 1080, 26);

  // Outer museum frame
  ctx.strokeStyle = '#E6E0D4';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 66, 984, 1218);

  // Brand badge
  ctx.fillStyle = '#0F766E';
  ctx.font = '700 32px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('SCENELEX · 词境', 96, 152);

  ctx.fillStyle = '#C2410C';
  ctx.font = '700 24px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(
    isTW ? '3 分鐘實景心流速通戰績卡' : '3 分钟实景心流速通战绩卡',
    96,
    196
  );

  // Topic pill
  ctx.fillStyle = '#CCFBF1';
  ctx.fillRect(96, 246, 160, 48);
  ctx.fillStyle = '#0F766E';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.fillText(`TOPIC ${params.scene.topicCode}`, 114, 280);

  // Scene Title
  ctx.fillStyle = '#161B22';
  ctx.font = '700 62px Georgia, "Songti SC", serif';
  ctx.fillText(params.scene.title.en.slice(0, 28), 96, 378);

  ctx.fillStyle = '#525B68';
  ctx.font = '600 36px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(sceneZh, 96, 438);

  // Achievement Hero Card
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(96, 496, 888, 300);
  ctx.strokeStyle = '#E6E0D4';
  ctx.lineWidth = 3;
  ctx.strokeRect(96, 496, 888, 300);

  const stats = [
    {
      value: `${params.totalWords}`,
      label: isTW ? '攻克核心詞' : '攻克核心词',
      color: '#0F766E',
      x: 150,
    },
    {
      value: `${params.accuracyPct}%`,
      label: isTW ? '聽音直連準確率' : '听音直连准确率',
      color: '#15803D',
      x: 455,
    },
    {
      value: `${params.maxCombo}x`,
      label: isTW ? '最高心流連擊' : '最高心流连击',
      color: '#C2410C',
      x: 760,
    },
  ];

  for (const st of stats) {
    ctx.fillStyle = st.color;
    ctx.font = '800 72px "JetBrains Mono", monospace';
    ctx.fillText(st.value, st.x, 636);
    ctx.fillStyle = '#525B68';
    ctx.font = '600 26px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(st.label, st.x, 704);
  }

  // Vocabulary showcase preview
  ctx.fillStyle = '#161B22';
  ctx.font = '700 28px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(
    isTW ? '本輪收入長期記憶的實景高頻詞：' : '本轮收入长期记忆的实景高频词：',
    96,
    872
  );

  const previewWords = params.scene.hotspots.slice(0, 8);
  previewWords.forEach((h, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = 96 + col * 454;
    const by = 906 + row * 68;
    ctx.fillStyle = '#F3EFE7';
    ctx.fillRect(bx, by, 434, 52);
    ctx.fillStyle = '#161B22';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(h.vocab.word, bx + 18, by + 35);
    ctx.fillStyle = '#525B68';
    ctx.font = '500 22px "PingFang SC", "Microsoft YaHei", sans-serif';
    const zh = isTW ? h.vocab.zhTW : h.vocab.zhCN;
    ctx.fillText(zh, bx + 245, by + 35);
  });

  // Footer
  ctx.fillStyle = '#525B68';
  ctx.font = '600 24px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif';
  const dateStr = new Date().toISOString().slice(0, 10);
  ctx.fillText(
    `${dateStr}  ·  ${isTW ? `已堅持學習 ${Math.max(1, params.streakDays)} 天` : `已坚持学习 ${Math.max(1, params.streakDays)} 天`}`,
    96,
    1236
  );

  ctx.fillStyle = '#0F766E';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('100% Free · Visual English Atlas', 640, 1236);

  try {
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `scenelex-${params.scene.slug}-poster.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  } catch {
    return false;
  }
}

export function FocusSessionOverlay({
  scene,
  topicVisual,
  nextScene,
  locale,
  masteredIds,
  streakDays,
  onMarkMastered,
  onRecordMistake,
  onClose,
}: FocusSessionOverlayProps) {
  const isTW = locale === 'zh-TW';
  const [batches, setBatches] = useState<Hotspot[][]>(() =>
    buildShuffledBatches(scene.hotspots)
  );
  const totalWords = useMemo(
    () => batches.reduce((sum, b) => sum + b.length, 0),
    [batches]
  );

  const [batchIdx, setBatchIdx] = useState(0);
  const [stage, setStage] = useState<SessionStage>('learn');
  const [learnIdx, setLearnIdx] = useState(0);
  const [seenIds, setSeenIds] = useState<Set<string>>(() =>
    new Set(batches[0]?.[0] ? [batches[0][0].id] : [])
  );

  // Quiz state for current 4-word batch (independently shuffled from learn order)
  const [quizOrder, setQuizOrder] = useState<Hotspot[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [feedbackBanner, setFeedbackBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [correctAttempts, setCorrectAttempts] = useState(0);
  const [posterSaved, setPosterSaved] = useState(false);

  const advancingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentBatch = batches[batchIdx] ?? [];
  const batchIdSet = useMemo(
    () => new Set(currentBatch.map((h) => h.id)),
    [currentBatch]
  );
  const activeLearnWord = currentBatch[learnIdx] ?? currentBatch[0] ?? null;
  const activeQuizTotal = quizOrder.length || currentBatch.length;
  const activeQuizWord = quizOrder[quizIdx] ?? null;

  // Progress computation: each batch has 2 halves (learn + quiz)
  const totalSteps = Math.max(1, batches.length * 2);
  const completedSteps =
    stage === 'complete'
      ? totalSteps
      : batchIdx * 2 + (stage === 'quiz' ? 1 + quizIdx / Math.max(1, activeQuizTotal) : learnIdx / Math.max(1, currentBatch.length));
  const progressPct = Math.min(100, Math.round((completedSteps / totalSteps) * 100));

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    advancingRef.current = false;
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  useEffect(() => {
    const nextBatches = buildShuffledBatches(scene.hotspots);
    clearTimer();
    setBatches(nextBatches);
    setBatchIdx(0);
    setStage('learn');
    setLearnIdx(0);
    setQuizOrder([]);
    setQuizIdx(0);
    setSeenIds(new Set(nextBatches[0]?.[0] ? [nextBatches[0][0].id] : []));
    setFeedbackMap({});
    setFeedbackBanner(null);
    setShowHint(false);
    setCombo(0);
    setMaxCombo(0);
    setTotalAttempts(0);
    setCorrectAttempts(0);
    setPosterSaved(false);
    // Reset only when switching to a different scene while mounted
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.id]);

  // Escape closes focus session cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Auto-speak first word on learn mount / batch change
  useEffect(() => {
    if (stage === 'learn' && activeLearnWord) {
      speakText(activeLearnWord.vocab.word);
    }
  }, [stage, batchIdx, learnIdx, activeLearnWord]);

  // Auto-speak target word in quiz stage
  useEffect(() => {
    if (stage === 'quiz' && activeQuizWord) {
      speakText(activeQuizWord.vocab.word, { rate: 0.94 });
    }
  }, [stage, batchIdx, quizIdx, activeQuizWord]);

  const startBatchQuiz = () => {
    clearTimer();
    setQuizOrder(shuffleAvoidingSameOrder(currentBatch));
    setStage('quiz');
    setQuizIdx(0);
    setShowHint(false);
    setFeedbackMap({});
    setFeedbackBanner(null);
  };

  const handleLearnSelect = (h: Hotspot) => {
    const idx = currentBatch.findIndex((item) => item.id === h.id);
    if (idx >= 0) {
      playTapTone();
      setLearnIdx(idx);
      setSeenIds((prev) => {
        const next = new Set(prev);
        next.add(h.id);
        return next;
      });
      speakText(h.vocab.word);
    }
  };

  const handleNextLearnWord = () => {
    if (learnIdx + 1 < currentBatch.length) {
      const next = learnIdx + 1;
      setLearnIdx(next);
      const nextItem = currentBatch[next];
      if (nextItem) {
        setSeenIds((prev) => {
          const s = new Set(prev);
          s.add(nextItem.id);
          return s;
        });
      }
      playTapTone();
    } else {
      startBatchQuiz();
    }
  };

  const handleQuizClick = (h: Hotspot) => {
    if (!activeQuizWord || advancingRef.current) return;
    setTotalAttempts((n) => n + 1);

    if (h.id === activeQuizWord.id) {
      advancingRef.current = true;
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setCorrectAttempts((c) => c + 1);
      setFeedbackMap({ [h.id]: 'correct' });
      setFeedbackBanner({
        ok: true,
        text: isTW
          ? `精準命中！${h.vocab.word}（${h.vocab.zhTW}）`
          : `精准命中！${h.vocab.word}（${h.vocab.zhCN}）`,
      });
      playCorrectChime(nextCombo);
      onMarkMastered(h.vocab.id);
      speakText(h.vocab.word);

      timerRef.current = setTimeout(() => {
        setFeedbackMap({});
        setFeedbackBanner(null);
        setShowHint(false);
        advancingRef.current = false;

        if (quizIdx + 1 < activeQuizTotal) {
          setQuizIdx((q) => q + 1);
        } else if (batchIdx + 1 < batches.length) {
          const nextB = batchIdx + 1;
          setBatchIdx(nextB);
          setStage('learn');
          setLearnIdx(0);
          setQuizOrder([]);
          setQuizIdx(0);
          const firstNext = batches[nextB]?.[0];
          if (firstNext) {
            setSeenIds((prev) => {
              const s = new Set(prev);
              s.add(firstNext.id);
              return s;
            });
          }
        } else {
          setStage('complete');
          playCelebrationFanfare();
        }
      }, 520);
    } else {
      setCombo(0);
      setFeedbackMap({ [h.id]: 'wrong' });
      setFeedbackBanner({
        ok: false,
        text: isTW
          ? `那是「${h.vocab.word}」，再聽一遍找找看！`
          : `那是「${h.vocab.word}」，再听一遍找找看！`,
      });
      playWrongBuzz();
      onRecordMistake(activeQuizWord.vocab.id);
    }
  };

  const restartSession = () => {
    clearTimer();
    const nextBatches = buildShuffledBatches(scene.hotspots);
    setBatches(nextBatches);
    setBatchIdx(0);
    setStage('learn');
    setLearnIdx(0);
    setQuizOrder([]);
    setQuizIdx(0);
    setCombo(0);
    setMaxCombo(0);
    setTotalAttempts(0);
    setCorrectAttempts(0);
    setFeedbackMap({});
    setFeedbackBanner(null);
    setShowHint(false);
    setPosterSaved(false);
    setSeenIds(new Set(nextBatches[0]?.[0] ? [nextBatches[0][0].id] : []));
  };

  const accuracyPct =
    totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 100;

  const phonics = activeLearnWord
    ? getPhonicsBreakdown(activeLearnWord.vocab.word, activeLearnWord.vocab.ipa)
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isTW ? '3 分鐘心流速通模式' : '3 分钟心流速通模式'}
      data-testid="focus-session-overlay"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--bg-canvas)]"
    >
      {/* Calm Zero-Distraction Top Progress Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit focus session"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-primary)]">
                {stage === 'complete'
                  ? isTW
                    ? '全部完成 · 記憶閉環已鎖定'
                    : '全部完成 · 记忆闭环已锁定'
                  : isTW
                    ? `第 ${batchIdx + 1} / ${batches.length} 組 · ${stage === 'learn' ? '4 詞看圖聽音' : '4 詞聽音點圖檢驗'}`
                    : `第 ${batchIdx + 1} / ${batches.length} 组 · ${stage === 'learn' ? '4 词看图听音' : '4 词听音点图检验'}`}
              </span>
              <span className="font-mono-code text-[var(--color-primary)]">{progressPct}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] transition-all duration-300"
                style={{ width: `${Math.max(6, progressPct)}%` }}
              />
            </div>
          </div>

          {combo > 0 && stage !== 'complete' && (
            <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-extrabold text-[var(--color-accent)]">
              <Flame className="h-3.5 w-3.5" />
              {combo}x
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6">
        {stage !== 'complete' ? (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Focused 4-Word Canvas */}
            <div className="lg:col-span-7 xl:col-span-8">
              <LivingSceneCanvas
                scene={scene}
                topicVisual={topicVisual}
                selectedId={stage === 'learn' ? activeLearnWord?.id ?? null : null}
                masteredIds={masteredIds}
                blindMode={stage === 'quiz'}
                visibleHotspotIds={batchIdSet}
                showChinese={stage === 'learn'}
                locale={locale}
                feedbackMap={stage === 'quiz' ? feedbackMap : undefined}
                onSelectHotspot={stage === 'learn' ? handleLearnSelect : handleQuizClick}
                compact
              />
              <p className="mt-2.5 text-center text-xs text-[var(--text-muted)]">
                {stage === 'learn'
                  ? isTW
                    ? `認知減負模式：本組僅點亮 ${currentBatch.length} 個目標，點擊圖中微縮物件即可聽到真人播客發音`
                    : `认知减负模式：本组仅点亮 ${currentBatch.length} 个目标，点击图中微缩物件即可听到真人播客发音`
                  : isTW
                    ? '請根據聽到的真人英語發音，直接點擊畫面上對應的 3D 物件！'
                    : '请根据听到的真人英语发音，直接点击画面上对应的 3D 物件！'}
              </p>
            </div>

            {/* Right: Focused Guided Card */}
            <div className="lg:col-span-5 xl:col-span-4">
              {stage === 'learn' && activeLearnWord && (
                <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {isTW ? `本組第 ${learnIdx + 1} / ${currentBatch.length} 詞` : `本组第 ${learnIdx + 1} / ${currentBatch.length} 词`}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(activeLearnWord.vocab.word, { rate: 0.78 })}
                      className="rounded-lg px-2 py-1 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      0.75x {isTW ? '慢速' : '慢速'}
                    </button>
                  </div>

                  {/* Word & Studio Audio Button */}
                  <div className="mt-5 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                        {activeLearnWord.vocab.word}
                      </h2>
                      <div className="mt-1 font-mono-code text-sm text-[var(--text-muted)]">
                        {activeLearnWord.vocab.ipa}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(activeLearnWord.vocab.word)}
                      aria-label={`Speak ${activeLearnWord.vocab.word}`}
                      className="btn-tactile inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-[#0B5550] bg-[var(--color-primary)] text-white shadow-sm hover:brightness-105 cursor-pointer"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Phonics Syllables */}
                  {phonics && phonics.chunks.length > 1 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {phonics.chunks.map((c, idx) => (
                        <span
                          key={`${c.text}-${idx}`}
                          className={[
                            'rounded-md px-2 py-0.5 font-mono-code text-xs',
                            c.stressed
                              ? 'bg-[var(--color-accent-soft)] font-extrabold text-[var(--color-accent)]'
                              : 'bg-[var(--bg-muted)] text-[var(--text-muted)]',
                          ].join(' ')}
                        >
                          {c.text}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Meaning */}
                  <div className="mt-4 rounded-2xl bg-[var(--bg-muted)] px-4 py-3">
                    <div className="text-lg font-bold text-[var(--text-primary)]">
                      {isTW ? activeLearnWord.vocab.zhTW : activeLearnWord.vocab.zhCN}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      “{activeLearnWord.vocab.example.en}”
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {isTW ? activeLearnWord.vocab.example.zhTW : activeLearnWord.vocab.example.zhCN}
                    </p>
                  </div>

                  {/* 4-Word Mini Selector */}
                  <div className="mt-5 grid grid-cols-4 gap-1.5">
                    {currentBatch.map((h, i) => {
                      const active = i === learnIdx;
                      const seen = seenIds.has(h.id);
                      return (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => handleLearnSelect(h)}
                          className={[
                            'flex flex-col items-center rounded-xl border px-1.5 py-2 text-[11px] font-bold transition cursor-pointer',
                            active
                              ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                              : seen
                                ? 'border-green-200 bg-green-50/70 text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]',
                          ].join(' ')}
                        >
                          <span className="flex items-center gap-0.5">
                            {seen && !active && <Check className="h-3 w-3" />}
                            {h.badge}
                          </span>
                          <span className="mt-0.5 w-full truncate text-center font-medium">
                            {h.vocab.word}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Primary Tactile Continue CTA */}
                  <button
                    type="button"
                    onClick={handleNextLearnWord}
                    className="btn-tactile mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-5 text-sm font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                  >
                    {learnIdx + 1 < currentBatch.length ? (
                      <>
                        {isTW ? '下一個詞' : '下一个词'}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        {isTW ? '開始本組 4 詞聽音檢驗' : '开始本组 4 词听音检验'}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {stage === 'quiz' && activeQuizWord && (
                <div
                  data-testid="focus-quiz-panel"
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-md"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-[var(--color-accent)]">
                      {isTW ? `聽音直連檢驗 ${quizIdx + 1} / ${activeQuizTotal}` : `听音直连检验 ${quizIdx + 1} / ${activeQuizTotal}`}
                    </span>
                    <span
                      data-testid="focus-quiz-target"
                      data-badge={activeQuizWord.badge}
                      className="text-[var(--text-muted)]"
                    >
                      {isTW ? '跳過中文，亂序聲畫直連' : '跳过中文，乱序声画直连'}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col items-center text-center">
                    <button
                      type="button"
                      onClick={() => speakText(activeQuizWord.vocab.word, { rate: 0.92 })}
                      className="btn-tactile inline-flex h-20 w-20 items-center justify-center rounded-3xl border-b-[#0A4F4A] bg-[var(--color-primary)] text-white shadow-md hover:brightness-105 cursor-pointer"
                      aria-label="Replay target word audio"
                    >
                      <Volume2 className="h-9 w-9" />
                    </button>
                    <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                      {isTW ? '聽聲音，在左側圖中點出它！' : '听声音，在左侧图中点出它！'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakText(activeQuizWord.vocab.word, { rate: 0.72 })}
                      className="mt-1.5 text-xs font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
                    >
                      {isTW ? '0.75x 慢速再聽一遍' : '0.75x 慢速再听一遍'}
                    </button>
                  </div>

                  {/* Gentle Optional Hint */}
                  <div className="mt-5 flex justify-center">
                    {showHint ? (
                      <div className="rounded-xl bg-[var(--bg-muted)] px-4 py-2 text-center text-sm font-semibold text-[var(--text-primary)]">
                        {activeQuizWord.vocab.word} · {isTW ? activeQuizWord.vocab.zhTW : activeQuizWord.vocab.zhCN}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowHint(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Lightbulb className="h-3.5 w-3.5" />
                        {isTW ? '一時想不起來？看一眼提示' : '一时想不起来？看一眼提示'}
                      </button>
                    )}
                  </div>

                  {/* Instant Feedback Banner */}
                  {feedbackBanner && (
                    <div
                      className={[
                        'mt-5 rounded-2xl px-4 py-3 text-center text-sm font-bold',
                        feedbackBanner.ok
                          ? 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
                      ].join(' ')}
                    >
                      {feedbackBanner.text}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Stage 3: Celebration + 1-Click Canvas PNG Share Poster */
          <div
            data-testid="focus-complete-card"
            className="mx-auto w-full max-w-2xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-lg"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Trophy className="h-9 w-9" />
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold text-[var(--text-primary)]">
              {isTW ? '3 分鐘心流速通達成！' : '3 分钟心流速通达成！'}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              {scene.topicCode} {scene.title.en} · {isTW ? scene.title.zhTW : scene.title.zhCN}
            </p>

            {/* Score Trio */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[var(--bg-muted)] p-4">
                <div className="font-mono-code text-2xl font-extrabold text-[var(--color-primary)]">
                  {totalWords}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {isTW ? '本輪掌握詞' : '本轮掌握词'}
                </div>
              </div>
              <div className="rounded-2xl bg-[var(--bg-muted)] p-4">
                <div className="font-mono-code text-2xl font-extrabold text-green-700 dark:text-green-400">
                  {accuracyPct}%
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {isTW ? '聽音準確率' : '听音准确率'}
                </div>
              </div>
              <div className="rounded-2xl bg-[var(--bg-muted)] p-4">
                <div className="font-mono-code text-2xl font-extrabold text-[var(--color-accent)]">
                  {maxCombo}x
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {isTW ? '最高連擊' : '最高连击'}
                </div>
              </div>
            </div>

            {/* 1-Click Canvas PNG Share Poster Export */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  const ok = exportFocusPosterPng({
                    scene,
                    locale,
                    totalWords,
                    accuracyPct,
                    maxCombo,
                    streakDays,
                  });
                  if (ok) setPosterSaved(true);
                }}
                className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-b-[#9A3412] bg-[var(--color-accent)] px-6 text-sm font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {posterSaved
                  ? isTW
                    ? '已匯出戰績海報 PNG ✓'
                    : '已导出战绩海报 PNG ✓'
                  : isTW
                    ? '匯出高顏值戰績海報 (.png)'
                    : '导出高颜值战绩海报 (.png)'}
              </button>

              {nextScene ? (
                <Link
                  href={`/scenes/${nextScene.slug}`}
                  onClick={onClose}
                  className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white shadow-sm hover:brightness-105"
                >
                  {isTW ? `下一主題：${nextScene.topicCode}` : `下一主题：${nextScene.topicCode}`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                >
                  {isTW ? '返回場景工作台' : '返回场景工作台'}
                </button>
              )}
            </div>

            <div className="mt-4 flex justify-center gap-4 text-xs text-[var(--text-muted)]">
              <button
                type="button"
                onClick={restartSession}
                className="inline-flex items-center gap-1 hover:text-[var(--color-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {isTW ? '再來一輪' : '再来一轮'}
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={onClose}
                className="hover:text-[var(--color-primary)] cursor-pointer"
              >
                {isTW ? '回到自由探索模式' : '回到自由探索模式'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
