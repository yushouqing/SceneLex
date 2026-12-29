import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UNITS, getUnitById } from '@/data/units';
import { TOPIC_VISUALS, getSceneByUnitId, getScenesByUnitId, isFlagshipScene } from '@/data/scenes';
import { withBasePath } from '@/lib/base-path';
import { getClayArtworkUrl } from '@/components/illustrations/ClayArtworkMap';
import { UnitHubClient, type UnitTopicSummary } from '@/components/atlas/UnitHubClient';
import type { SprintWordItem } from '@/components/atlas/UnitSprintModal';

export function generateStaticParams() {
  return UNITS.map((unit) => ({ id: unit.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const unit = getUnitById(id);
  const scene = unit ? getSceneByUnitId(unit.id) : undefined;
  if (!unit) return { title: 'Unit Not Found' };
  const ogImage = (scene ? getClayArtworkUrl(scene.id) : undefined) ?? withBasePath('/scenes/kitchen-vocabulary.webp');
  const title = `Unit ${unit.number}: ${unit.en} (${unit.zhCN}) — 词境 SceneLex`;
  const description = `${unit.summary.zhCN} ${unit.summary.en}`;
  return {
    title,
    description,
    alternates: { canonical: `/units/${unit.id}` },
    openGraph: {
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 760, alt: unit.en }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const unit = getUnitById(id);
  const scene = unit ? getSceneByUnitId(unit.id) : undefined;
  if (!unit || !scene) notFound();

  const unitScenes = getScenesByUnitId(unit.id);
  const topicSummaries: UnitTopicSummary[] = unitScenes.map((s) => ({
    slug: s.slug,
    sceneId: s.id,
    topicCode: s.topicCode,
    vocabIds: s.hotspots.map((h) => h.vocab.id),
    isFlagship: isFlagshipScene(s.slug),
    topicVisual: TOPIC_VISUALS[s.id] ?? null,
  }));

  // Sample up to 36 interleaved words across ALL topics inside this unit for 60s Sprint
  const sprintPool: SprintWordItem[] = [];
  const seenSprintIds = new Set<string>();
  for (const s of unitScenes) {
    for (const h of s.hotspots.slice(0, 4)) {
      if (!seenSprintIds.has(h.vocab.id)) {
        seenSprintIds.add(h.vocab.id);
        sprintPool.push({
          id: h.vocab.id,
          word: h.vocab.word,
          ipa: h.vocab.ipa,
          zhCN: h.vocab.zhCN,
          zhTW: h.vocab.zhTW,
          topicCode: s.topicCode,
        });
      }
      if (sprintPool.length >= 36) break;
    }
    if (sprintPool.length >= 36) break;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `Unit ${unit.number}: ${unit.en} (${unit.zhCN})`,
    description: unit.summary.en,
    inLanguage: ['en', 'zh-CN', 'zh-TW'],
    isAccessibleForFree: true,
    numberOfCredits: unit.topics.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UnitHubClient unit={unit} scene={scene} topicSummaries={topicSummaries} sprintPool={sprintPool} />
    </>
  );
}
