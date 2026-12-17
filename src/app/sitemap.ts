import type { MetadataRoute } from 'next';
import { UNITS } from '@/data/units';
import { SCENES, getAllVocab } from '@/data/scenes';

export const dynamic = 'force-static';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://scenelex.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/tracks`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/galaxy`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${SITE_URL}/studio`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/daily`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/placement`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/pronunciation`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/verbs`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/review`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const unitRoutes: MetadataRoute.Sitemap = UNITS.map((u) => ({
    url: `${SITE_URL}/units/${u.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const sceneRoutes: MetadataRoute.Sitemap = SCENES.map((s) => ({
    url: `${SITE_URL}/scenes/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const wordRoutes: MetadataRoute.Sitemap = getAllVocab().map((v) => ({
    url: `${SITE_URL}/words/${v.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  return [...staticRoutes, ...unitRoutes, ...sceneRoutes, ...wordRoutes];
}
