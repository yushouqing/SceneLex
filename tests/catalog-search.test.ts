import { describe, it, expect } from 'vitest';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import { SCENES, getAllVocab, getSceneBySlug } from '@/data/scenes';
import { REGULAR_VERBS, IRREGULAR_VERBS } from '@/data/verbs';
import { searchCatalog } from '@/lib/search';

describe('Catalog, Scenes, and Bilingual Search', () => {
  it('contains all 12 units and exactly 168 topics', () => {
    expect(UNITS).toHaveLength(12);
    const topicCount = UNITS.reduce((sum, u) => sum + u.topics.length, 0);
    expect(topicCount).toBe(168);
    expect(TOTAL_TOPICS).toBe(168);
  });

  it('provides 3 flagship scenes with dual-track object and action hotspots', () => {
    expect(SCENES).toHaveLength(3);
    for (const scene of SCENES) {
      const objects = scene.hotspots.filter((h) => h.kind === 'object');
      const actions = scene.hotspots.filter((h) => h.kind === 'action');
      expect(objects.length).toBeGreaterThanOrEqual(10);
      expect(actions.length).toBeGreaterThanOrEqual(4);
      expect(scene.grammarExercises.length).toBeGreaterThanOrEqual(3);
      expect(scene.story.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(scene.dialogues.length).toBeGreaterThanOrEqual(1);
    }
    expect(getSceneBySlug('kitchen-vocabulary')).toBeDefined();
    expect(getAllVocab().length).toBeGreaterThanOrEqual(48);
  });

  it('includes all 4 regular verb spelling patterns and irregular verbs', () => {
    const patterns = new Set(REGULAR_VERBS.map((v) => v.pattern));
    expect(patterns).toEqual(new Set([1, 2, 3, 4]));
    expect(IRREGULAR_VERBS.length).toBeGreaterThanOrEqual(30);
  });

  it('searches safely across EN, zh-CN, zh-TW and ignores regex metacharacters', () => {
    expect(searchCatalog('blender').vocab.some((v) => v.word === 'blender')).toBe(true);
    expect(searchCatalog('搅拌机').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('攪碎機').vocab.length).toBeGreaterThan(0);
    expect(() => searchCatalog('[(*+?\\')).not.toThrow();
    const awlOnly = searchCatalog('', { tag: 'awl' });
    expect(awlOnly.vocab.length).toBeGreaterThan(0);
    expect(awlOnly.vocab.every((v) => v.tags.includes('awl'))).toBe(true);
  });
});
