import { kitchenScene } from './kitchen';
import { coffeeShopScene } from './coffee-shop';
import { healthInsuranceScene } from './health-insurance';
import type { SceneData, VocabItem } from '@/types/scenelex';

export const SCENES: SceneData[] = [kitchenScene, coffeeShopScene, healthInsuranceScene];

export function getSceneBySlug(slug: string): SceneData | undefined {
  return SCENES.find((s) => s.slug === slug);
}

export interface IndexedVocab extends VocabItem {
  sceneSlug: string;
  sceneTitleEn: string;
  sceneTitleZhCN: string;
  sceneTitleZhTW: string;
  unitId: string;
  badge: string;
}

export function getAllVocab(): IndexedVocab[] {
  const list: IndexedVocab[] = [];
  for (const scene of SCENES) {
    for (const h of scene.hotspots) {
      list.push({
        ...h.vocab,
        sceneSlug: scene.slug,
        sceneTitleEn: scene.title.en,
        sceneTitleZhCN: scene.title.zhCN,
        sceneTitleZhTW: scene.title.zhTW,
        unitId: scene.unitId,
        badge: h.badge,
      });
    }
  }
  return list;
}

export function getVocabBySlug(slug: string): IndexedVocab | undefined {
  return getAllVocab().find((v) => v.slug === slug);
}

export function getVocabById(id: string): IndexedVocab | undefined {
  return getAllVocab().find((v) => v.id === id);
}
