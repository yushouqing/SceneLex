'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, Volume2, Copy, Check, RotateCcw, ArrowRight } from 'lucide-react';
import { SCENES } from '@/data/scenes';
import { formatDailyShareCard, getDailyChallenge, getTodayDateString } from '@/lib/daily-challenge';
import { speakText } from '@/lib/speech';
import { LivingSceneCanvas } from '@/components/scene/LivingSceneCanvas';
import { useAppState } from '@/context/AppStateProvider';
import type { Hotspot } from '@/types/scenelex';

export function DailyChallengeClient() {
  const { locale, masteredSet, markMastered, addToReview, recordDailyResult } = useAppState();
  const todayStr = useMemo(() => getTodayDateString(), []);
  const challenge = useMemo(() => getDailyChallenge(todayStr, SCENES, 10), [todayStr]);

  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [copied, setCopied] = useState(false);

  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const finished = results.length >= challenge.items.length;
  const currentTarget = !finished ? challenge.items[idx] : null;

  const handleSelectHotspot = useCallback(
    (hotspot: Hotspot) => {
      if (finished || !currentTarget || lockRef.current) return;
      lockRef.current = true;

      const isCorrect = hotspot.id === currentTarget.id;
      const nextResults = [...results, isCorrect];
      setResults(nextResults);
      setFeedbackMap(
        isCorrect ? { [hotspot.id]: 'correct' } : { [hotspot.id]: 'wrong', [currentTarget.id]: 'correct' }
      );

      if (isCorrect) {
        markMastered(currentTarget.vocab.id, challenge.scene.slug);
        speakText(currentTarget.vocab.word);
      } else {
        addToReview(currentTarget.vocab.id);
      }

      if (nextResults.length >= challenge.items.length) {
        recordDailyResult({
          date: todayStr,
          sceneSlug: challenge.scene.slug,
          results: nextResults,
          score: nextResults.filter(Boolean).length,
          total: nextResults.length,
        });
      }

      timerRef.current = setTimeout(() => {
        setIdx((i) => i + 1);
        setFeedbackMap({});
        lockRef.current = false;
      }, 600);
    },
    [finished, currentTarget, results, markMastered, addToReview, recordDailyResult, todayStr, challenge]
  );

  const shareText = useMemo(
    () => formatDailyShareCard(challenge, results, locale),
    [challenge, results, locale]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(shareText);
    } catch {
      // Fallback visual confirmation
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    lockRef.current = false;
    setIdx(0);
    setResults([]);
    setFeedbackMap({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 font-mono-code text-xs font-bold text-[var(--color-accent)]">
            <CalendarCheck className="h-3.5 w-3.5" />
            Daily Challenge #{challenge.challengeNumber} · {todayStr}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
            {locale === 'zh-TW' ? '每日一圖盲測挑戰' : '每日一图盲测挑战'}：
            <span className="text-[var(--color-primary)]">
              {locale === 'zh-TW' ? challenge.scene.title.zhTW : challenge.scene.title.zhCN}
            </span>
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {locale === 'zh-TW'
              ? '全球每日同一套 10 題，不需登入。一鍵複製 Wordle 風格戰績卡分享給好友比拼！'
              : '全球每日同一套 10 题，免登录。完成后一键生成 Wordle 风格战绩卡发朋友圈/小红书！'}
          </p>
        </div>

        {/* Live Wordle squares strip */}
        <div className="flex items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 shadow-sm">
          {challenge.items.map((item, i) => {
            const r = results[i];
            return (
              <span
                key={item.id}
                className={[
                  'h-5 w-5 rounded-md transition',
                  r === true
                    ? 'bg-green-500'
                    : r === false
                      ? 'bg-red-500'
                      : i === idx
                        ? 'border-2 border-[var(--color-accent)] bg-[var(--color-accent-soft)]'
                        : 'bg-[var(--bg-muted)]',
                ].join(' ')}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <LivingSceneCanvas
            scene={challenge.scene}
            selectedId={null}
            masteredIds={masteredSet}
            blindMode={true}
            showChinese={false}
            locale={locale}
            feedbackMap={feedbackMap}
            onSelectHotspot={handleSelectHotspot}
          />
        </div>

        <div className="lg:col-span-4">
          {!finished && currentTarget ? (
            <div className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--bg-card)] p-6 shadow-sm">
              <p className="font-mono-code text-xs font-bold text-[var(--color-accent)]">
                QUESTION {idx + 1} / {challenge.items.length}
              </p>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                {locale === 'zh-TW' ? '在左側圖中找出並點擊：' : '在左侧图中找出并点击：'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">{currentTarget.vocab.word}</h2>
              <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                {locale === 'zh-TW' ? currentTarget.vocab.zhTW : currentTarget.vocab.zhCN}
              </p>
              <button
                type="button"
                onClick={() => speakText(currentTarget.vocab.word)}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                {locale === 'zh-TW' ? '播放發音' : '播放发音'}
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-green-300 bg-[var(--bg-card)] p-6 shadow-md dark:border-green-800">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {locale === 'zh-TW' ? '今日挑戰完成！' : '今日挑战完成！'}
              </h2>
              <p className="mt-1 font-mono-code text-xl font-bold text-green-600">
                {results.filter(Boolean).length} / {results.length}
              </p>

              <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-[var(--bg-muted)] p-4 font-sans text-xs leading-relaxed text-[var(--text-primary)]">
                {shareText}
              </pre>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied
                    ? locale === 'zh-TW'
                      ? '已複製戰績卡！快去貼給好友'
                      : '已复制战绩卡！快去分享'
                    : locale === 'zh-TW'
                      ? '一鍵複製戰績分享卡'
                      : '一键复制战绩分享卡'}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {locale === 'zh-TW' ? '重新挑戰' : '重新挑战'}
                  </button>
                  <Link
                    href={`/scenes/${challenge.scene.slug}`}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl bg-[var(--color-primary-soft)] text-xs font-semibold text-[var(--color-primary)]"
                  >
                    {locale === 'zh-TW' ? '精學本場景' : '精学本场景'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
