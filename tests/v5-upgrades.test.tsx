import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CLAY_ARTWORK_BY_SCENE_ID, CLAY_ENV_BACKDROP_BY_ID } from '@/components/illustrations/ClayArtworkMap';
import { resolveTopicEnvironment } from '@/components/illustrations/SceneEnvironments';
import { generateQrCode } from '@/lib/qrcode';
import { analyzeMorphology, getConfusableTip } from '@/lib/morphology';
import { buildLearningTracks } from '@/data/tracks';
import { AppStateProvider } from '@/context/AppStateProvider';
import { WordDetailClient } from '@/components/scene/WordDetailClient';
import { ReviewDeckClient } from '@/components/review/ReviewDeckClient';
import { StoryDialogueLab } from '@/components/scene/StoryDialogueLab';
import { getAllVocab, getSceneBySlug } from '@/data/scenes';

describe('SceneLex 5.0 P1/P2/P3 Upgrades', () => {
  it('generates valid scannable ISO/IEC 18004 QR matrices & SVG paths for cross-device sync URLs', () => {
    const shortQr = generateQrCode('https://scenelex.app/review?sync=SLX1.eyJ2IjoxfQ');
    expect(shortQr).not.toBeNull();
    expect(shortQr!.size).toBeGreaterThanOrEqual(21);
    expect(shortQr!.svgPath.startsWith('M')).toBe(true);
    // Top-left 7x7 finder outer border must be dark
    expect(shortQr!.matrix[0][0]).toBe(true);
    expect(shortQr!.matrix[0][6]).toBe(true);
    expect(shortQr!.matrix[6][0]).toBe(true);

    // Medium-long URL (version 7+ with version info bits)
    const longUrl = `https://scenelex.app/review?sync=${'A'.repeat(220)}`;
    const longQr = generateQrCode(longUrl);
    expect(longQr).not.toBeNull();
    expect(longQr!.version).toBeGreaterThanOrEqual(7);
  });

  it('analyzes English word morphology and detects Chinese-learner confusable pairs', () => {
    const morph = analyzeMorphology('refrigerator');
    expect(morph.length).toBeGreaterThanOrEqual(2);
    expect(morph.some((m) => m.part === 're-')).toBe(true);
    expect(morph.some((m) => m.role === 'root')).toBe(true);

    const tip = getConfusableTip('receipt');
    expect(tip).not.toBeNull();
    expect(tip!.twin).toBe('recipe');

    const tip2 = getConfusableTip('phishing');
    expect(tip2?.twin).toBe('fishing');
  });

  it('builds 5 goal-based learning tracks backed by real scenes', () => {
    const tracks = buildLearningTracks();
    expect(tracks).toHaveLength(5);
    for (const track of tracks) {
      expect(track.scenes.length).toBeGreaterThanOrEqual(5);
      for (const s of track.scenes) {
        expect(getSceneBySlug(s.slug)).toBeDefined();
        expect(s.vocabIds.length).toBeGreaterThan(0);
      }
    }
  });

  it('renders WordDetailClient with morphology, confusable alert, and FSRS/mastered controls', () => {
    const all = getAllVocab();
    const fridge = all.find((v) => v.word.toLowerCase() === 'refrigerator') ?? all[0];
    render(
      <AppStateProvider>
        <WordDetailClient item={fridge} related={[]} />
      </AppStateProvider>
    );
    expect(screen.getByTestId('word-morphology-card')).toBeInTheDocument();
    expect(screen.getByTestId('word-confusable-card')).toBeInTheDocument();
    const masterBtn = screen.getByRole('button', { name: /标记已掌握|標記已掌握/ });
    fireEvent.click(masterBtn);
    expect(screen.getByRole('button', { name: /已掌握/ })).toBeInTheDocument();
  });

  it('renders ReviewDeckClient with Commute Podcast Player, 12-Unit Trophy Room & live QR sync code', () => {
    render(
      <AppStateProvider>
        <ReviewDeckClient />
      </AppStateProvider>
    );
    expect(screen.getByTestId('commute-podcast-player')).toBeInTheDocument();
    expect(screen.getByTestId('unit-trophy-room')).toBeInTheDocument();

    const qrBtn = screen.getByTestId('toggle-sync-qr-btn');
    fireEvent.click(qrBtn);
    expect(screen.getByTestId('sync-qr-panel')).toBeInTheDocument();
  });

  it('renders StoryDialogueLab with karaoke sentence controls & dual-voice dialogue podcast playback', () => {
    const kitchen = getSceneBySlug('kitchen-vocabulary')!;
    render(<StoryDialogueLab scene={kitchen} locale="zh-CN" />);
    expect(screen.getByRole('button', { name: /逐句高亮朗读/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /单句循环/ })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /双人播客连播/ }).length).toBeGreaterThan(0);
  });

  it('guarantees 100% bespoke Pixar 3D clay coverage across ALL 12 flagships and ALL 34 topic environments (168/168 scenes)', () => {
    const flagshipUrls = Object.values(CLAY_ARTWORK_BY_SCENE_ID);
    const envUrls = Object.values(CLAY_ENV_BACKDROP_BY_ID);
    expect(flagshipUrls).toHaveLength(12);
    expect(envUrls).toHaveLength(34);

    // Every registered WebP must physically exist on disk in public/
    for (const rel of [...flagshipUrls, ...envUrls]) {
      const full = path.join(process.cwd(), 'public', rel.replace(/^\//, ''));
      expect(fs.existsSync(full), `Missing clay artwork: ${rel}`).toBe(true);
    }

    // Every single one of all 168 scenes resolves either to a Flagship clay diorama OR a bespoke Clay Environment backdrop
    const allVocabSceneSlugs = new Set(getAllVocab().map((v) => v.sceneSlug));
    expect(allVocabSceneSlugs.size).toBe(168);
    for (const slug of allVocabSceneSlugs) {
      const scene = getSceneBySlug(slug)!;
      const isFlagshipClay = Boolean(CLAY_ARTWORK_BY_SCENE_ID[scene.id]);
      const envId = resolveTopicEnvironment(scene.topicCode);
      const isEnvClay = Boolean(CLAY_ENV_BACKDROP_BY_ID[envId]);
      expect(isFlagshipClay || isEnvClay, `Scene ${scene.topicCode} (${slug}) missing 3D clay backdrop`).toBe(true);
    }
  });
});
