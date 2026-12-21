import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { SCENES, TOPIC_VISUALS, isFlagshipScene, getSceneBySlug } from '@/data/scenes';

const VOCAB_ART_DIR = path.resolve(process.cwd(), 'public/vocab-art');

/**
 * Pure universal symbols, measurement units, file formats, and domain suffixes
 * allowed inside SVG <text> nodes without spoiling Blind Recall.
 */
const ALLOWED_ABBR_TEXT = new Set([
  '1 gal',
  'PDF',
  'CSV',
  '.edu',
  'SPF',
  'AQI',
  'PSI',
  'Zzz',
  'ERR',
  'END',
  '7ABC9',
  'STAR',
  'DAY 1',
  'BCC',
]);

describe('Full-Library Bespoke Vocab Art Audit (156 Non-Flagship Scenes × 12 = 1,872 SVGs)', () => {
  it('ships exactly 1,872 valid, literal, zero-CJK, zero-spoiler SVGs matching every non-flagship hotspot 1:1', () => {
    const nonFlagship = SCENES.filter((s) => !isFlagshipScene(s.id));
    expect(nonFlagship).toHaveLength(156);

    const diskFiles = fs.readdirSync(VOCAB_ART_DIR).filter((f) => f.endsWith('.svg'));
    expect(diskFiles).toHaveLength(1872);

    const expectedIds = new Set<string>();

    for (const scene of nonFlagship) {
      const codeKey = scene.topicCode.replace('.', '-');
      const objects = scene.hotspots.filter((h) => h.kind === 'object');
      const actions = scene.hotspots.filter((h) => h.kind === 'action');
      expect(objects).toHaveLength(8);
      expect(actions).toHaveLength(4);

      const checks = [
        ...objects.map((h, idx) => ({ id: `t${codeKey}-o${idx + 1}`, expectedViewBox: '0 0 200 160', word: h.vocab.word })),
        ...actions.map((h, idx) => ({ id: `t${codeKey}-a${idx + 1}`, expectedViewBox: '0 0 224 104', word: h.vocab.word })),
      ];

      for (const { id, expectedViewBox, word } of checks) {
        expectedIds.add(`${id}.svg`);
        const filePath = path.join(VOCAB_ART_DIR, `${id}.svg`);
        expect(fs.existsSync(filePath), `Missing bespoke SVG ${id}.svg for "${word}" (${scene.slug})`).toBe(true);

        const svg = fs.readFileSync(filePath, 'utf8');
        expect(svg.length, `${id}.svg too sparse`).toBeGreaterThanOrEqual(500);
        expect(svg.includes('<svg'), `${id}.svg missing <svg>`).toBe(true);
        expect(svg.includes('</svg>'), `${id}.svg missing </svg>`).toBe(true);
        expect(svg.includes(`viewBox="${expectedViewBox}"`), `${id}.svg wrong viewBox`).toBe(true);
        expect(/[\u4e00-\u9fff]/.test(svg), `${id}.svg contains Chinese characters`).toBe(false);
        expect(/\bundefined\b|\bNaN\b/.test(svg), `${id}.svg contains undefined/NaN`).toBe(false);

        // Mimetic modeling quality gates: volumetric gradient shading, >= 8 geometric primitives, valid coords
        expect(
          /<(linearGradient|radialGradient)\b/.test(svg),
          `${id}.svg ("${word}") missing volumetric gradient shading`
        ).toBe(true);
        const primCount = (svg.match(/<(path|circle|ellipse|rect|polygon|polyline|line)\b/g) ?? []).length;
        expect(
          primCount,
          `${id}.svg ("${word}") too few primitives (${primCount} < 8)`
        ).toBeGreaterThanOrEqual(8);
        const coordAttrs = [...svg.matchAll(/\b(?:x|y|x1|y1|x2|y2|cx|cy)="(-?\d+(?:\.\d+)?)"/g)].map((m) =>
          Number(m[1])
        );
        const pathCoords = [...svg.matchAll(/\bd="([^"]+)"/g)].flatMap((m) =>
          [...m[1].matchAll(/-?\d+(?:\.\d+)?/g)].map((n) => Number(n[0]))
        );
        expect(
          coordAttrs.every((n) => n >= -80 && n <= 300) && pathCoords.every((n) => n >= -80 && n <= 300),
          `${id}.svg ("${word}") has out-of-bounds coordinate`
        ).toBe(true);
        expect(
          /stroke="url\(/.test(svg),
          `${id}.svg ("${word}") uses stroke="url(#...)" which collapses on axis-aligned lines`
        ).toBe(false);

        const textMatches = svg.match(/<text[^>]*>([^<]+)<\/text>/g) ?? [];
        for (const tag of textMatches) {
          const inner = tag.replace(/<[^>]+>/g, '').trim();
          if (/[A-Za-z]{3,}/.test(inner)) {
            expect(
              ALLOWED_ABBR_TEXT.has(inner),
              `${id}.svg ("${word}") contains unexpected text spoiler "${inner}"`
            ).toBe(true);
          }
        }
      }
    }

    // Ensure zero orphaned/stale SVGs exist
    const orphans = diskFiles.filter((f) => !expectedIds.has(f));
    expect(orphans, `Unexpected orphan SVGs: ${orphans.join(', ')}`).toEqual([]);
  });

  it('prevents high-profile cross-domain collisions in resolver.ts metadata as well', () => {
    const occPW = getSceneBySlug('occupations-p-w')!;
    const occVisual = TOPIC_VISUALS[occPW.id]!;
    const webDevIdx = occPW.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('web developer'));
    expect(occVisual.objectSubjects[webDevIdx]).toBe('office-laptop');

    const office = getSceneBySlug('office-skills')!;
    const officeVisual = TOPIC_VISUALS[office.id]!;
    const slideIdx = office.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('slide deck'));
    expect(officeVisual.objectSubjects[slideIdx]).toBe('bar-line-chart');

    const interview = getSceneBySlug('interview-skills')!;
    const interviewVisual = TOPIC_VISUALS[interview.id]!;
    const pitchIdx = interview.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('elevator pitch'));
    expect(interviewVisual.objectSubjects[pitchIdx]).toBe('speech-chat');

    const wild = getSceneBySlug('wild-mammals')!;
    const wildVisual = TOPIC_VISUALS[wild.id]!;
    const elephantIdx = wild.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('elephant'));
    expect(wildVisual.objectSubjects[elephantIdx]).toBe('gray-elephant');
  });
});
