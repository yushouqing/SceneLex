import type { Hotspot, SceneData } from '@/types/scenelex';
import type { TopicCurriculum, VisualMotif } from './types';

/**
 * Coordinates for the 1200x760 Editorial Illustrated Topic Board:
 * - Top header banner: y = 0..108
 * - 8 Object/Concept illustration tiles (4 columns x 2 rows): y = 128..564
 * - 4 Action vignette tiles (bottom dock): y = 602..724
 */
export const OBJECT_TILE_SLOTS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
}> = [
  // Row 1
  { x: 56, y: 128, w: 256, h: 204, badgeX: 88, badgeY: 160 },
  { x: 334, y: 128, w: 256, h: 204, badgeX: 366, badgeY: 160 },
  { x: 612, y: 128, w: 256, h: 204, badgeX: 644, badgeY: 160 },
  { x: 890, y: 128, w: 256, h: 204, badgeX: 922, badgeY: 160 },
  // Row 2
  { x: 56, y: 356, w: 256, h: 204, badgeX: 88, badgeY: 388 },
  { x: 334, y: 356, w: 256, h: 204, badgeX: 366, badgeY: 388 },
  { x: 612, y: 356, w: 256, h: 204, badgeX: 644, badgeY: 388 },
  { x: 890, y: 356, w: 256, h: 204, badgeX: 922, badgeY: 388 },
];

export const ACTION_TILE_SLOTS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
}> = [
  { x: 56, y: 604, w: 256, h: 118, badgeX: 92, badgeY: 663 },
  { x: 334, y: 604, w: 256, h: 118, badgeX: 370, badgeY: 663 },
  { x: 612, y: 604, w: 256, h: 118, badgeX: 648, badgeY: 663 },
  { x: 890, y: 604, w: 256, h: 118, badgeX: 926, badgeY: 663 },
];

export interface TopicVisualMetadata {
  code: string;
  accentColor: string;
  titleEn: string;
  objectMotifs: VisualMotif[];
  actionMotifs: VisualMotif[];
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
 * vocab IDs and slugs (using `usedSlugs` tracker to prevent any route collision).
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

  curriculum.objects.slice(0, 8).forEach((item, idx) => {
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
  curriculum.actions.slice(0, 4).forEach((item, idx) => {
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
    objectMotifs,
    actionMotifs,
  };

  return { scene, visual };
}
