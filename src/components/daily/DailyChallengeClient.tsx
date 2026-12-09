'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, Volume2, Copy, Check, RotateCcw, ArrowRight } from 'lucide-react';
import { SCENES, TOPIC_VISUALS } from '@/data/scenes';
import { formatDailyShareCard, getDailyChallenge, getTodayDateString } from '@/lib/daily-challenge';
import { speakText } from '@/lib/speech';
import { playCelebrationFanfare, playCorrectChime, playWrongBuzz } from '@/lib/sound-fx';
import { LivingSceneCanvas } from '@/components/scene/LivingSceneCanvas';
import { useAppState } from '@/context/AppStateProvider';
import type { Hotspot } from '@/types/scenelex';

export function DailyChallengeClient() {
  const { state, hydrated, locale, masteredSet, markMastered, addToReview, recordDailyResult } = useAppState();
  const [todayStr, setTodayStr] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [audioUnsupported, setAudioUnsupported] = useState(false);

  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const restoredRef = useRef(false);

  useEffect(() => {
    if (!hydrated) return;
    const today = getTodayDateString();
    setTodayStr(today);
    if (!restoredRef.current) {
      restoredRef.current = true;
      const existing = state.dailyRecords[today];
      if (existing && existing.results.length > 0) {
        setResults(existing.results);
        setIdx(existing.results.length);
      }
    }
  }, [hydrated, state.dailyRecords]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const challenge = useMemo(
    () => (todayStr ? getDailyChallenge(todayStr, SCENES, 10) : null),
    [todayStr]
  );

  const finished = Boolean(challenge && idx >= challenge.items.length);
  const currentTarget = challenge && !finished ? challenge.items[idx] : null;

  const triggerSpeak = useCallback((text: string) => {
    const res = speakText(text);
    if (!res.supported) setAudioUnsupported(true);
  }, []);

  const handleSelectHotspot = useCallback(
    (hotspot: Hotspot) => {
      if (!challenge || !todayStr || finished || !currentTarget || lockRef.current) return;
      lockRef.current = true;

      const isCorrect = hotspot.id === currentTarget.id;
      const nextResults = [...results, isCorrect];
      setResults(nextResults);
      setFeedbackMap(
        isCorrect ? { [hotspot.id]: 'correct' } : { [hotspot.id]: 'wrong', [currentTarget.id]: 'correct' }
      );

      if (isCorrect) {
        playCorrectChime(nextResults.filter(Boolean).length);
        markMastered(currentTarget.vocab.id, challenge.scene.slug);
        triggerSpeak(currentTarget.vocab.word);
      } else {
        playWrongBuzz();
        addToReview(currentTarget.vocab.id);
      }

      if (nextResults.length >= challenge.items.length) {
        playCelebrationFanfare();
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
    [challenge, todayStr, finished, currentTarget, results, markMastered, addToReview, recordDailyResult, triggerSpeak]
  );

  const shareText = useMemo(
    () => (challenge ? formatDailyShareCard(challenge, results, locale) : ''),
    [challenge, results, locale]
  );

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('failed');
      return;
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('failed');
    }
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    lockRef.current = false;
    setIdx(0);
    setResults([]);
    setFeedbackMap({});
    setCopyState('idle');
  };

  if (!hydrated || !challenge || !todayStr) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-10 w-64 animate-pulse rounded-xl bg-[var(--bg-muted)]" />
        <div className="mt-6 h-[420px] w-full animate-pulse rounded-2xl bg-[var(--bg-muted)]" />
      </div>
    );
  }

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
        <div
          aria-label={`${results.length} of ${challenge.items.length} answered`}
          className="flex items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 shadow-sm"
        >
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
            topicVisual={TOPIC_VISUALS[challenge.scene.id] ?? null}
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
                onClick={() => triggerSpeak(currentTarget.vocab.word)}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] text-sm font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                {locale === 'zh-TW' ? '播放發音' : '播放发音'}
              </button>
              {audioUnsupported && (
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  {locale === 'zh-TW' ? '目前瀏覽器不支援語音朗讀，請參考上方單字與音標。' : '当前浏览器不支持语音合成，请结合文字与音标作答。'}
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-green-300 bg-[var(--bg-card)] p-6 shadow-md dark:border-green-800">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {locale === 'zh-TW' ? '今日挑戰完成！' : '今日挑战完成！'}
              </h2>
              <p className="mt-1 font-mono-code text-xl font-bold text-green-600 dark:text-green-400">
                {results.filter(Boolean).length} / {results.length}
              </p>

              <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-[var(--bg-muted)] p-4 font-sans text-xs leading-relaxed text-[var(--text-primary)]">
                {shareText}
              </pre>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--on-accent)] transition hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  {copyState === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copyState === 'copied'
                    ? locale === 'zh-TW'
                      ? '已複製戰績卡！快去貼給好友'
                      : '已复制战绩卡！快去分享'
                    : copyState === 'failed'
                      ? locale === 'zh-TW'
                        ? '瀏覽器禁止自動複製，請手動選取上方文字'
                        : '当前环境不支持自动复制，请长按或手动复制上方文本'
                      : locale === 'zh-TW'
                        ? '一鍵複製戰績分享卡'
                        : '一键复制战绩分享卡'}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {locale === 'zh-TW' ? '重新挑戰' : '重新挑战'}
                  </button>
                  <Link
                    href={`/scenes/${challenge.scene.slug}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[var(--color-primary-soft)] text-xs font-semibold text-[var(--color-primary)]"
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
