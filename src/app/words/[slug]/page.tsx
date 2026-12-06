import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllVocab, getSceneBySlug, getVocabBySlug } from '@/data/scenes';
import { WordDetailClient } from '@/components/scene/WordDetailClient';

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WordDetailClient item={item} related={related} />
    </>
  );
}
