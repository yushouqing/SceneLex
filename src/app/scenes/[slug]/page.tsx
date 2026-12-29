import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SCENES, TOPIC_VISUALS, getSceneBySlug } from '@/data/scenes';
import { getUnitById } from '@/data/units';
import { withBasePath } from '@/lib/base-path';
import { getClayArtworkUrl } from '@/components/illustrations/ClayArtworkMap';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';

export function generateStaticParams() {
  return SCENES.map((scene) => ({ slug: scene.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scene = getSceneBySlug(slug);
  if (!scene) return { title: 'Scene Not Found' };
  const ogImage = getClayArtworkUrl(scene.id) ?? withBasePath('/scenes/kitchen-vocabulary.webp');
  const title = `${scene.topicCode} ${scene.title.en} (${scene.title.zhCN}) 图解英语互动场景`;
  const description = `${scene.subtitle.zhCN} ${scene.subtitle.en}`;
  return {
    title,
    description,
    alternates: { canonical: `/scenes/${scene.slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 760, alt: scene.title.en }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ScenePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scene = getSceneBySlug(slug);
  if (!scene) notFound();

  const idx = SCENES.findIndex((s) => s.slug === scene.slug);
  const prevRaw = idx > 0 ? SCENES[idx - 1] : null;
  const nextRaw = idx >= 0 && idx < SCENES.length - 1 ? SCENES[idx + 1] : null;
  const prevScene = prevRaw
    ? { slug: prevRaw.slug, topicCode: prevRaw.topicCode, title: prevRaw.title }
    : null;
  const nextScene = nextRaw
    ? { slug: nextRaw.slug, topicCode: nextRaw.topicCode, title: nextRaw.title }
    : null;
  const topicVisual = TOPIC_VISUALS[scene.id] ?? null;
  const unit = getUnitById(scene.unitId);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: `${scene.title.en} — ${scene.title.zhCN}`,
      description: scene.subtitle.en,
      educationalLevel: 'CEFR A1-B2',
      inLanguage: ['en', 'zh-CN', 'zh-TW'],
      isAccessibleForFree: true,
      learningResourceType: 'Interactive 3D Clay Picture Dictionary Scene',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SceneLex 词境', item: '/' },
        ...(unit
          ? [{ '@type': 'ListItem', position: 2, name: `Unit ${unit.number}: ${unit.zhCN}`, item: `/units/${unit.id}` }]
          : []),
        {
          '@type': 'ListItem',
          position: unit ? 3 : 2,
          name: `${scene.topicCode} ${scene.title.en}`,
          item: `/scenes/${scene.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SceneStudioClient
        scene={scene}
        topicVisual={topicVisual}
        prevScene={prevScene}
        nextScene={nextScene}
      />
    </>
  );
}
