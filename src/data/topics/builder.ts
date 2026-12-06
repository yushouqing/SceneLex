import type { Hotspot, SceneData } from '@/types/scenelex';
import {
  resolveTopicEnvironment,
  type SceneEnvironmentId,
} from '@/components/illustrations/SceneEnvironments';
import {
  resolveConcreteActionsForTopic,
  resolveConcreteObjectsForTopic,
} from '@/components/illustrations/concrete/resolver';
import type {
  ConcreteActionKey,
  ConcreteObjectKey,
} from '@/components/illustrations/concrete/types';
import type { TopicCurriculum, VisualMotif } from './types';

/**
 * Full-bleed panoramic staging coordinates for all 156 unit topic scenes
 * (`viewBox="0 0 1200 760"`):
 * - Living panoramic world: y = 0..584
 *   - Row 1 (midground, 4 spacious scenic props): y = 52..294
 *   - Row 2 (foreground, 4 spacious scenic props): y = 316..558
 * - Bottom Action Storyboard Stage Band: y = 584..760
 *   - 4 expressive action vignette scenes (A–D): y = 602..736
 */
export const OBJECT_TILE_SLOTS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
}> = [
  // Row 1 (upper scenic midground — subtle organic elevation)
  { x: 42, y: 54, w: 266, h: 236, badgeX: 74, badgeY: 86 },
  { x: 326, y: 66, w: 266, h: 236, badgeX: 358, badgeY: 98 },
  { x: 610, y: 54, w: 266, h: 236, badgeX: 642, badgeY: 86 },
  { x: 894, y: 66, w: 266, h: 236, badgeX: 926, badgeY: 98 },
  // Row 2 (foreground — natural depth stagger)
  { x: 42, y: 318, w: 266, h: 236, badgeX: 74, badgeY: 350 },
  { x: 326, y: 330, w: 266, h: 236, badgeX: 358, badgeY: 362 },
  { x: 610, y: 318, w: 266, h: 236, badgeX: 642, badgeY: 350 },
  { x: 894, y: 330, w: 266, h: 236, badgeX: 926, badgeY: 362 },
];

export const ACTION_TILE_SLOTS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
}> = [
  { x: 42, y: 602, w: 266, h: 136, badgeX: 74, badgeY: 634 },
  { x: 326, y: 602, w: 266, h: 136, badgeX: 358, badgeY: 634 },
  { x: 610, y: 602, w: 266, h: 136, badgeX: 642, badgeY: 634 },
  { x: 894, y: 602, w: 266, h: 136, badgeX: 926, badgeY: 634 },
];

export interface TopicVisualMetadata {
  code: string;
  accentColor: string;
  titleEn: string;
  environment: SceneEnvironmentId;
  objectMotifs: VisualMotif[];
  actionMotifs: VisualMotif[];
  objectSubjects: ConcreteObjectKey[];
  actionSubjects: ConcreteActionKey[];
}

export function slugifyTerm(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Converts a TopicCurriculum into a full SceneData object with globally unique
 * vocab IDs and slugs, plus rich panoramic environment & concrete visual subjects.
 */
export function buildTopicScene(
  curriculum: TopicCurriculum,
  accentColor: string,
  usedSlugs: Set<string>
): { scene: SceneData; visual: TopicVisualMetadata } {
  const codeKey = curriculum.code.replace(/\./g, '-');
  const sceneId = `topic-${codeKey}`;

  const allocateSlug = (word: string): string => {
    const base = slugifyTerm(word) || `term-${codeKey}`;
    if (!usedSlugs.has(base)) {
      usedSlugs.add(base);
      return base;
    }
    let candidate = `${base}-${codeKey}`;
    let suffix = 2;
    while (usedSlugs.has(candidate)) {
      candidate = `${base}-${codeKey}-${suffix}`;
      suffix += 1;
    }
    usedSlugs.add(candidate);
    return candidate;
  };

  const hotspots: Hotspot[] = [];
  const objectMotifs: VisualMotif[] = [];
  const actionMotifs: VisualMotif[] = [];

  const slicedObjects = curriculum.objects.slice(0, 8);
  const slicedActions = curriculum.actions.slice(0, 4);

  slicedObjects.forEach((item, idx) => {
    const slot = OBJECT_TILE_SLOTS[idx];
    const id = `t${codeKey}-o${idx + 1}`;
    const slug = allocateSlug(item.word);
    objectMotifs.push(item.motif);
    hotspots.push({
      id,
      badge: String(idx + 1),
      kind: 'object',
      x: slot.x,
      y: slot.y,
      w: slot.w,
      h: slot.h,
      badgeX: slot.badgeX,
      badgeY: slot.badgeY,
      vocab: {
        id,
        slug,
        word: item.word,
        ipa: item.ipa,
        zhCN: item.zhCN,
        zhTW: item.zhTW,
        kind: 'object',
        partOfSpeech: item.partOfSpeech,
        tags: item.tags,
        collocation: item.collocation,
        example: item.example,
        ...(item.note ? { note: item.note } : {}),
      },
    });
  });

  const actionBadges = ['A', 'B', 'C', 'D'];
  slicedActions.forEach((item, idx) => {
    const slot = ACTION_TILE_SLOTS[idx];
    const id = `t${codeKey}-a${idx + 1}`;
    const slug = allocateSlug(item.word);
    actionMotifs.push(item.motif);
    hotspots.push({
      id,
      badge: actionBadges[idx],
      kind: 'action',
      x: slot.x,
      y: slot.y,
      w: slot.w,
      h: slot.h,
      badgeX: slot.badgeX,
      badgeY: slot.badgeY,
      vocab: {
        id,
        slug,
        word: item.word,
        ipa: item.ipa,
        zhCN: item.zhCN,
        zhTW: item.zhTW,
        kind: 'action',
        partOfSpeech: item.partOfSpeech,
        tags: item.tags,
        collocation: item.collocation,
        example: item.example,
        ...(item.note ? { note: item.note } : {}),
      },
    });
  });

  const scene: SceneData = {
    id: sceneId,
    slug: curriculum.slug,
    unitId: curriculum.unitId,
    topicCode: curriculum.code,
    title: curriculum.title,
    subtitle: curriculum.subtitle,
    accentColor,
    hotspots,
    moreVocabulary: curriculum.moreVocabulary,
    grammarTip: curriculum.grammarTip,
    grammarExercises: curriculum.grammarExercises,
    story: curriculum.story,
    dialogues: curriculum.dialogues,
    roleplayPrompt: curriculum.roleplayPrompt,
  };

  const visual: TopicVisualMetadata = {
    code: curriculum.code,
    accentColor,
    titleEn: curriculum.title.en,
    environment: resolveTopicEnvironment(curriculum.code),
    objectMotifs,
    actionMotifs,
    objectSubjects: resolveConcreteObjectsForTopic(slicedObjects),
    actionSubjects: resolveConcreteActionsForTopic(slicedActions),
  };

  return { scene, visual };
}
