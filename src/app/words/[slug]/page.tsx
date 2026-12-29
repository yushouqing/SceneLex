import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllVocab, getSceneBySlug, getVocabBySlug } from '@/data/scenes';
import { withBasePath } from '@/lib/base-path';
import { getClayArtworkUrl } from '@/components/illustrations/ClayArtworkMap';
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
  const parentScene = getSceneBySlug(item.sceneSlug);
  const ogImage =
    (parentScene ? getClayArtworkUrl(parentScene.id) : undefined) ??
    withBasePath('/scenes/kitchen-vocabulary.webp');
  const title = `${item.word} (${item.zhCN}) 英文图解、真人发音与实景用法`;
  const description = `${item.word} ${item.ipa} — ${item.zhCN} / ${item.zhTW}。高频搭配：${item.collocation}。例句：${item.example.en}`;
  return {
    title,
    description,
    alternates: { canonical: `/words/${item.slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 760, alt: item.word }],
    },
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

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTerm',
      name: item.word,
      description: `${item.zhCN} (${item.zhTW}) — ${item.example.en}`,
      inDefinedTermSet: `SceneLex ${item.sceneTitleEn}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SceneLex 词境', item: '/' },
        { '@type': 'ListItem', position: 2, name: item.sceneTitleEn, item: `/scenes/${item.sceneSlug}` },
        { '@type': 'ListItem', position: 3, name: item.word, item: `/words/${item.slug}` },
      ],
    },
  ];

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
