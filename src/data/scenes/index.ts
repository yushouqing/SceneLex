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
import type { SceneData, VocabItem } from '@/types/scenelex';

export const SCENES: SceneData[] = [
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
];

export function getSceneBySlug(slug: string): SceneData | undefined {
  return SCENES.find((s) => s.slug === slug);
}

export function getSceneByUnitId(unitId: string): SceneData | undefined {
  return SCENES.find((s) => s.unitId === unitId);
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
