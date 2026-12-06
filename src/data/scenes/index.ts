import { classroomEverydayScene } from './classroom-everyday';
import { dailyRoutinesScene } from './daily-routines-feelings';
import { kitchenScene } from './kitchen';
import { coffeeShopScene } from './coffee-shop';
import { wardrobeClothingScene } from './wardrobe-clothing-care';
import { healthInsuranceScene } from './health-insurance';
import { communityCyberScene } from './community-cyber-safety';
import { airportTravelScene } from './airport-travel-hub';
import { jobInterviewScene } from './job-interview-soft-skills';
import { workplaceItScene } from './workplace-it-office';
import { academicWritingScene } from './academic-writing-research';
import { recreationHobbiesScene } from './recreation-sports-hobbies';
import { buildAllTopicScenes } from '@/data/topics';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import { CLAY_HOTSPOT_OVERRIDES } from '@/components/illustrations/ClayArtworkMap';
import type { SceneData, VocabItem } from '@/types/scenelex';

function applyCalibratedClayHotspots(scene: SceneData): SceneData {
  const overrides = CLAY_HOTSPOT_OVERRIDES[scene.id];
  if (!overrides) return scene;
  return {
    ...scene,
    hotspots: scene.hotspots.map((h) => {
      const box = overrides[h.id];
      return box ? { ...h, ...box } : h;
    }),
  };
}

/**
 * 12 bespoke panoramic flagship scenes (one anchor per life domain).
 */
export const FLAGSHIP_SCENES: SceneData[] = [
  classroomEverydayScene,
  dailyRoutinesScene,
  kitchenScene,
  coffeeShopScene,
  wardrobeClothingScene,
  healthInsuranceScene,
  communityCyberScene,
  airportTravelScene,
  jobInterviewScene,
  workplaceItScene,
  academicWritingScene,
  recreationHobbiesScene,
].map(applyCalibratedClayHotspots);

export const FLAGSHIP_SCENE_IDS = new Set<string>(FLAGSHIP_SCENES.map((s) => s.id));
export const FLAGSHIP_SCENE_SLUGS = new Set<string>(FLAGSHIP_SCENES.map((s) => s.slug));

const reservedFlagshipVocabSlugs = FLAGSHIP_SCENES.flatMap((s) =>
  s.hotspots.map((h) => h.vocab.slug)
);

const { topicScenes, topicVisuals } = buildAllTopicScenes(reservedFlagshipVocabSlugs);

export const TOPIC_VISUALS: Record<string, TopicVisualMetadata> = topicVisuals;

function compareTopicCodes(a: string, b: string): number {
  const [aMajor = 0, aMinor = 0] = a.split('.').map(Number);
  const [bMajor = 0, bMinor = 0] = b.split('.').map(Number);
  if (aMajor !== bMajor) return aMajor - bMajor;
  return aMinor - bMinor;
}

/**
 * Complete catalog of all 168 interactive scenes (12 Flagship Panoramic Scenes
 * + 156 Illustrated Unit Topic Boards), sorted strictly in curriculum order 1.1 → 12.15.
 */
export const SCENES: SceneData[] = [...FLAGSHIP_SCENES, ...topicScenes].sort((a, b) =>
  compareTopicCodes(a.topicCode, b.topicCode)
);

const SCENE_BY_SLUG = new Map<string, SceneData>(SCENES.map((s) => [s.slug, s]));
const SCENE_BY_CODE = new Map<string, SceneData>(SCENES.map((s) => [s.topicCode, s]));
const FLAGSHIP_BY_UNIT = new Map<string, SceneData>(FLAGSHIP_SCENES.map((s) => [s.unitId, s]));
const SCENES_BY_UNIT = new Map<string, SceneData[]>();

for (const scene of SCENES) {
  const bucket = SCENES_BY_UNIT.get(scene.unitId);
  if (bucket) {
    bucket.push(scene);
  } else {
    SCENES_BY_UNIT.set(scene.unitId, [scene]);
  }
}

export function isFlagshipScene(sceneIdOrSlug: string): boolean {
  return FLAGSHIP_SCENE_IDS.has(sceneIdOrSlug) || FLAGSHIP_SCENE_SLUGS.has(sceneIdOrSlug);
}

export function getSceneBySlug(slug: string): SceneData | undefined {
  return SCENE_BY_SLUG.get(slug);
}

export function getSceneByTopicCode(code: string): SceneData | undefined {
  return SCENE_BY_CODE.get(code);
}

/**
 * Returns the flagship panoramic anchor scene for a given unit.
 */
export function getSceneByUnitId(unitId: string): SceneData | undefined {
  return FLAGSHIP_BY_UNIT.get(unitId) ?? SCENES_BY_UNIT.get(unitId)?.[0];
}

/**
 * Returns every interactive scene belonging to a given unit, in topic-code order.
 */
export function getScenesByUnitId(unitId: string): SceneData[] {
  return SCENES_BY_UNIT.get(unitId) ?? [];
}

export interface IndexedVocab extends VocabItem {
  sceneSlug: string;
  sceneTitleEn: string;
  sceneTitleZhCN: string;
  sceneTitleZhTW: string;
  unitId: string;
  badge: string;
}

const ALL_VOCAB: IndexedVocab[] = [];
const VOCAB_BY_SLUG = new Map<string, IndexedVocab>();
const VOCAB_BY_ID = new Map<string, IndexedVocab>();

for (const scene of SCENES) {
  for (const h of scene.hotspots) {
    const indexed: IndexedVocab = {
      ...h.vocab,
      sceneSlug: scene.slug,
      sceneTitleEn: scene.title.en,
      sceneTitleZhCN: scene.title.zhCN,
      sceneTitleZhTW: scene.title.zhTW,
      unitId: scene.unitId,
      badge: h.badge,
    };
    ALL_VOCAB.push(indexed);
    VOCAB_BY_SLUG.set(indexed.slug, indexed);
    VOCAB_BY_ID.set(indexed.id, indexed);
  }
}

export function getAllVocab(): IndexedVocab[] {
  return ALL_VOCAB;
}

export function getVocabBySlug(slug: string): IndexedVocab | undefined {
  return VOCAB_BY_SLUG.get(slug);
}

export function getVocabById(id: string): IndexedVocab | undefined {
  return VOCAB_BY_ID.get(id);
}
