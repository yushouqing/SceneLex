import { describe, it, expect } from 'vitest';
import { UNITS, TOTAL_TOPICS } from '@/data/units';
import {
  FLAGSHIP_SCENES,
  SCENES,
  TOPIC_VISUALS,
  getAllVocab,
  getSceneBySlug,
  getSceneByTopicCode,
  getSceneByUnitId,
  getScenesByUnitId,
  isFlagshipScene,
} from '@/data/scenes';
import { REGULAR_VERBS, IRREGULAR_VERBS } from '@/data/verbs';
import { searchCatalog } from '@/lib/search';

describe('Catalog, Complete 12-Unit × 168-Topic Audit, and Bilingual Search', () => {
  it('contains all 12 units and exactly 168 topics with 100% live scenes in strict curriculum order', () => {
    expect(UNITS).toHaveLength(12);
    expect(FLAGSHIP_SCENES).toHaveLength(12);
    const allTopics = UNITS.flatMap((u) => u.topics.map((t) => ({ unit: u, topic: t })));
    expect(allTopics).toHaveLength(168);
    expect(TOTAL_TOPICS).toBe(168);
    expect(SCENES).toHaveLength(168);

    // Every unit topic maps 1:1 to a live interactive scene
    for (const { unit, topic } of allTopics) {
      expect(topic.liveSceneSlug, `Missing liveSceneSlug on ${topic.code} ${topic.en}`).toBeTruthy();
      const bySlug = getSceneBySlug(topic.liveSceneSlug!);
      const byCode = getSceneByTopicCode(topic.code);
      expect(bySlug, `Scene not found for slug ${topic.liveSceneSlug} (${topic.code})`).toBeDefined();
      expect(byCode, `Scene not found for topicCode ${topic.code}`).toBeDefined();
      expect(bySlug!.id).toBe(byCode!.id);
      expect(bySlug!.unitId).toBe(unit.id);
      expect(bySlug!.topicCode).toBe(topic.code);
    }

    // Strict numeric curriculum ordering (1.1 → 12.15)
    expect(SCENES.map((s) => s.topicCode)).toEqual(allTopics.map((x) => x.topic.code));

    // Per-unit counts match exactly
    for (const unit of UNITS) {
      const unitScenes = getScenesByUnitId(unit.id);
      expect(unitScenes).toHaveLength(unit.topics.length);
      const flagship = getSceneByUnitId(unit.id);
      expect(flagship).toBeDefined();
      expect(isFlagshipScene(flagship!.id)).toBe(true);
    }
  });

  it('passes deep pedagogical & structural self-check across ALL 168 scenes and 2,000+ vocab items', () => {
    const seenSceneIds = new Set<string>();
    const seenSceneSlugs = new Set<string>();
    const seenVocabIds = new Set<string>();
    const seenVocabSlugs = new Set<string>();

    for (const scene of SCENES) {
      expect(seenSceneIds.has(scene.id), `Duplicate scene id: ${scene.id}`).toBe(false);
      expect(seenSceneSlugs.has(scene.slug), `Duplicate scene slug: ${scene.slug}`).toBe(false);
      seenSceneIds.add(scene.id);
      seenSceneSlugs.add(scene.slug);

      expect(scene.title.en.trim().length, `${scene.topicCode} missing title.en`).toBeGreaterThan(0);
      expect(scene.title.zhCN.trim().length, `${scene.topicCode} missing title.zhCN`).toBeGreaterThan(0);
      expect(scene.title.zhTW.trim().length, `${scene.topicCode} missing title.zhTW`).toBeGreaterThan(0);

      const objects = scene.hotspots.filter((h) => h.kind === 'object');
      const actions = scene.hotspots.filter((h) => h.kind === 'action');
      if (isFlagshipScene(scene.id)) {
        expect(objects.length, `${scene.topicCode} flagship objects`).toBeGreaterThanOrEqual(10);
        expect(actions.length, `${scene.topicCode} flagship actions`).toBeGreaterThanOrEqual(4);
      } else {
        expect(objects.length, `${scene.topicCode} topic objects`).toBe(8);
        expect(actions.length, `${scene.topicCode} topic actions`).toBe(4);
        const visual = TOPIC_VISUALS[scene.id];
        expect(visual, `${scene.topicCode} missing TOPIC_VISUALS entry`).toBeDefined();
        expect(visual.environment, `${scene.topicCode} missing panoramic environment`).toBeTruthy();
        expect(visual.objectMotifs).toHaveLength(8);
        expect(visual.actionMotifs).toHaveLength(4);
        // Zero-duplicate concrete visual diversity audit within every single topic!
        expect(visual.objectSubjects).toHaveLength(8);
        expect(
          new Set(visual.objectSubjects).size,
          `${scene.topicCode} duplicate concrete object drawings: ${visual.objectSubjects.join(', ')}`
        ).toBe(8);
        expect(visual.actionSubjects).toHaveLength(4);
        expect(
          new Set(visual.actionSubjects).size,
          `${scene.topicCode} duplicate concrete action vignettes: ${visual.actionSubjects.join(', ')}`
        ).toBe(4);
      }

      // More vocabulary
      expect(scene.moreVocabulary.length, `${scene.topicCode} moreVocabulary`).toBeGreaterThanOrEqual(2);
      for (const mv of scene.moreVocabulary) {
        expect(mv.term.trim().length).toBeGreaterThan(0);
        expect(mv.definition.zhCN.trim().length).toBeGreaterThan(0);
        expect(mv.definition.zhTW.trim().length).toBeGreaterThan(0);
      }

      // Micro-grammar tip & exercises
      expect(scene.grammarTip.rules.length, `${scene.topicCode} grammar rules`).toBeGreaterThanOrEqual(2);
      expect(scene.grammarExercises.length, `${scene.topicCode} grammar exercises`).toBeGreaterThanOrEqual(3);
      for (const ex of scene.grammarExercises) {
        expect(ex.options.length, `${scene.topicCode} ${ex.id} options`).toBeGreaterThanOrEqual(2);
        expect(
          ex.options.includes(ex.answer),
          `${scene.topicCode} ${ex.id}: answer "${ex.answer}" not in options [${ex.options.join(', ')}]`
        ).toBe(true);
      }

      // Bilingual story
      expect(scene.story.paragraphs.length, `${scene.topicCode} story paragraphs`).toBeGreaterThanOrEqual(2);
      for (const p of scene.story.paragraphs) {
        expect(p.en.trim().length).toBeGreaterThan(10);
        expect(p.zhCN.trim().length).toBeGreaterThan(5);
        expect(p.zhTW.trim().length).toBeGreaterThan(5);
      }

      // Interactive dialogue
      expect(scene.dialogues.length, `${scene.topicCode} dialogues`).toBeGreaterThanOrEqual(1);
      const learnerTurn = scene.dialogues[0].turns.find((t) => t.role === 'learner');
      expect(learnerTurn?.choices?.length ?? 0, `${scene.topicCode} dialogue choices`).toBeGreaterThanOrEqual(2);
      expect(
        learnerTurn?.choices?.some((c) => c.isBest),
        `${scene.topicCode} dialogue missing isBest choice`
      ).toBe(true);

      // Every vocabulary hotspot globally unique & complete
      for (const h of scene.hotspots) {
        expect(seenVocabIds.has(h.vocab.id), `Duplicate vocab id: ${h.vocab.id}`).toBe(false);
        expect(seenVocabSlugs.has(h.vocab.slug), `Duplicate vocab slug: ${h.vocab.slug}`).toBe(false);
        seenVocabIds.add(h.vocab.id);
        seenVocabSlugs.add(h.vocab.slug);

        expect(h.vocab.word.trim().length, `${h.vocab.id} empty word`).toBeGreaterThan(0);
        expect(h.vocab.ipa.trim().length, `${h.vocab.id} empty ipa`).toBeGreaterThan(0);
        expect(h.vocab.zhCN.trim().length, `${h.vocab.id} empty zhCN`).toBeGreaterThan(0);
        expect(h.vocab.zhTW.trim().length, `${h.vocab.id} empty zhTW`).toBeGreaterThan(0);
        expect(h.vocab.collocation.trim().length, `${h.vocab.id} empty collocation`).toBeGreaterThan(0);
        expect(h.vocab.example.en.trim().length, `${h.vocab.id} empty example.en`).toBeGreaterThan(0);
        expect(h.vocab.tags.length, `${h.vocab.id} empty tags`).toBeGreaterThanOrEqual(1);
      }
    }

    expect(getAllVocab().length).toBeGreaterThanOrEqual(2000);
  });

  it('includes all 4 regular verb spelling patterns and irregular verbs', () => {
    const patterns = new Set(REGULAR_VERBS.map((v) => v.pattern));
    expect(patterns).toEqual(new Set([1, 2, 3, 4]));
    expect(IRREGULAR_VERBS.length).toBeGreaterThanOrEqual(30);
  });

  it('searches safely across EN, zh-CN, zh-TW across flagship AND all 156 unit topics', () => {
    expect(searchCatalog('blender').vocab.some((v) => v.word === 'blender')).toBe(true);
    expect(searchCatalog('boarding pass').vocab.some((v) => v.slug === 'boarding-pass')).toBe(true);
    expect(searchCatalog('thesis statement').vocab.some((v) => v.slug === 'thesis-statement')).toBe(true);
    // Newly authored unit topics
    expect(searchCatalog('photosynthesis').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('snowboarding').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('太阳系').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('畢業證書').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('搅拌机').vocab.length).toBeGreaterThan(0);
    expect(searchCatalog('攪碎機').vocab.length).toBeGreaterThan(0);
    expect(() => searchCatalog('[(*+?\\')).not.toThrow();

    const awlOnly = searchCatalog('', { tag: 'awl' });
    expect(awlOnly.vocab.length).toBeGreaterThanOrEqual(40);
    expect(awlOnly.vocab.every((v) => v.tags.includes('awl'))).toBe(true);
  });
});
