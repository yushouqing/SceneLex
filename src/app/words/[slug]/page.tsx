import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { getAllVocab, getSceneBySlug, getVocabBySlug } from '@/data/scenes';
import { WordSpeakButtons } from '@/components/scene/WordSpeakButtons';

export function generateStaticParams() {
  return getAllVocab().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getVocabBySlug(slug);
  if (!item) return { title: 'Word Not Found' };
  return {
    title: `${item.word} (${item.zhCN}) 英文图解、发音与实景用法`,
    description: `${item.word} ${item.ipa} — ${item.zhCN} / ${item.zhTW}。高频搭配：${item.collocation}。例句：${item.example.en}`,
  };
}

export default async function WordPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getVocabBySlug(slug);
  if (!item) notFound();

  const parentScene = getSceneBySlug(item.sceneSlug);
  const related = parentScene
    ? parentScene.hotspots.filter((h) => h.vocab.slug !== item.slug).slice(0, 6)
    : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: item.word,
    description: `${item.zhCN} (${item.zhTW}) — ${item.example.en}`,
    inDefinedTermSet: `SceneLex ${item.sceneTitleEn}`,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/scenes/${item.sceneSlug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        回到场景：{item.sceneTitleEn} ({item.sceneTitleZhCN})
      </Link>

      <article className="mt-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              'inline-flex h-7 w-7 items-center justify-center text-xs font-bold text-white',
              item.kind === 'action' ? 'rounded-lg bg-[var(--color-accent)]' : 'rounded-full bg-[var(--color-primary)]',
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
          {item.zhCN}
          {item.zhTW !== item.zhCN && (
            <span className="ml-2 text-base font-medium text-[var(--text-muted)]">（繁：{item.zhTW}）</span>
          )}
        </p>

        <WordSpeakButtons word={item.word} example={item.example.en} />

        <div className="mt-6 space-y-4 rounded-2xl bg-[var(--bg-muted)] p-5">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              高频搭配 Collocation
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">{item.collocation}</p>
          </div>
          <div className="border-t border-[var(--border-subtle)] pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              实景例句 Contextual Example
            </h2>
            <p className="mt-1 text-base text-[var(--text-primary)]">{item.example.en}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{item.example.zhCN}</p>
          </div>
        </div>

        {/* SEO-to-App Interactive Hook */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--color-primary-soft)] p-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-primary)]">
              <Sparkles className="h-4 w-4" />
              在全景互动图里彻底记住「{item.word}」
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              刚查完这个词？去《{item.sceneTitleZhCN}》场景测测图里其他 15+ 个高频词你认识几个！
            </p>
          </div>
          <Link
            href={`/scenes/${item.sceneSlug}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-bold text-white"
          >
            进入互动场景盲测
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>

      {/* Internal Linking Matrix */}
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">同场景关联词汇（{item.sceneTitleEn}）</h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {related.map((h) => (
              <Link
                key={h.id}
                href={`/words/${h.vocab.slug}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 transition hover:border-[var(--color-primary)]"
              >
                <p className="text-sm font-bold text-[var(--text-primary)]">{h.vocab.word}</p>
                <p className="text-xs text-[var(--text-muted)]">{h.vocab.zhCN}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
