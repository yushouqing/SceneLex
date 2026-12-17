'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  MessageSquare,
  Volume2,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Play,
  Square,
  Repeat,
} from 'lucide-react';
import { speakText, stopSpeech } from '@/lib/speech';
import { ConnectedSpeechText } from './ConnectedSpeechText';
import { LiveRoleplayStage } from './LiveRoleplayStage';
import type { Locale, SceneData } from '@/types/scenelex';

interface StoryDialogueLabProps {
  scene: SceneData;
  locale: Locale;
}

interface StorySentence {
  paragraphIdx: number;
  sentenceIdx: number;
  globalIdx: number;
  text: string;
}

function splitIntoSentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  return (parts ?? [text]).map((s) => s.trim()).filter(Boolean);
}

export function StoryDialogueLab({ scene, locale }: StoryDialogueLabProps) {
  const isTW = locale === 'zh-TW';
  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  // Karaoke sentence-by-sentence story player state
  const [rate, setRate] = useState<number>(0.92);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [isPlayingStory, setIsPlayingStory] = useState(false);
  const [loopSentence, setLoopSentence] = useState(false);

  // Dialogue audio drama playback state
  const [playingDialogueId, setPlayingDialogueId] = useState<string | null>(null);
  const [activeDialogueTurn, setActiveDialogueTurn] = useState<number | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const storyPlayingRef = useRef(false);
  const rateRef = useRef(rate);
  const loopRef = useRef(loopSentence);
  rateRef.current = rate;
  loopRef.current = loopSentence;

  const sentences = useMemo<StorySentence[]>(() => {
    const out: StorySentence[] = [];
    let g = 0;
    scene.story.paragraphs.forEach((p, pIdx) => {
      splitIntoSentences(p.en).forEach((s, sIdx) => {
        out.push({ paragraphIdx: pIdx, sentenceIdx: sIdx, globalIdx: g++, text: s });
      });
    });
    return out;
  }, [scene.story.paragraphs]);

  const stopAllPlayback = useCallback(() => {
    storyPlayingRef.current = false;
    setIsPlayingStory(false);
    setActiveSentenceIdx(null);
    setPlayingDialogueId(null);
    setActiveDialogueTurn(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    stopSpeech();
  }, []);

  useEffect(() => {
    return () => stopAllPlayback();
  }, [stopAllPlayback, scene.id]);

  const playFromSentence = useCallback(
    (startIdx: number, singleOnly = false) => {
      const target = sentences[startIdx];
      if (!target) {
        stopAllPlayback();
        return;
      }
      if (timerRef.current) clearTimeout(timerRef.current);
      setPlayingDialogueId(null);
      setActiveDialogueTurn(null);
      storyPlayingRef.current = true;
      setIsPlayingStory(true);
      setActiveSentenceIdx(startIdx);

      speakText(target.text, { accent: 'en-US', rate: rateRef.current });
      const estimatedMs = Math.max(1900, Math.round((target.text.length * 68 + 850) / rateRef.current));

      timerRef.current = setTimeout(() => {
        if (!storyPlayingRef.current) return;
        if (loopRef.current) {
          playFromSentence(startIdx, singleOnly);
        } else if (!singleOnly && startIdx + 1 < sentences.length) {
          playFromSentence(startIdx + 1, false);
        } else {
          stopAllPlayback();
        }
      }, estimatedMs);
    },
    [sentences, stopAllPlayback]
  );

  const playDialoguePodcast = useCallback(
    (dlgId: string) => {
      const dlg = scene.dialogues.find((d) => d.id === dlgId);
      if (!dlg) return;
      if (playingDialogueId === dlgId) {
        stopAllPlayback();
        return;
      }
      stopAllPlayback();
      setPlayingDialogueId(dlgId);

      const step = (turnIdx: number) => {
        const turn = dlg.turns[turnIdx];
        if (!turn) {
          setPlayingDialogueId(null);
          setActiveDialogueTurn(null);
          return;
        }
        setActiveDialogueTurn(turnIdx);
        const spokenText =
          turn.role === 'npc'
            ? turn.text
            : turn.choices?.find((c) => c.isBest)?.text ?? turn.choices?.[0]?.text ?? turn.text;
        // Alternate slight accent/rate nuance between NPC and User role for clearer podcast rhythm
        const accent = turn.role === 'npc' ? 'en-US' : 'en-GB';
        speakText(spokenText, { accent, rate: rateRef.current });
        const ms = Math.max(2100, Math.round((spokenText.length * 70 + 1000) / rateRef.current));
        timerRef.current = setTimeout(() => step(turnIdx + 1), ms);
      };

      step(0);
    },
    [scene.dialogues, playingDialogueId, stopAllPlayback]
  );

  const handleCopyPrompt = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('failed');
      return;
    }
    try {
      await navigator.clipboard.writeText(scene.roleplayPrompt);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div data-testid="story-dialogue-lab" className="space-y-6">
      {/* Interactive Story Section with Karaoke Sentence Highlighting */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--color-primary)]">
            <BookOpen className="h-4 w-4" />
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {scene.story.title.en}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => (isPlayingStory ? stopAllPlayback() : playFromSentence(activeSentenceIdx ?? 0, false))}
              className="btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-3.5 text-xs font-bold text-[var(--on-primary)] cursor-pointer"
            >
              {isPlayingStory ? <Square className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5" />}
              {isPlayingStory
                ? isTW ? '停止朗讀' : '停止朗读'
                : isTW ? '逐句高亮朗讀' : '逐句高亮朗读'}
            </button>

            {([0.78, 0.92, 1.15] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={[
                  'rounded-lg px-2 py-1.5 font-mono-code text-[11px] font-bold transition cursor-pointer',
                  rate === r
                    ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {r === 0.78 ? '0.8×' : r === 0.92 ? '1.0×' : '1.2×'}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLoopSentence((v) => !v)}
              title={isTW ? '單句循環精聽' : '单句循环精听'}
              className={[
                'inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition cursor-pointer',
                loopSentence
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]',
              ].join(' ')}
            >
              <Repeat className="h-3 w-3" />
              {isTW ? '單句循環' : '单句循环'}
            </button>

            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="inline-flex min-h-[34px] items-center rounded-lg border border-[var(--border-subtle)] px-3 text-xs font-medium text-[var(--text-muted)] cursor-pointer"
            >
              {showTranslation
                ? isTW ? '隱藏譯文' : '隐藏译文'
                : isTW ? '顯示譯文' : '显示译文'}
            </button>
          </div>
        </div>

        <p className="mt-2 text-[11px] text-[var(--text-muted)]">
          {isTW
            ? '💡 點擊下方任意英文句子即可從該句精聽並即時高亮；開啟「單句循環」可反覆磨耳朵跟讀。'
            : '💡 点击下方任意英文句子即可从该句精听并实时高亮；开启「单句循环」可反复磨耳朵跟读。'}
        </p>

        {/* Pre-reading */}
        <div className="mt-3 rounded-xl bg-[var(--bg-muted)] p-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {isTW ? '讀前思考 Pre-reading' : '读前思考 Pre-reading'}
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--text-primary)]">
            {scene.story.preQuestions.map((q, idx) => (
              <li key={idx}>
                {q.en} — <span className="text-[var(--text-muted)]">{isTW ? q.zhTW : q.zhCN}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Paragraphs with Click-to-Speak Karaoke Sentences */}
        <div className="mt-4 space-y-4">
          {scene.story.paragraphs.map((p, pIdx) => {
            const paraSentences = sentences.filter((s) => s.paragraphIdx === pIdx);
            return (
              <div key={pIdx} className="space-y-1.5">
                <p className="font-display text-[17px] leading-relaxed text-[var(--text-primary)]">
                  {paraSentences.map((sent) => {
                    const isActive = activeSentenceIdx === sent.globalIdx;
                    return (
                      <span
                        key={sent.globalIdx}
                        role="button"
                        tabIndex={0}
                        onClick={() => playFromSentence(sent.globalIdx, true)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playFromSentence(sent.globalIdx, true);
                          }
                        }}
                        className={[
                          'mr-1.5 inline cursor-pointer rounded-md px-1 py-0.5 transition-colors',
                          isActive
                            ? 'bg-amber-200/80 text-slate-950 ring-1 ring-amber-400 dark:bg-amber-500/30 dark:text-amber-100'
                            : 'hover:bg-[var(--color-primary-soft)]',
                        ].join(' ')}
                      >
                        {sent.text}
                      </span>
                    );
                  })}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.highlightWords.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => speakText(w)}
                      className="rounded-md bg-[var(--color-primary-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--color-primary)] transition hover:opacity-80 cursor-pointer"
                    >
                      🔊 {w}
                    </button>
                  ))}
                </div>
                {showTranslation && (
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {isTW ? p.zhTW : p.zhCN}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Post-reading */}
        <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {isTW ? '思辨與口語輸出 What do you think?' : '思辨与口语输出 What do you think?'}
          </p>
          <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-primary)]">
            {scene.story.postQuestions.map((q, idx) => (
              <li key={idx}>
                {idx + 1}. {q.en} ({isTW ? q.zhTW : q.zhCN})
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Branching Dialogues with Dual-Voice Podcast Playback */}
      {scene.dialogues.map((dlg) => {
        const isDlgPlaying = playingDialogueId === dlg.id;
        return (
          <section
            key={dlg.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[var(--color-accent)]">
                <MessageSquare className="h-4 w-4" />
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {isTW ? dlg.title.zhTW : dlg.title.zhCN}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => playDialoguePodcast(dlg.id)}
                className={[
                  'inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition cursor-pointer',
                  isDlgPlaying
                    ? 'bg-rose-600 text-white'
                    : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] hover:opacity-90',
                ].join(' ')}
              >
                {isDlgPlaying ? <Square className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5" />}
                {isDlgPlaying
                  ? isTW ? '停止對話連播' : '停止对话连播'
                  : isTW ? '雙人播客連播' : '双人播客连播'}
              </button>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {isTW ? dlg.setting.zhTW : dlg.setting.zhCN}
            </p>

            <div className="mt-4 space-y-3">
              {dlg.turns.map((turn, idx) => {
                const turnKey = `${dlg.id}-${idx}`;
                const isTurnActive = isDlgPlaying && activeDialogueTurn === idx;
                if (turn.role === 'npc') {
                  return (
                    <div
                      key={turnKey}
                      className={[
                        'rounded-xl bg-[var(--bg-muted)] p-3.5 transition',
                        isTurnActive ? 'ring-2 ring-[var(--color-primary)]' : '',
                      ].join(' ')}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--color-primary)]">{turn.speaker}</span>
                        <button
                          type="button"
                          onClick={() => speakText(turn.text, { rate })}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          {isTW ? '聽原聲' : '听原声'}
                        </button>
                      </div>
                      <div className="mt-1">
                        <ConnectedSpeechText sentence={turn.text} locale={locale} compact />
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {isTW ? turn.zhTW : turn.zhCN}
                      </p>
                    </div>
                  );
                }

                const chosenIdx = selectedChoices[turnKey];
                const chosen = chosenIdx !== undefined ? turn.choices?.[chosenIdx] : undefined;

                return (
                  <div
                    key={turnKey}
                    className={[
                      'rounded-xl border border-[var(--border-subtle)] p-3.5 transition',
                      isTurnActive ? 'ring-2 ring-[var(--color-accent)]' : '',
                    ].join(' ')}
                  >
                    <p className="text-xs font-bold text-[var(--color-accent)]">
                      {turn.speaker} · {isTW ? turn.zhTW : turn.zhCN}
                    </p>
                    <div className="mt-2 space-y-2">
                      {turn.choices?.map((choice, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => {
                            setSelectedChoices((prev) => ({ ...prev, [turnKey]: cIdx }));
                            speakText(choice.text, { rate });
                          }}
                          className={[
                            'w-full rounded-xl border p-3 text-left text-sm transition cursor-pointer',
                            chosenIdx === cIdx
                              ? choice.isBest
                                ? 'border-green-600 bg-green-50/70 dark:bg-green-950/40'
                                : 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]',
                          ].join(' ')}
                        >
                          <p className="font-medium text-[var(--text-primary)]">{choice.text}</p>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {isTW ? choice.zhTW : choice.zhCN}
                          </p>
                        </button>
                      ))}
                    </div>
                    {chosen && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-[var(--bg-muted)] p-2.5 text-xs">
                        {chosen.isBest ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        )}
                        <span className="text-[var(--text-primary)]">
                          {isTW ? chosen.feedback.zhTW : chosen.feedback.zhCN}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Dual-Engine In-Scene Voice Roleplay (Free Local + Optional BYOK Gemini) */}
      <LiveRoleplayStage scene={scene} locale={locale} />

      {/* Zero-Cost BYOK AI Roleplay Prompt Box */}
      <section className="rounded-2xl border border-dashed border-[var(--color-primary)] bg-[var(--color-primary-soft)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-[var(--text-primary)]">
              {isTW ? '免費進階：一鍵複製 AI 口語陪練指令' : '免费进阶：一键复制 AI 情景口语陪练 Prompt'}
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              {isTW
                ? '貼到 Gemini / ChatGPT 語音模式即可 0 成本開啟本場景自由對話。'
                : '粘贴到你常用的 Gemini / ChatGPT 语音对话中，即可 0 成本开展自由口语实战。'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            {copyState === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copyState === 'copied'
              ? isTW ? '已複製指令' : '已复制指令'
              : copyState === 'failed'
                ? isTW ? '瀏覽器不支援自動複製' : '浏览器不支持自动复制'
                : isTW ? '複製陪練 Prompt' : '复制陪练 Prompt'}
          </button>
        </div>
      </section>
    </div>
  );
}
