'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, Volume2, Shuffle } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { shuffleAvoidingSameOrder } from '@/lib/shuffle';
import type { GrammarExercise, Locale, SceneData } from '@/types/scenelex';

function buildShuffledExercises(exercises: GrammarExercise[]): GrammarExercise[] {
  return shuffleAvoidingSameOrder(exercises).map((ex) => ({
    ...ex,
    options: shuffleAvoidingSameOrder(ex.options),
  }));
}

interface SentenceGrammarLabProps {
  scene: SceneData;
  locale: Locale;
}

export function SentenceGrammarLab({ scene, locale }: SentenceGrammarLabProps) {
  const [exercises, setExercises] = useState<GrammarExercise[]>(() =>
    buildShuffledExercises(scene.grammarExercises)
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const prevSceneIdRef = useRef(scene.id);

  useEffect(() => {
    if (prevSceneIdRef.current === scene.id) return;
    prevSceneIdRef.current = scene.id;
    setExercises(buildShuffledExercises(scene.grammarExercises));
    setAnswers({});
  }, [scene.id, scene.grammarExercises]);

  const handleReshuffle = () => {
    setExercises(buildShuffledExercises(exercises));
    setAnswers({});
  };

  const tipTitle = locale === 'zh-TW' ? scene.grammarTip.title.zhTW : scene.grammarTip.title.zhCN;
  const correctCount = exercises.filter((ex) => answers[ex.id] === ex.answer).length;

  return (
    <div data-testid="sentence-grammar-lab" className="space-y-5">
      {/* Micro-Grammar Guide */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
        <div className="flex items-center gap-2 text-[var(--color-primary)]">
          <Sparkles className="h-4 w-4" />
          <h3 className="text-base font-bold">{tipTitle}</h3>
        </div>
        <ul className="mt-3 space-y-2">
          {scene.grammarTip.rules.map((rule, idx) => (
            <li key={idx} className="rounded-xl bg-[var(--bg-muted)] p-3 text-sm">
              <p className="font-medium text-[var(--text-primary)]">{rule.en}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {locale === 'zh-TW' ? rule.zhTW : rule.zhCN}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Sentence Builder Drills */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            {locale === 'zh-TW' ? '動靜聯動拼句特訓' : '动静联动拼句特训'}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReshuffle}
              aria-label={locale === 'zh-TW' ? '重新洗牌' : '重新洗牌'}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
            >
              <Shuffle className="h-3 w-3" />
              {locale === 'zh-TW' ? '重新洗牌' : '重新洗牌'}
            </button>
            <span className="font-mono-code text-xs font-semibold text-[var(--color-primary)]">
              {correctCount} / {exercises.length}
            </span>
          </div>
        </div>

        {exercises.map((ex, idx) => {
          const picked = answers[ex.id];
          const isCorrect = picked === ex.answer;
          const fullSentence = `${ex.sentenceBefore}${picked ?? '___'}${ex.sentenceAfter}`;

          return (
            <div
              key={ex.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm"
            >
              <p className="text-xs font-medium text-[var(--text-muted)]">
                #{idx + 1} · {locale === 'zh-TW' ? ex.prompt.zhTW : ex.prompt.zhCN}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  {ex.sentenceBefore}
                  <span
                    className={[
                      'mx-1 inline-block rounded-lg px-2 py-0.5 font-mono-code',
                      !picked
                        ? 'border border-dashed border-[var(--color-primary)] text-[var(--color-primary)]'
                        : isCorrect
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
                    ].join(' ')}
                  >
                    {picked ?? '____'}
                  </span>
                  {ex.sentenceAfter}
                </p>
                {picked && isCorrect && (
                  <button
                    type="button"
                    onClick={() => speakText(fullSentence)}
                    aria-label="Play complete sentence"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {ex.options.map((opt) => {
                  const chosen = picked === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isCorrect}
                      onClick={() => setAnswers((prev) => ({ ...prev, [ex.id]: opt }))}
                      className={[
                        'min-h-[40px] rounded-xl border px-3.5 text-sm font-semibold transition cursor-pointer disabled:cursor-default',
                        chosen && isCorrect
                          ? 'border-green-600 bg-green-600 text-white'
                          : chosen && !isCorrect
                            ? 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
                      ].join(' ')}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-[var(--bg-muted)] p-3 text-xs">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <p className="text-[var(--text-primary)]">
                    {locale === 'zh-TW' ? ex.explanation.zhTW : ex.explanation.zhCN}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
