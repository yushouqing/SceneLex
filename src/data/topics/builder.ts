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

export interface SpatialTileSlot {
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
  /** Depth perspective scale (0.94..1.16) so foreground feels closer than midground */
  depthScale: number;
  /** Depth parallax layer: 'mid' | 'front' */
  layer: 'mid' | 'front';
}

export type SpatialLayoutId =
  | 'interior-room'
  | 'street-perspective'
  | 'market-shelf'
  | 'sky-land-water'
  | 'orbital-focus'
  | 'stage-showcase';

/**
 * 6 curated editorial illustration spatial perspective layouts (`1200x760`).
 * Every slot is strictly non-overlapping and leaves y=584..760 clear for the
 * 4 expressive Action Storyboard vignettes.
 */
export const SPATIAL_LAYOUTS: Record<SpatialLayoutId, ReadonlyArray<SpatialTileSlot>> = {
  // 1. Interior Room: wall/upper fixtures (mid) + foreground furniture/tabletop (front)
  'interior-room': [
    { x: 46, y: 50, w: 254, h: 222, badgeX: 78, badgeY: 82, depthScale: 1.0, layer: 'mid' },
    { x: 332, y: 68, w: 254, h: 222, badgeX: 364, badgeY: 100, depthScale: 0.98, layer: 'mid' },
    { x: 616, y: 56, w: 254, h: 222, badgeX: 648, badgeY: 88, depthScale: 0.98, layer: 'mid' },
    { x: 900, y: 48, w: 254, h: 222, badgeX: 932, badgeY: 80, depthScale: 1.0, layer: 'mid' },
    { x: 34, y: 318, w: 266, h: 238, badgeX: 66, badgeY: 350, depthScale: 1.14, layer: 'front' },
    { x: 322, y: 330, w: 266, h: 238, badgeX: 354, badgeY: 362, depthScale: 1.16, layer: 'front' },
    { x: 612, y: 324, w: 266, h: 238, badgeX: 644, badgeY: 356, depthScale: 1.16, layer: 'front' },
    { x: 900, y: 316, w: 266, h: 238, badgeX: 932, badgeY: 348, depthScale: 1.14, layer: 'front' },
  ],
  // 2. Street / Highway Perspective: smaller skyline/signs in back, larger vehicles in front
  'street-perspective': [
    { x: 56, y: 58, w: 244, h: 214, badgeX: 88, badgeY: 90, depthScale: 0.94, layer: 'mid' },
    { x: 340, y: 46, w: 244, h: 214, badgeX: 372, badgeY: 78, depthScale: 0.92, layer: 'mid' },
    { x: 616, y: 46, w: 244, h: 214, badgeX: 648, badgeY: 78, depthScale: 0.92, layer: 'mid' },
    { x: 900, y: 58, w: 244, h: 214, badgeX: 932, badgeY: 90, depthScale: 0.94, layer: 'mid' },
    { x: 28, y: 318, w: 272, h: 242, badgeX: 62, badgeY: 350, depthScale: 1.16, layer: 'front' },
    { x: 318, y: 328, w: 272, h: 242, badgeX: 352, badgeY: 360, depthScale: 1.18, layer: 'front' },
    { x: 610, y: 328, w: 272, h: 242, badgeX: 644, badgeY: 360, depthScale: 1.18, layer: 'front' },
    { x: 900, y: 318, w: 272, h: 242, badgeX: 934, badgeY: 350, depthScale: 1.16, layer: 'front' },
  ],
  // 3. Market Shelf & Counter Display: upper display shelf + lower wooden counter
  'market-shelf': [
    { x: 46, y: 68, w: 256, h: 218, badgeX: 78, badgeY: 100, depthScale: 1.04, layer: 'mid' },
    { x: 330, y: 68, w: 256, h: 218, badgeX: 362, badgeY: 100, depthScale: 1.04, layer: 'mid' },
    { x: 614, y: 68, w: 256, h: 218, badgeX: 646, badgeY: 100, depthScale: 1.04, layer: 'mid' },
    { x: 898, y: 68, w: 256, h: 218, badgeX: 930, badgeY: 100, depthScale: 1.04, layer: 'mid' },
    { x: 40, y: 324, w: 264, h: 236, badgeX: 72, badgeY: 356, depthScale: 1.14, layer: 'front' },
    { x: 326, y: 324, w: 264, h: 236, badgeX: 358, badgeY: 356, depthScale: 1.14, layer: 'front' },
    { x: 612, y: 324, w: 264, h: 236, badgeX: 644, badgeY: 356, depthScale: 1.14, layer: 'front' },
    { x: 898, y: 324, w: 264, h: 236, badgeX: 930, badgeY: 356, depthScale: 1.14, layer: 'front' },
  ],
  // 4. Sky-Land-Water Organic Arc: gentle undulating horizon rhythm
  'sky-land-water': [
    { x: 44, y: 42, w: 256, h: 224, badgeX: 76, badgeY: 74, depthScale: 1.02, layer: 'mid' },
    { x: 330, y: 74, w: 256, h: 224, badgeX: 362, badgeY: 106, depthScale: 1.0, layer: 'mid' },
    { x: 614, y: 48, w: 256, h: 224, badgeX: 646, badgeY: 80, depthScale: 1.02, layer: 'mid' },
    { x: 898, y: 78, w: 256, h: 224, badgeX: 930, badgeY: 110, depthScale: 1.0, layer: 'mid' },
    { x: 38, y: 314, w: 264, h: 238, badgeX: 70, badgeY: 346, depthScale: 1.15, layer: 'front' },
    { x: 326, y: 334, w: 264, h: 238, badgeX: 358, badgeY: 366, depthScale: 1.16, layer: 'front' },
    { x: 612, y: 316, w: 264, h: 238, badgeX: 644, badgeY: 348, depthScale: 1.15, layer: 'front' },
    { x: 898, y: 332, w: 264, h: 238, badgeX: 930, badgeY: 364, depthScale: 1.16, layer: 'front' },
  ],
  // 5. Orbital / Scientific Focus: elevated center focal pieces + balanced outer ring
  'orbital-focus': [
    { x: 40, y: 74, w: 254, h: 222, badgeX: 72, badgeY: 106, depthScale: 1.02, layer: 'mid' },
    { x: 326, y: 42, w: 260, h: 232, badgeX: 358, badgeY: 74, depthScale: 1.12, layer: 'front' },
    { x: 614, y: 42, w: 260, h: 232, badgeX: 646, badgeY: 74, depthScale: 1.12, layer: 'front' },
    { x: 904, y: 74, w: 254, h: 222, badgeX: 936, badgeY: 106, depthScale: 1.02, layer: 'mid' },
    { x: 40, y: 324, w: 254, h: 230, badgeX: 72, badgeY: 356, depthScale: 1.06, layer: 'mid' },
    { x: 326, y: 328, w: 260, h: 234, badgeX: 358, badgeY: 360, depthScale: 1.16, layer: 'front' },
    { x: 614, y: 328, w: 260, h: 234, badgeX: 646, badgeY: 360, depthScale: 1.16, layer: 'front' },
    { x: 904, y: 324, w: 254, h: 230, badgeX: 936, badgeY: 356, depthScale: 1.06, layer: 'mid' },
  ],
  // 6. Stage / Sports Showcase: symmetrical spotlight arch framing center action
  'stage-showcase': [
    { x: 48, y: 66, w: 252, h: 222, badgeX: 80, badgeY: 98, depthScale: 1.0, layer: 'mid' },
    { x: 332, y: 50, w: 256, h: 228, badgeX: 364, badgeY: 82, depthScale: 1.08, layer: 'mid' },
    { x: 612, y: 50, w: 256, h: 228, badgeX: 644, badgeY: 82, depthScale: 1.08, layer: 'mid' },
    { x: 898, y: 66, w: 252, h: 222, badgeX: 930, badgeY: 98, depthScale: 1.0, layer: 'mid' },
    { x: 36, y: 322, w: 264, h: 236, badgeX: 68, badgeY: 354, depthScale: 1.12, layer: 'front' },
    { x: 324, y: 332, w: 266, h: 238, badgeX: 356, badgeY: 364, depthScale: 1.18, layer: 'front' },
    { x: 610, y: 332, w: 266, h: 238, badgeX: 642, badgeY: 364, depthScale: 1.18, layer: 'front' },
    { x: 898, y: 322, w: 264, h: 236, badgeX: 930, badgeY: 354, depthScale: 1.12, layer: 'front' },
  ],
};

