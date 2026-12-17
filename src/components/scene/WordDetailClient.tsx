'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookmarkPlus,
  AlertTriangle,
  Puzzle,
} from 'lucide-react';
import { WordSpeakButtons } from '@/components/scene/WordSpeakButtons';
import { ConnectedSpeechText } from '@/components/scene/ConnectedSpeechText';
import { useAppState } from '@/context/AppStateProvider';
import { getPhonicsBreakdown } from '@/lib/phonics';
import { analyzeMorphology, getConfusableTip } from '@/lib/morphology';
import { playCorrectChime, playTapTone } from '@/lib/sound-fx';
import type { IndexedVocab } from '@/data/scenes';
import type { Hotspot } from '@/types/scenelex';

export function WordDetailClient({
  item,
  related,
}: {
  item: IndexedVocab;
  related: Hotspot[];
}) {
  const { locale, masteredSet, state, markMastered, addToReview } = useAppState();
  const isTW = locale === 'zh-TW';
  const meaning = isTW ? item.zhTW : item.zhCN;
  const altMeaning = isTW ? item.zhCN : item.zhTW;
  const sceneTitleZh = isTW ? item.sceneTitleZhTW : item.sceneTitleZhCN;

  const isMastered = masteredSet.has(item.id);
  const inReviewDeck = Boolean(state.cards[item.id]);
  const phonics = getPhonicsBreakdown(item.word, item.ipa);
  const morphemes = analyzeMorphology(item.word);
  const confusable = getConfusableTip(item.word);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/scenes/${item.sceneSlug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {isTW ? '回到場景' : '回到场景'}：{item.sceneTitleEn} ({sceneTitleZh})
      </Link>

      <article className="mt-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                'inline-flex h-7 w-7 items-center justify-center text-xs font-bold',
                item.kind === 'action'
                  ? 'rounded-lg bg-[var(--color-accent)] text-[var(--on-accent)]'
                  : 'rounded-full bg-[var(--color-primary)] text-[var(--on-primary)]',
              ].join(' ')}
            >
              {item.badge}
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">{item.partOfSpeech}</span>
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]"
              >
                {t === 'core3000' ? '🔑 Core 3000' : t === 'awl' ? '🎓 AWL' : `CEFR ${t}`}
              </span>
            ))}
          </div>

          {/* Direct FSRS & Mastery Action Hooks */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playTapTone();
                addToReview(item.id);
              }}
              className={[
                'inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition cursor-pointer',
                inReviewDeck
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              {inReviewDeck
                ? isTW ? '已在 FSRS 複習隊列' : '已在 FSRS 复习队列'
                : isTW ? '加入 FSRS 複習' : '加入 FSRS 复习'}
            </button>
            <button
              type="button"
              onClick={() => {
                playCorrectChime();
                markMastered(item.id);
              }}
              className={[
                'inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition cursor-pointer',
                isMastered
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[var(--bg-muted)] text-[var(--text-primary)] hover:bg-emerald-600 hover:text-white',
              ].join(' ')}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isMastered
                ? isTW ? '已掌握 ✓' : '已掌握 ✓'
                : isTW ? '標記已掌握' : '标记已掌握'}
            </button>
          </div>
        </div>

        <h1 className="mt-3 font-display text-4xl font-bold text-[var(--text-primary)]">{item.word}</h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
          <p className="font-mono-code text-base text-[var(--text-muted)]">{item.ipa}</p>
          {phonics.syllableCount > 1 && (
            <span
              data-testid="word-phonics-breakdown"
              className="inline-flex items-center gap-0.5 rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-muted)]"
            >
              {phonics.chunks.map((c, i) => (
                <span key={i}>
                  {i > 0 && <span className="mx-0.5 opacity-40">·</span>}
                  <span className={c.stressed ? 'font-extrabold text-[var(--color-primary)] uppercase' : ''}>
                    {c.text}
                  </span>
                </span>
              ))}
              <span className="ml-1.5 text-[10px] opacity-75">
                ({phonics.syllableCount} {isTW ? '音節' : '音节'})
              </span>
            </span>
          )}
        </div>

        <p className="mt-3 text-xl font-bold text-[var(--color-primary)]">
          {meaning}
          {altMeaning !== meaning && (
            <span className="ml-2 text-base font-medium text-[var(--text-muted)]">
              （{isTW ? '簡' : '繁'}：{altMeaning}）
            </span>
          )}
        </p>

        <WordSpeakButtons word={item.word} example={item.example.en} />

        {/* Prefix / Root / Suffix Morphology Anatomy */}
        {morphemes.length > 0 && (
          <div
            data-testid="word-morphology-card"
            className="mt-5 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20"
          >
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Puzzle className="h-3.5 w-3.5" />
              {isTW ? '詞根詞綴結構拆解 Morphology' : '词根词缀结构拆解 Morphology'}
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {morphemes.map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-indigo-200/70 bg-white px-3 py-1.5 text-xs dark:border-indigo-800/60 dark:bg-slate-900/70"
                >
                  <span className="font-mono-code font-extrabold text-indigo-700 dark:text-indigo-300">
                    {m.part}
                  </span>
                  <span className="ml-1.5 text-[var(--text-muted)]">
                    {isTW ? m.meaningZhTW : m.meaningZhCN}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confusable Twin Alert Card */}
        {confusable && (
          <div
            data-testid="word-confusable-card"
            className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30"
          >
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              {isTW ? '高頻易混詞警示 Confusable Pair' : '高频易混词警示 Confusable Pair'}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
              {isTW ? confusable.tipZhTW : confusable.tipZhCN}
            </p>
          </div>
        )}

        <div className="mt-6 space-y-4 rounded-2xl bg-[var(--bg-muted)] p-5">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {isTW ? '高頻搭配 Collocation' : '高频搭配 Collocation'}
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">{item.collocation}</p>
          </div>
          <div className="border-t border-[var(--border-subtle)] pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {isTW ? '實境例句 Contextual Example' : '实景例句 Contextual Example'}
            </h2>
            <div className="mt-1">
              <ConnectedSpeechText sentence={item.example.en} locale={locale} />
            </div>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {isTW ? item.example.zhTW : item.example.zhCN}
            </p>
          </div>
        </div>

        {/* SEO-to-App Interactive Hook */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--color-primary-soft)] p-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-primary)]">
              <Sparkles className="h-4 w-4" />
              {isTW
                ? `在全景互動圖裡徹底記住「${item.word}」`
                : `在全景互动图里彻底记住「${item.word}」`}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {isTW
                ? `剛查完這個詞？去《${sceneTitleZh}》場景測測圖裡其他 15+ 個高頻詞你認識幾個！`
                : `刚查完这个词？去《${sceneTitleZh}》场景测测图里其他 15+ 个高频词你认识几个！`}
            </p>
          </div>
          <Link
            href={`/scenes/${item.sceneSlug}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-bold text-[var(--on-primary)]"
          >
            {isTW ? '進入互動場景盲測' : '进入互动场景盲测'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>

      {/* Internal Linking Matrix */}
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '同場景關聯詞彙' : '同场景关联词汇'}（{item.sceneTitleEn}）
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {related.map((h) => (
              <Link
                key={h.id}
                href={`/words/${h.vocab.slug}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 transition hover:border-[var(--color-primary)]"
              >
                <p className="text-sm font-bold text-[var(--text-primary)]">{h.vocab.word}</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
