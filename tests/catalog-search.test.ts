import { describe, it, expect } from 'vitest';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import { SCENES, getAllVocab, getSceneBySlug, getSceneByUnitId } from '@/data/scenes';
import { REGULAR_VERBS, IRREGULAR_VERBS } from '@/data/verbs';
import { searchCatalog } from '@/lib/search';

describe('Catalog, 12-Domain Scenes, and Bilingual Search', () => {
  it('contains all 12 units and exactly 168 topics', () => {
    expect(UNITS).toHaveLength(12);
    const topicCount = UNITS.reduce((sum, u) => sum + u.topics.length, 0);
    expect(topicCount).toBe(168);
    expect(TOTAL_TOPICS).toBe(168);
  });

  it('provides live interactive scenes for ALL 12 life domains with unique slugs and ids', () => {
    expect(SCENES).toHaveLength(12);

    const seenSceneSlugs = new Set<string>();
    const seenVocabIds = new Set<string>();
    const seenVocabSlugs = new Set<string>();

    for (const unit of UNITS) {
      const scene = getSceneByUnitId(unit.id);
      expect(scene, `Missing live scene for unit ${unit.id}`).toBeDefined();
      expect(unit.topics.some((t) => t.liveSceneSlug === scene!.slug)).toBe(true);
    }

    for (const scene of SCENES) {
      expect(seenSceneSlugs.has(scene.slug), `Duplicate scene slug: ${scene.slug}`).toBe(false);
      seenSceneSlugs.add(scene.slug);

      const objects = scene.hotspots.filter((h) => h.kind === 'object');
      const actions = scene.hotspots.filter((h) => h.kind === 'action');
      expect(objects.length).toBeGreaterThanOrEqual(10);
      expect(actions.length).toBeGreaterThanOrEqual(4);
      expect(scene.grammarExercises.length).toBeGreaterThanOrEqual(3);
      expect(scene.story.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(scene.dialogues.length).toBeGreaterThanOrEqual(1);

      for (const h of scene.hotspots) {
        expect(seenVocabIds.has(h.vocab.id), `Duplicate vocab id: ${h.vocab.id}`).toBe(false);
        expect(seenVocabSlugs.has(h.vocab.slug), `Duplicate vocab slug: ${h.vocab.slug}`).toBe(false);
        seenVocabIds.add(h.vocab.id);
        seenVocabSlugs.add(h.vocab.slug);
      }
    }

    expect(getSceneBySlug('kitchen-vocabulary')).toBeDefined();
    expect(getSceneBySlug('classroom-everyday')).toBeDefined();
    expect(getSceneBySlug('airport-travel-hub')).toBeDefined();
    expect(getSceneBySlug('academic-writing-research')).toBeDefined();
    expect(getSceneBySlug('recreation-sports-hobbies')).toBeDefined();
    expect(getAllVocab().length).toBeGreaterThanOrEqual(190);
  });

  it('includes all 4 regular verb spelling patterns and irregular verbs', () => {
    const patterns = new Set(REGULAR_VERBS.map((v) => v.pattern));
    expect(patterns).toEqual(new Set([1, 2, 3, 4]));
    expect(IRREGULAR_VERBS.length).toBeGreaterThanOrEqual(30);
  });

  it('searches safely across EN, zh-CN, zh-TW across all 12 domains and ignores regex metacharacters', () => {
    expect(searchCatalog('blender').vocab.some((v) => v.word === 'blender')).toBe(true);
    expect(searchCatalog('boarding pass').vocab.some((v) => v.slug === 'boarding-pass')).toBe(true);
    expect(searchCatalog('thesis statement').vocab.some((v) => v.slug === 'thesis-statement')).toBe(true);
    expect(searchCatalog('搅拌机').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('攪碎機').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('登机牌').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('木吉他').vocab.length).toBeGreaterThan(0);
    expect(() => searchCatalog('[(*+?\\')).not.toThrow();
    const awlOnly = searchCatalog('', { tag: 'awl' });
    expect(awlOnly.vocab.length).toBeGreaterThanOrEqual(15);
    expect(awlOnly.vocab.every((v) => v.tags.includes('awl'))).toBe(true);
  });
});