export function resolveSpatialLayout(env: SceneEnvironmentId): SpatialLayoutId {
  switch (env) {
    case 'downtown-street':
    case 'highway-transit':
    case 'neighborhood-home':
      return 'street-perspective';
    case 'market-stall':
    case 'pharmacy-counter':
    case 'fast-food-diner':
    case 'culinary-kitchen':
      return 'market-shelf';
    case 'ocean-coast':
    case 'forest-wildlife':
    case 'weather-sky':
    case 'snow-mountain':
    case 'farm-orchard':
    case 'park-meadow':
      return 'sky-land-water';
    case 'cosmos-space':
    case 'science-lab':
    case 'clinic-medical':
      return 'orbital-focus';
    case 'stage-party':
    case 'sports-arena':
    case 'history-museum':
    case 'school-campus':
    case 'greeting-plaza':
      return 'stage-showcase';
    default:
      return 'interior-room';
  }
}

export const OBJECT_TILE_SLOTS: ReadonlyArray<SpatialTileSlot> = SPATIAL_LAYOUTS['interior-room'];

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
  layoutId: SpatialLayoutId;
  slots: ReadonlyArray<SpatialTileSlot>;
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
 * vocab IDs and slugs, plus rich spatial layout, environment & concrete visual subjects.
 */
export function buildTopicScene(
  curriculum: TopicCurriculum,
  accentColor: string,
  usedSlugs: Set<string>
): { scene: SceneData; visual: TopicVisualMetadata } {
  const codeKey = curriculum.code.replace(/\./g, '-');
  const sceneId = `topic-${codeKey}`;
  const environment = resolveTopicEnvironment(curriculum.code);
  const layoutId = resolveSpatialLayout(environment);
  const slots = SPATIAL_LAYOUTS[layoutId];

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
    const slot = slots[idx];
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
    environment,
    layoutId,
    slots,
    objectMotifs,
    actionMotifs,
    objectSubjects: resolveConcreteObjectsForTopic(slicedObjects),
    actionSubjects: resolveConcreteActionsForTopic(slicedActions),
  };

  return { scene, visual };
}
