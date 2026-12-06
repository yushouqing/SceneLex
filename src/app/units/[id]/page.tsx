import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UNITS, getUnitById } from '@/data/units';
import { getSceneByUnitId } from '@/data/scenes';
import { UnitHubClient } from '@/components/atlas/UnitHubClient';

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
  if (!unit) return { title: 'Unit Not Found' };
  return {
    title: `Unit ${unit.number}: ${unit.en} (${unit.zhCN}) — 词境 SceneLex`,
    description: `${unit.summary.zhCN} ${unit.summary.en}`,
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
      <UnitHubClient unit={unit} scene={scene} />
    </>
  );
}
