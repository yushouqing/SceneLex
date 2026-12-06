import { UNITS } from '@/data/units';
import { SCENES, getAllVocab } from '@/data/scenes';
import type { SceneData, TopicMeta, UnitMeta, VocabItem, VocabKind, VocabTag } from '@/types/scenelex';

export interface SearchFilters {
  unitId?: string;
  tag?: VocabTag;
  kind?: VocabKind;
}

export interface SearchResult {
  scenes: SceneData[];
  vocab: Array<VocabItem & { sceneSlug: string; sceneTitleEn: string; unitId: string }>;
  topics: Array<TopicMeta & { unit: UnitMeta }>;
}

export function searchCatalog(query: string, filters: SearchFilters = {}): SearchResult {
  const q = query.trim().toLowerCase();
  const hasVocabOnlyFilter = Boolean(filters.tag || filters.kind);

  const matchesText = (...fields: Array<string | undefined>): boolean => {
    if (!q) return true;
    return fields.some((f) => (f ? f.toLowerCase().includes(q) : false));
  };

  const scenes = hasVocabOnlyFilter && !q
    ? []
    : SCENES.filter((scene) => {
        if (filters.unitId && scene.unitId !== filters.unitId) return false;
        return matchesText(
          scene.title.en,
          scene.title.zhCN,
          scene.title.zhTW,
          scene.subtitle.en,
          scene.subtitle.zhCN,
          scene.subtitle.zhTW,
          scene.topicCode
        );
      });

  const vocab = getAllVocab().filter((item) => {
    if (filters.unitId && item.unitId !== filters.unitId) return false;
    if (filters.kind && item.kind !== filters.kind) return false;
    if (filters.tag && !item.tags.includes(filters.tag)) return false;
    return matchesText(
      item.word,
      item.zhCN,
      item.zhTW,
      item.collocation,
      item.example.en,
      item.example.zhCN,
      item.example.zhTW
    );
  });

  const topics: Array<TopicMeta & { unit: UnitMeta }> = [];
  if (!(hasVocabOnlyFilter && !q)) {
    for (const unit of UNITS) {
      if (filters.unitId && unit.id !== filters.unitId) continue;
      for (const topic of unit.topics) {
        if (matchesText(topic.code, topic.en, topic.zhCN, topic.zhTW, unit.en, unit.zhCN, unit.zhTW)) {
          topics.push({ ...topic, unit });
        }
      }
    }
  }

  return { scenes, vocab, topics };
}
