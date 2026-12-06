import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SCENES, getSceneBySlug } from '@/data/scenes';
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
  return {
    title: `${scene.title.en} (${scene.title.zhCN}) 图解英语互动场景`,
    description: `${scene.subtitle.zhCN} ${scene.subtitle.en}`,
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${scene.title.en} — ${scene.title.zhCN}`,
    description: scene.subtitle.en,
    educationalLevel: 'CEFR A1-B2',
    inLanguage: ['en', 'zh-CN', 'zh-TW'],
    isAccessibleForFree: true,
    learningResourceType: 'Interactive Picture Dictionary Scene',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SceneStudioClient scene={scene} />
    </>
  );
}
