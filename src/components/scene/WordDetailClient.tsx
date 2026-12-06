'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { WordSpeakButtons } from '@/components/scene/WordSpeakButtons';
import { useAppState } from '@/context/AppStateProvider';
import type { IndexedVocab } from '@/data/scenes';
import type { Hotspot } from '@/types/scenelex';

export function WordDetailClient({
  item,
  related,
}: {
  item: IndexedVocab;
  related: Hotspot[];
}) {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const meaning = isTW ? item.zhTW : item.zhCN;
  const altMeaning = isTW ? item.zhCN : item.zhTW;
  const sceneTitleZh = isTW ? item.sceneTitleZhTW : item.sceneTitleZhCN;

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

        <h1 className="mt-3 font-display text-4xl font-bold text-[var(--text-primary)]">{item.word}</h1>
        <p className="mt-1 font-mono-code text-base text-[var(--text-muted)]">{item.ipa}</p>
        <p className="mt-3 text-xl font-bold text-[var(--color-primary)]">
          {meaning}
          {altMeaning !== meaning && (
            <span className="ml-2 text-base font-medium text-[var(--text-muted)]">
              （{isTW ? '簡' : '繁'}：{altMeaning}）
            </span>
          )}
        </p>

        <WordSpeakButtons word={item.word} example={item.example.en} />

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
            <p className="mt-1 text-base text-[var(--text-primary)]">{item.example.en}</p>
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
