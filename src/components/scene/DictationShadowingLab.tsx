'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  Keyboard,
  Mic,
  MicOff,
  Play,
  Square,
  Eye,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { speakText } from '@/lib/speech';
import { playCorrectChime, playWrongBuzz, playCelebrationFanfare } from '@/lib/sound-fx';
import { shuffleAvoidingSameOrder } from '@/lib/shuffle';
import { VoiceRecorderCompare } from './VoiceRecorderCompare';
import type { Hotspot, Locale, SceneData } from '@/types/scenelex';

interface DictationShadowingLabProps {
  scene: SceneData;
  locale: Locale;
  onSelectHotspot: (hotspot: Hotspot) => void;
  onMarkMastered: (vocabId: string) => void;
  onRecordMistake: (vocabId: string) => void;
  onComplete?: () => void;
}

type LabTab = 'dictation' | 'paper' | 'shadowing';

interface SpeechRecResultEvent {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface MinimalSpeechRec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesExpectedWord(typed: string, targetWord: string): boolean {
  const cleanTyped = normalizeAnswer(typed);
  if (!cleanTyped) return false;
  // Accept full word OR any slash/ampersand primary segment (e.g. "whale" for "whale & dolphin")
  const candidates = targetWord
    .split(/[/&]/)
    .map((part) => normalizeAnswer(part))
    .filter(Boolean);
  const full = normalizeAnswer(targetWord);
  return cleanTyped === full || candidates.includes(cleanTyped);
}

export function DictationShadowingLab({
  scene,
  locale,
  onSelectHotspot,
  onMarkMastered,
  onRecordMistake,
  onComplete,
}: DictationShadowingLabProps) {
  const isTW = locale === 'zh-TW';
  const [tab, setTab] = useState<LabTab>('dictation');

  // Online Cloze Spelling Dictation state
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Paper Dictation Auto-Runner state (continuous classroom/home paper dictation)
  const [paperRunning, setPaperRunning] = useState(false);
  const [paperIdx, setPaperIdx] = useState(0);
  const [paperIntervalSec, setPaperIntervalSec] = useState<number>(5);
  const [paperShowKey, setPaperShowKey] = useState(false);
  const paperTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Speech Shadowing state (browser Web SpeechRecognition with graceful fallback)
  const [shadowIdx, setShadowIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);
  const recRef = useRef<MinimalSpeechRec | null>(null);

  const [items, setItems] = useState<Hotspot[]>(() =>
    shuffleAvoidingSameOrder(scene.hotspots)
  );
  const current = items[idx] ?? items[0];
  const shadowItem = items[shadowIdx] ?? items[0];
  const prevSceneIdRef = useRef(scene.id);

  const stopPaperTimer = () => {
    if (paperTimerRef.current) {
      clearInterval(paperTimerRef.current);
      paperTimerRef.current = null;
    }
    setPaperRunning(false);
  };

  useEffect(() => {
    if (prevSceneIdRef.current === scene.id) return;
    prevSceneIdRef.current = scene.id;
    stopPaperTimer();
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
    setItems(shuffleAvoidingSameOrder(scene.hotspots));
    setIdx(0);
    setInput('');
    setShowHint(false);
    setStatus('idle');
    setScore(0);
    setFinished(false);
    setPaperIdx(0);
    setPaperShowKey(false);
    setShadowIdx(0);
    setTranscript('');
  }, [scene.id, scene.hotspots]);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => MinimalSpeechRec;
      webkitSpeechRecognition?: new () => MinimalSpeechRec;
    };
    setSpeechSupported(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));
    return () => {
      if (paperTimerRef.current) clearInterval(paperTimerRef.current);
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  const handleCheckSpelling = () => {
    if (!current || status === 'correct') return;
    const ok = matchesExpectedWord(input, current.vocab.word);
    if (ok) {
      playCorrectChime(score + 1);
      setStatus('correct');
      setScore((s) => s + 1);
      onMarkMastered(current.vocab.id);
    } else {
      playWrongBuzz();
      setStatus('wrong');
      onRecordMistake(current.vocab.id);
    }
  };

  const handleNextSpelling = () => {
    const next = idx + 1;
    if (next >= items.length) {
      setFinished(true);
      playCelebrationFanfare();
      onComplete?.();
      return;
    }
    setIdx(next);
    setInput('');
    setShowHint(false);
    setStatus('idle');
    const nextItem = items[next];
    if (nextItem) {
      onSelectHotspot(nextItem);
      speakText(nextItem.vocab.word);
    }
  };

  const handleReshuffle = () => {
    stopPaperTimer();
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
    const nextItems = shuffleAvoidingSameOrder(items);
    setItems(nextItems);
    setIdx(0);
    setInput('');
    setShowHint(false);
    setStatus('idle');
    setScore(0);
    setFinished(false);
    setPaperIdx(0);
    setPaperShowKey(false);
    setShadowIdx(0);
    setTranscript('');
    if (nextItems[0]) {
      onSelectHotspot(nextItems[0]);
      if (tab === 'dictation') {
        speakText(nextItems[0].vocab.word);
      }
    }
  };

  const switchLabTab = (nextTab: LabTab) => {
    if (nextTab !== 'paper' && paperRunning) {
      stopPaperTimer();
    }
    setTab(nextTab);
  };

  const handleRestartDictation = () => {
    const nextItems = shuffleAvoidingSameOrder(items);
    setItems(nextItems);
    setIdx(0);
    setInput('');
    setShowHint(false);
    setStatus('idle');
    setScore(0);
    setFinished(false);
    if (nextItems[0]) {
      onSelectHotspot(nextItems[0]);
      speakText(nextItems[0].vocab.word);
    }
  };

  const togglePaperDictation = () => {
    if (paperRunning) {
      stopPaperTimer();
      return;
    }
    const nextItems = shuffleAvoidingSameOrder(items);
    setItems(nextItems);
    setPaperShowKey(false);
    setPaperIdx(0);
    setPaperRunning(true);
    if (nextItems[0]) speakText(nextItems[0].vocab.word, { rate: 0.85 });
    let cursor = 0;
    paperTimerRef.current = setInterval(() => {
      cursor += 1;
      if (cursor >= nextItems.length) {
        if (paperTimerRef.current) clearInterval(paperTimerRef.current);
        paperTimerRef.current = null;
        setPaperRunning(false);
        playCelebrationFanfare();
        return;
      }
      setPaperIdx(cursor);
      speakText(nextItems[cursor].vocab.word, { rate: 0.85 });
    }, paperIntervalSec * 1000);
  };

  const startShadowRecognition = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => MinimalSpeechRec;
      webkitSpeechRecognition?: new () => MinimalSpeechRec;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      setSpeechSupported(false);
      return;
    }
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const rec = new Ctor();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (ev) => {
      const said = ev.results?.[0]?.[0]?.transcript ?? '';
      setTranscript(said);
      if (shadowItem && normalizeAnswer(said).includes(normalizeAnswer(shadowItem.vocab.word.split(/[/&]/)[0]))) {
        playCorrectChime(2);
        onMarkMastered(shadowItem.vocab.id);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setTranscript('');
    setListening(true);
    rec.start();
  };

  const targetSentenceWords = shadowItem
    ? shadowItem.vocab.example.en.split(/\s+/)
    : [];
  const spokenSet = new Set(normalizeAnswer(transcript).split(' ').filter(Boolean));
  const matchedCount = targetSentenceWords.filter((w) =>
    spokenSet.has(normalizeAnswer(w))
  ).length;
  const shadowAccuracy =
    transcript && targetSentenceWords.length > 0
      ? Math.round((matchedCount / targetSentenceWords.length) * 100)
      : null;

  return (
    <div
      data-testid="dictation-shadowing-lab"
      className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      {/* Sub-mode switcher */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--bg-muted)] p-1 text-xs">
        <button
          type="button"
          onClick={() => switchLabTab('dictation')}
          className={[
            'flex min-h-[38px] items-center justify-center gap-1 rounded-lg font-semibold transition cursor-pointer',
            tab === 'dictation'
              ? 'bg-[var(--bg-card)] text-[var(--color-primary)] shadow-sm'
              : 'text-[var(--text-muted)]',
          ].join(' ')}
        >
          <Keyboard className="h-3.5 w-3.5" />
          {isTW ? '拼詞聽寫' : '拼词听写'}
        </button>
        <button
          type="button"
          onClick={() => switchLabTab('paper')}
          className={[
            'flex min-h-[38px] items-center justify-center gap-1 rounded-lg font-semibold transition cursor-pointer',
            tab === 'paper'
              ? 'bg-[var(--bg-card)] text-[var(--color-primary)] shadow-sm'
              : 'text-[var(--text-muted)]',
          ].join(' ')}
        >
          <Play className="h-3.5 w-3.5" />
          {isTW ? '紙筆連播' : '纸笔连播'}
        </button>
        <button
          type="button"
          onClick={() => switchLabTab('shadowing')}
          className={[
            'flex min-h-[38px] items-center justify-center gap-1 rounded-lg font-semibold transition cursor-pointer',
            tab === 'shadowing'
              ? 'bg-[var(--bg-card)] text-[var(--color-accent)] shadow-sm'
              : 'text-[var(--text-muted)]',
          ].join(' ')}
        >
          <Mic className="h-3.5 w-3.5" />
          {isTW ? '口語跟讀' : '口语跟读'}
        </button>
      </div>

      {/* Shuffled order indicator + one-click reshuffle */}
      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1 font-medium">
          <Shuffle className="h-3 w-3 text-[var(--color-primary)]" />
          {isTW ? '已打亂順序，避免位置記憶' : '已打乱顺序，避免位置记忆'}
        </span>
        <button
          type="button"
          onClick={handleReshuffle}
          aria-label={isTW ? '重新洗牌' : '重新洗牌'}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-1 font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
        >
          <Shuffle className="h-3 w-3" />
          {isTW ? '重新洗牌' : '重新洗牌'}
        </button>
      </div>

      {/* TAB 1: Interactive Spelling Dictation */}
      {tab === 'dictation' && (
        finished ? (
          <div className="space-y-3 text-center py-4">
            <div className="text-3xl font-bold text-[var(--color-primary)]">
              {score} / {items.length}
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {isTW ? '本主題拼詞聽寫完成！錯詞已同步入錯題本與 FSRS 複習。' : '本主题拼词听写完成！错词已同步入错题本与 FSRS 复习。'}
            </p>
            <button
              type="button"
              onClick={handleRestartDictation}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-[var(--on-primary)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {isTW ? '再聽寫一輪' : '再听写一轮'}
            </button>
          </div>
        ) : current ? (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-mono-code font-bold text-[var(--color-primary)]">
                #{idx + 1} / {items.length} · Badge {current.badge}
              </span>
              <span className="font-mono-code">
                {isTW ? '得分' : '得分'}: {score}
              </span>
            </div>

            <div className="rounded-xl bg-[var(--bg-muted)] p-3.5">
              <div className="text-sm font-bold text-[var(--text-primary)]">
                {isTW ? current.vocab.zhTW : current.vocab.zhCN}
              </div>
              <div className="mt-1 font-mono-code text-xs text-[var(--text-muted)]">
                {current.vocab.ipa} · {current.vocab.partOfSpeech}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => speakText(current.vocab.word, { rate: 1 })}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3 text-xs font-semibold text-[var(--on-primary)] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {isTW ? '聽發音' : '听发音'}
                </button>
                <button
                  type="button"
                  onClick={() => speakText(current.vocab.word, { rate: 0.72 })}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  0.75x
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 text-xs font-medium text-[var(--text-muted)] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {isTW ? '首字母提示' : '首字母提示'}
                </button>
              </div>
              {showHint && (
                <p className="mt-2 font-mono-code text-xs font-bold text-[var(--color-accent)]">
                  {current.vocab.word
                    .split(' ')
                    .map((w) => (w.length > 1 ? `${w[0]}${'_'.repeat(Math.min(6, w.length - 1))}` : w))
                    .join(' ')}
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (status === 'correct') {
                  handleNextSpelling();
                } else {
                  handleCheckSpelling();
                }
              }}
              className="space-y-2.5"
            >
              <input
                type="text"
                aria-label={isTW ? '輸入聽寫英文拼字' : '输入听写英文拼写'}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (status === 'wrong') setStatus('idle');
                }}
                placeholder={isTW ? '聽音輸入英文單字或短語...' : '听音输入英文单词或短语...'}
                className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />

              {status === 'correct' && (
                <div className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {isTW ? '拼寫完全正確！' : '拼写完全正确！'} {current.vocab.word}
                  </span>
                </div>
              )}

              {status === 'wrong' && (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  <span className="inline-flex items-center gap-1.5">
                    <XCircle className="h-4 w-4 shrink-0" />
                    {isTW ? '正確拼法：' : '正确拼写：'} <strong className="font-mono-code">{current.vocab.word}</strong>
                  </span>
                </div>
              )}

              <div className="flex gap-2">
                {status !== 'correct' ? (
                  <button
                    type="submit"
                    className="min-h-[42px] flex-1 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-[var(--on-primary)] cursor-pointer"
                  >
                    {isTW ? '核對拼寫' : '核对拼写'}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="min-h-[42px] flex-1 rounded-xl bg-green-600 px-4 text-xs font-bold text-white cursor-pointer"
                  >
                    {isTW ? '下一個詞 →' : '下一个词 →'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextSpelling}
                  className="min-h-[42px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 text-xs font-semibold text-[var(--text-muted)] cursor-pointer"
                >
                  {isTW ? '跳過' : '跳过'}
                </button>
              </div>
            </form>
          </div>
        ) : null
      )}

      {/* TAB 2: Paper Dictation Auto-Runner (for Parents / Students / Classroom) */}
      {tab === 'paper' && (
        <div className="space-y-3.5">
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {isTW
              ? '拿出紙筆，點擊「開始自動連播聽寫」即可按設定間隔逐詞慢速播報，結束後一鍵對照紅筆答案！'
              : '拿出纸笔，点击「开始自动连播听写」即可按设定间隔逐词慢速播报，结束后一键对照红笔答案！'}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[var(--text-primary)]">
              {isTW ? '每詞間隔：' : '每词间隔：'}
            </span>
            {[4, 6, 8].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setPaperIntervalSec(sec)}
                className={[
                  'min-h-[34px] rounded-lg px-2.5 font-mono-code font-bold cursor-pointer',
                  paperIntervalSec === sec
                    ? 'bg-[var(--color-primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--bg-muted)] text-[var(--text-muted)]',
                ].join(' ')}
              >
                {sec}s
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={togglePaperDictation}
              className={[
                'inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold cursor-pointer',
                paperRunning
                  ? 'bg-[var(--color-accent)] text-[var(--on-accent)]'
                  : 'bg-[var(--color-primary)] text-[var(--on-primary)]',
              ].join(' ')}
            >
              {paperRunning ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {paperRunning
                ? isTW
                  ? `播報中 (${paperIdx + 1}/${items.length}) · 停止`
                  : `播报中 (${paperIdx + 1}/${items.length}) · 停止`
                : isTW
                  ? `開始連續聽寫 (${items.length} 詞)`
                  : `开始连续听写 (${items.length} 词)`}
            </button>

            <button
              type="button"
              onClick={() => setPaperShowKey((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              {paperShowKey ? (isTW ? '隱藏答案' : '隐藏答案') : isTW ? '核對答案' : '核对答案'}
            </button>
          </div>

          {paperShowKey && (
            <ol className="max-h-[220px] space-y-1 overflow-y-auto rounded-xl bg-[var(--bg-muted)] p-3 text-xs">
              {items.map((item, i) => (
                <li key={item.id} className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]/50 pb-1 last:border-0">
                  <span className="font-mono-code font-bold text-[var(--text-primary)]">
                    {i + 1}. {item.vocab.word}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {isTW ? item.vocab.zhTW : item.vocab.zhCN}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {/* TAB 3: Oral Shadowing & Speech Recognition */}
      {tab === 'shadowing' && shadowItem && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-mono-code font-bold text-[var(--color-accent)]">
              {isTW ? '影子跟讀' : '影子跟读'} #{shadowIdx + 1} / {items.length}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const prev = (shadowIdx - 1 + items.length) % items.length;
                  setShadowIdx(prev);
                  setTranscript('');
                  onSelectHotspot(items[prev]);
                }}
                className="rounded-lg bg-[var(--bg-muted)] px-2 py-1 font-semibold cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = (shadowIdx + 1) % items.length;
                  setShadowIdx(next);
                  setTranscript('');
                  onSelectHotspot(items[next]);
                }}
                className="rounded-lg bg-[var(--bg-muted)] px-2 py-1 font-semibold cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-muted)] p-3.5">
            <div className="text-base font-bold text-[var(--text-primary)]">{shadowItem.vocab.word}</div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
              {targetSentenceWords.map((w, i) => {
                const hit = transcript && spokenSet.has(normalizeAnswer(w));
                return (
                  <span
                    key={i}
                    className={
                      hit
                        ? 'mr-1 inline-block rounded bg-green-200 px-1 font-bold text-green-900 dark:bg-green-900/60 dark:text-green-200'
                        : 'mr-1 inline-block'
                    }
                  >
                    {w}
                  </span>
                );
              })}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              {isTW ? shadowItem.vocab.example.zhTW : shadowItem.vocab.example.zhCN}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => speakText(shadowItem.vocab.example.en, { rate: 0.92 })}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-3.5 text-xs font-bold text-[var(--on-primary)] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {isTW ? '聽原音示範' : '听原音示范'}
            </button>
            <button
              type="button"
              onClick={() => speakText(shadowItem.vocab.example.en, { rate: 0.72 })}
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              0.75x
            </button>
            {speechSupported ? (
              <button
                type="button"
                onClick={startShadowRecognition}
                className={[
                  'inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-bold cursor-pointer',
                  listening
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-[var(--color-accent)] text-[var(--on-accent)]',
                ].join(' ')}
              >
                {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {listening
                  ? isTW
                    ? '正在聆聽…點擊結束'
                    : '正在聆听…点击结束'
                  : isTW
                    ? '點擊開口跟讀檢測'
                    : '点击开口跟读检测'}
              </button>
            ) : (
              <span className="flex items-center text-[11px] text-[var(--text-muted)]">
                {isTW ? '當前瀏覽器不支援語音辨識，建議使用 Chrome 體驗跟讀打分' : '当前浏览器不支持语音识别，建议使用 Chrome/Edge 体验跟读打分'}
              </span>
            )}
          </div>

          {transcript && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-[var(--text-muted)]">{isTW ? '辨識結果：' : '识别结果：'}</span>
                {shadowAccuracy !== null && (
                  <span className="font-mono-code font-bold text-green-600 dark:text-green-400">
                    {isTW ? '匹配度' : '匹配度'} {shadowAccuracy}%
                  </span>
                )}
              </div>
              <p className="mt-1 font-medium text-[var(--text-primary)]">“{transcript}”</p>
            </div>
          )}

          {/* Universal Local Recording + Native vs. You A/B Waveform Comparison */}
          <VoiceRecorderCompare targetText={shadowItem.vocab.example.en} locale={locale} />
        </div>
      )}
    </div>
  );
}
