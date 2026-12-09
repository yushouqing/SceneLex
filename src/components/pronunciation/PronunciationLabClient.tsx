'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Volume2, Zap, CheckCircle2, XCircle, RotateCcw, ArrowRight, Ear } from 'lucide-react';
import { MINIMAL_PAIRS } from '@/data/pronunciation';
import { speakText } from '@/lib/speech';
import { playCelebrationFanfare, playCorrectChime, playTapTone, playWrongBuzz } from '@/lib/sound-fx';
import { useAppState } from '@/context/AppStateProvider';

type LabTab = 'compare' | 'quiz';

export function PronunciationLabClient() {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const [tab, setTab] = useState<LabTab>('compare');

  // Minimal-pair ear-training quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [targetSide, setTargetSide] = useState<'left' | 'right'>('left');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const currentPair = MINIMAL_PAIRS[quizIdx % MINIMAL_PAIRS.length];
  const targetWord = targetSide === 'left' ? currentPair.left : currentPair.right;

  const startQuiz = () => {
    setTab('quiz');
    setQuizIdx(0);
    setScore(0);
    setCombo(0);
    setFeedback(null);
    setFinished(false);
    const firstSide: 'left' | 'right' = 'left';
    setTargetSide(firstSide);
    speakText(MINIMAL_PAIRS[0][firstSide].word, { rate: 0.92 });
  };

  const handleGuess = (picked: 'left' | 'right') => {
    if (finished || feedback) return;
    if (picked === targetSide) {
      const nextCombo = combo + 1;
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setFeedback({
        ok: true,
        msg: isTW
          ? `耳朵超靈！正是 ${targetWord.word} ${targetWord.ipa}（${targetWord.zhTW}）`
          : `耳朵超灵！正是 ${targetWord.word} ${targetWord.ipa}（${targetWord.zhCN}）`,
      });
      playCorrectChime(nextCombo);
    } else {
      setCombo(0);
      setFeedback({
        ok: false,
        msg: isTW
          ? `剛才讀的是 ${targetWord.word} ${targetWord.ipa}（${targetWord.zhTW}），注意兩者口型差別！`
          : `刚才读的是 ${targetWord.word} ${targetWord.ipa}（${targetWord.zhCN}），注意两者口型差别！`,
      });
      playWrongBuzz();
    }
  };

  const nextQuestion = () => {
    if (quizIdx + 1 >= MINIMAL_PAIRS.length) {
      setFinished(true);
      playCelebrationFanfare();
      return;
    }
    const nextIdx = quizIdx + 1;
    const nextSide: 'left' | 'right' = nextIdx % 2 === 0 ? 'left' : 'right';
    setQuizIdx(nextIdx);
    setTargetSide(nextSide);
    setFeedback(null);
    speakText(MINIMAL_PAIRS[nextIdx][nextSide].word, { rate: 0.92 });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 font-mono-code text-xs font-bold text-[var(--color-primary)]">
            <Ear className="h-3.5 w-3.5" />
            Minimal-Pair Ear Training · 10 Core Chinese-Learner Contrasts
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {isTW ? '華人發音痛點 · 最小對立體實驗室' : '华人发音痛点 · 最小对立体实验室'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            {isTW
              ? '專治 think/sink、vine/wine、light/right、sheep/ship 等 10 組最容易混淆的母語音素，先聽對比與口型指導，再用 10 題盲測練出母語級辨音力。'
              : '专治 think/sink、vine/wine、light/right、sheep/ship 等 10 组最容易混淆的母语音素，先听对比与口型指导，再用 10 题盲测练出母语级辨音力。'}
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setTab('compare')}
            className={[
              'min-h-[40px] rounded-xl px-4 text-xs font-bold transition cursor-pointer',
              tab === 'compare'
                ? 'bg-[var(--color-primary)] text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            ].join(' ')}
          >
            {isTW ? '1. 口型對照精聽' : '1. 口型对照精听'}
          </button>
          <button
            type="button"
            onClick={startQuiz}
            className={[
              'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition cursor-pointer',
              tab === 'quiz'
                ? 'bg-[var(--color-accent)] text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            ].join(' ')}
          >
            <Zap className="h-3.5 w-3.5" />
            {isTW ? '2. 10 題聽音辨詞盲測' : '2. 10 题听音辨词盲测'}
          </button>
        </div>
      </div>

      {tab === 'compare' ? (
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {MINIMAL_PAIRS.map((pair) => (
            <article
              key={pair.id}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm transition hover:border-[var(--color-primary)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-[var(--color-accent-soft)] px-2.5 py-1 font-mono-code text-xs font-extrabold text-[var(--color-accent)]">
                  {pair.contrastLabel}
                </span>
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {isTW ? pair.categoryTW : pair.categoryCN}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[pair.left, pair.right].map((side) => (
                  <button
                    key={side.word}
                    type="button"
                    onClick={() => {
                      playTapTone();
                      speakText(side.word, { rate: 0.9 });
                    }}
                    className="group flex flex-col items-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-left transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/40 cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {side.word}
                      </span>
                      <Volume2 className="h-4 w-4 text-[var(--color-primary)] transition group-hover:scale-110" />
                    </div>
                    <span className="mt-0.5 font-mono-code text-xs text-[var(--text-muted)]">
                      {side.ipa}
                    </span>
                    <span className="mt-1 text-xs font-semibold text-[var(--color-primary)]">
                      {isTW ? side.zhTW : side.zhCN}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-3.5 rounded-2xl bg-[var(--bg-muted)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                <strong className="text-[var(--color-primary)]">
                  {isTW ? '口型要領：' : '口型要领：'}
                </strong>
                {isTW ? pair.mouthTipTW : pair.mouthTipCN}
              </p>

              <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span className="italic">“{pair.sentence}”</span>
                <button
                  type="button"
                  onClick={() => speakText(pair.sentence, { rate: 0.92 })}
                  aria-label={`Read sentence ${pair.sentence}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--color-primary-soft)] px-2.5 py-1 font-bold text-[var(--color-primary)] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {isTW ? '連讀示範' : '连读示范'}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          data-testid="pronunciation-quiz-panel"
          className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 text-center shadow-md sm:p-8"
        >
          {finished ? (
            <div>
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {isTW ? '辨音盲測完成！' : '辨音盲测完成！'}
              </h2>
              <div className="mt-4 font-mono-code text-5xl font-extrabold text-[var(--color-primary)]">
                {score} / {MINIMAL_PAIRS.length}
              </div>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {score >= 8
                  ? isTW
                    ? '母語級金耳朵！你已能精準捕捉關鍵音素差異。'
                    : '母语级金耳朵！你已能精准捕捉关键音素差异。'
                  : isTW
                    ? '再多聽幾遍慢速對照，把容易混的口型徹底練熟！'
                    : '再多听几遍慢速对照，把容易混的口型彻底练熟！'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="btn-tactile inline-flex min-h-[46px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  {isTW ? '再測一輪' : '再测一轮'}
                </button>
                <Link
                  href="/placement"
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-5 text-sm font-bold text-[var(--text-primary)]"
                >
                  {isTW ? '測 60 秒英語定級' : '测 60 秒英语定级'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                <span>
                  {quizIdx + 1} / {MINIMAL_PAIRS.length} · {currentPair.contrastLabel}
                </span>
                <span className="font-mono-code text-[var(--color-primary)]">
                  Score: {score}
                </span>
              </div>

              <button
                type="button"
                onClick={() => speakText(targetWord.word, { rate: 0.9 })}
                aria-label="Play target pronunciation"
                className="btn-tactile mx-auto mt-6 inline-flex h-20 w-20 items-center justify-center rounded-3xl border-b-[#0A4F4A] bg-[var(--color-primary)] text-white shadow-md hover:brightness-105 cursor-pointer"
              >
                <Volume2 className="h-9 w-9" />
              </button>
              <p className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                {isTW ? '剛才聽到的是哪一個單字？' : '刚才听到的是哪一个单词？'}
              </p>
              <button
                type="button"
                onClick={() => speakText(targetWord.word, { rate: 0.7 })}
                className="mt-1 text-xs font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
              >
                0.7x {isTW ? '慢速重播' : '慢速重播'}
              </button>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {(['left', 'right'] as const).map((sideKey) => {
                  const opt = currentPair[sideKey];
                  const isCorrectOpt = Boolean(feedback) && sideKey === targetSide;
                  return (
                    <button
                      key={sideKey}
                      type="button"
                      onClick={() => handleGuess(sideKey)}
                      disabled={Boolean(feedback)}
                      className={[
                        'btn-tactile rounded-2xl border p-5 text-center transition cursor-pointer',
                        isCorrectOpt
                          ? 'border-green-500 border-b-green-700 bg-green-50 dark:bg-green-950/40'
                          : 'border-[var(--border-subtle)] border-b-[#D5CCBC] bg-[var(--bg-canvas)] hover:border-[var(--color-primary)]',
                      ].join(' ')}
                    >
                      <div className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {opt.word}
                      </div>
                      <div className="mt-1 font-mono-code text-xs text-[var(--text-muted)]">
                        {opt.ipa}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[var(--color-primary)]">
                        {isTW ? opt.zhTW : opt.zhCN}
                      </div>
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <div className="mt-5 space-y-3">
                  <div
                    className={[
                      'flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold',
                      feedback.ok
                        ? 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300'
                        : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
                    ].join(' ')}
                  >
                    {feedback.ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    <span>{feedback.msg}</span>
                  </div>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white cursor-pointer"
                  >
                    {quizIdx + 1 >= MINIMAL_PAIRS.length
                      ? isTW
                        ? '查看成績'
                        : '查看成绩'
                      : isTW
                        ? '下一題'
                        : '下一题'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
