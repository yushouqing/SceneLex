import { UNITS } from '@/data/units';
import type { SceneData } from '@/types/scenelex';
import { buildTopicScene, type TopicVisualMetadata } from './builder';
import type { TopicCurriculum } from './types';
import { UNIT_01_TOPICS } from './unit-01';
import { UNIT_02_TOPICS } from './unit-02';
import { UNIT_03_TOPICS } from './unit-03';
import { UNIT_04_TOPICS } from './unit-04';
import { UNIT_05_TOPICS } from './unit-05';
import { UNIT_06_TOPICS } from './unit-06';
import { UNIT_07_TOPICS } from './unit-07';
import { UNIT_08_TOPICS } from './unit-08';
import { UNIT_09_TOPICS } from './unit-09';
import { UNIT_10_TOPICS } from './unit-10';
import { UNIT_11_TOPICS } from './unit-11';
import { UNIT_12_TOPICS } from './unit-12';

export const ALL_TOPIC_CURRICULA: TopicCurriculum[] = [
  ...UNIT_01_TOPICS,
  ...UNIT_02_TOPICS,
  ...UNIT_03_TOPICS,
  ...UNIT_04_TOPICS,
  ...UNIT_05_TOPICS,
  ...UNIT_06_TOPICS,
  ...UNIT_07_TOPICS,
  ...UNIT_08_TOPICS,
  ...UNIT_09_TOPICS,
  ...UNIT_10_TOPICS,
  ...UNIT_11_TOPICS,
  ...UNIT_12_TOPICS,
];

const UNIT_COLOR_MAP = new Map<string, string>(UNITS.map((u) => [u.id, u.color]));

export function buildAllTopicScenes(reservedVocabSlugs: Iterable<string>): {
  topicScenes: SceneData[];
  topicVisuals: Record<string, TopicVisualMetadata>;
} {
  const usedSlugs = new Set<string>(reservedVocabSlugs);
  const topicScenes: SceneData[] = [];
  const topicVisuals: Record<string, TopicVisualMetadata> = {};

  for (const curriculum of ALL_TOPIC_CURRICULA) {
    const accentColor = UNIT_COLOR_MAP.get(curriculum.unitId) ?? '#0F766E';
    const { scene, visual } = buildTopicScene(curriculum, accentColor, usedSlugs);
    topicScenes.push(scene);
    topicVisuals[scene.id] = visual;
  }

  return { topicScenes, topicVisuals };
}
