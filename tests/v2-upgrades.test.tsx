import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { ReviewDeckClient } from '@/components/review/ReviewDeckClient';
import { HomeClient } from '@/components/atlas/HomeClient';
import { PronunciationLabClient } from '@/components/pronunciation/PronunciationLabClient';
import { PlacementQuizClient } from '@/components/placement/PlacementQuizClient';
import { SCENES, TOPIC_VISUALS, getSceneBySlug } from '@/data/scenes';
import { createInitialState } from '@/lib/fsrs-store';
import { decodeAndMergeSyncCode, encodeSyncCode } from '@/lib/sync-code';
import { NEURAL_AUDIO_US } from '@/data/audio-manifest';
import { CHINGLISH_VS_NATIVE } from '@/data/chinglish';
import {
  CLAY_ARTWORK_BY_SCENE_ID,
  CLAY_ENV_BACKDROP_BY_ID,
  CLAY_HOTSPOT_OVERRIDES,
} from '@/components/illustrations/ClayArtworkMap';
import { SPATIAL_LAYOUTS, resolveSpatialLayout } from '@/data/topics/builder';
import { getPhonicsBreakdown } from '@/lib/phonics';
import {
  isSoundEffectsEnabled,
  playCorrectChime,
  playTapTone,
  setSoundEffectsEnabled,
} from '@/lib/sound-fx';

describe('SceneLex 3.0 Visual, Audio & Pedagogical Upgrades', () => {
  it('ships 100% studio-grade Neural Human Voice coverage across ALL 168 scenes x 2,066 words + Chinglish phrases', () => {
    const keys = Object.keys(NEURAL_AUDIO_US);
    expect(keys.length).toBeGreaterThanOrEqual(2300);
    expect(NEURAL_AUDIO_US['blender']).toMatch(/^\/audio\/us\/.*\.mp3$/);
    expect(NEURAL_AUDIO_US['boarding pass']).toMatch(/^\/audio\/us\/.*\.mp3$/);
    expect(NEURAL_AUDIO_US['turn on the light']).toMatch(/^\/audio\/us\/.*\.mp3$/);

    // Every single vocabulary word across all 168 scenes must map to a Neural MP3
    for (const scene of SCENES) {
      for (const h of scene.hotspots) {
        const key = h.vocab.word.replace(/\(.*?\)/g, '').trim().toLowerCase();
        expect(NEURAL_AUDIO_US[key], `Missing neural MP3 for "${h.vocab.word}" in ${scene.slug}`).toMatch(
          /^\/audio\/us\/.*\.mp3$/
        );
        // Bounds & badge sanity check across all 168 scenes
        expect(h.x, `${h.id} x`).toBeGreaterThanOrEqual(0);
        expect(h.y, `${h.id} y`).toBeGreaterThanOrEqual(0);
        expect(h.x + h.w, `${h.id} x+w`).toBeLessThanOrEqual(1200);
        expect(h.y + h.h, `${h.id} y+h`).toBeLessThanOrEqual(760);
        expect(h.badgeX, `${h.id} badgeX`).toBeGreaterThanOrEqual(h.x);
        expect(h.badgeX, `${h.id} badgeX`).toBeLessThanOrEqual(h.x + h.w);
        expect(h.badgeY, `${h.id} badgeY`).toBeGreaterThanOrEqual(h.y);
        expect(h.badgeY, `${h.id} badgeY`).toBeLessThanOrEqual(h.y + h.h);
      }
    }
  });

  it('prevents cross-domain icon substring collisions in topic visual resolver (word-boundary + domain-first)', () => {
    const astronomy = getSceneBySlug('the-universe-astronomy')!;
    const astroVisual = TOPIC_VISUALS[astronomy.id]!;
    expect(astroVisual.objectSubjects).toContain('ringed-saturn');
    expect(astroVisual.objectSubjects).toContain('telescope');
    expect(astroVisual.objectSubjects).toContain('solar-eclipse');
    // 2-phase exact slot guarantee: earlier fallbacks must NOT steal telescope / eclipse
    const telescopeIdx = astronomy.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('telescope'));
    const eclipseIdx = astronomy.hotspots.findIndex((h) => h.vocab.word.toLowerCase().includes('eclipse'));
    if (telescopeIdx >= 0 && telescopeIdx < 8) {
      expect(astroVisual.objectSubjects[telescopeIdx]).toBe('telescope');
    }
    if (eclipseIdx >= 0 && eclipseIdx < 8) {
      expect(astroVisual.objectSubjects[eclipseIdx]).toBe('solar-eclipse');
    }
    expect(astroVisual.objectSubjects).not.toContain('crosswalk-street');
    expect(astroVisual.objectSubjects).not.toContain('wallet-cash');
    expect(astroVisual.objectSubjects).not.toContain('ambulance');
    expect(astroVisual.objectSubjects).not.toContain('briefcase-resume');

    const fruit = getSceneBySlug('fruit-market')!;
    const fruitVisual = TOPIC_VISUALS[fruit.id]!;
    expect(fruitVisual.objectSubjects).not.toContain('farm-tractor');
    expect(fruitVisual.objectSubjects).not.toContain('snow-flake');
    expect(fruitVisual.objectSubjects).not.toContain('ambulance');
  });

  it('registers ALL 12 flagship 3D polymer clay dioramas and applies calibrated hotspot coordinates cleanly', () => {
    const flagshipIds = Object.keys(CLAY_ARTWORK_BY_SCENE_ID);
    expect(flagshipIds).toHaveLength(12);
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-01-classroom']).toBe('/scenes/classroom-everyday.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-03-kitchen']).toBe('/scenes/kitchen-vocabulary.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-04-coffee-shop']).toBe('/scenes/coffee-shop-menu.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-06-health-insurance']).toBe('/scenes/health-insurance-clinic.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-10-workplace']).toBe('/scenes/workplace-it-office.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-11-academic']).toBe('/scenes/academic-writing-research.webp');
    expect(CLAY_ARTWORK_BY_SCENE_ID['unit-12-recreation']).toBe('/scenes/recreation-sports-hobbies.webp');

    const kitchen = getSceneBySlug('kitchen-vocabulary')!;
    const blender = kitchen.hotspots.find((h) => h.id === 'kitchen-blender')!;
    expect(blender.x).toBe(CLAY_HOTSPOT_OVERRIDES['unit-03-kitchen']['kitchen-blender'].x);
    expect(blender.y).toBe(CLAY_HOTSPOT_OVERRIDES['unit-03-kitchen']['kitchen-blender'].y);

    const coffee = getSceneBySlug('coffee-shop-menu')!;
    const espresso = coffee.hotspots.find((h) => h.id === 'cafe-espresso-machine')!;
    expect(espresso.x).toBe(CLAY_HOTSPOT_OVERRIDES['unit-04-coffee-shop']['cafe-espresso-machine'].x);

    const envKeys = Object.keys(CLAY_ENV_BACKDROP_BY_ID);
    expect(envKeys.length).toBeGreaterThanOrEqual(12);
    for (const k of envKeys) {
      expect(CLAY_ENV_BACKDROP_BY_ID[k]).toMatch(/^\/scenes\/env\/[a-z-]+\.webp$/);
    }
  });

  it('breaks down multi-syllable words with stress and mnemonic tips', () => {
    const photo = getPhonicsBreakdown('photosynthesis', '/ˌfoʊtoʊˈsɪnθəsɪs/');
    expect(photo.syllableCount).toBeGreaterThanOrEqual(3);
    expect(photo.chunks.some((c) => c.stressed)).toBe(true);
    expect(photo.tip?.zhCN).toContain('光合作用');

    const bouquet = getPhonicsBreakdown('bouquet', '/buˈkeɪ/');
    expect(bouquet.tip?.zhCN).toContain('静音');
  });

  it('provides 6 non-overlapping spatial perspective layouts mapped cleanly to environments', () => {
    const layoutIds = Object.keys(SPATIAL_LAYOUTS) as Array<keyof typeof SPATIAL_LAYOUTS>;
    expect(layoutIds).toHaveLength(6);
    for (const id of layoutIds) {
      const slots = SPATIAL_LAYOUTS[id];
      expect(slots).toHaveLength(8);
      for (const s of slots) {
        expect(s.y + s.h).toBeLessThanOrEqual(580);
        expect(s.depthScale).toBeGreaterThanOrEqual(0.9);
      }
    }
    expect(resolveSpatialLayout('cosmos-space')).toBe('orbital-focus');
    expect(resolveSpatialLayout('market-stall')).toBe('market-shelf');
    expect(resolveSpatialLayout('downtown-street')).toBe('street-perspective');
    expect(resolveSpatialLayout('ocean-coast')).toBe('sky-land-water');
  });

  it('handles Web Audio sound-fx toggling safely without crashing in jsdom', () => {
    setSoundEffectsEnabled(false);
    expect(isSoundEffectsEnabled()).toBe(false);
    expect(() => playTapTone()).not.toThrow();
    setSoundEffectsEnabled(true);
    expect(isSoundEffectsEnabled()).toBe(true);
    expect(() => playCorrectChime(3)).not.toThrow();
  });

  it('supports 3-Minute Focus Session (4-word batches), Toolbox Drawer (A4 Print & Projector), and Blind Recall variants', () => {
    const scene = getSceneBySlug('the-universe-astronomy')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );

    // 1. Launch 3-Minute Focus Session and step through 4-word batch -> quiz
    fireEvent.click(screen.getByRole('button', { name: /开始 3 分钟速通/i }));
    expect(screen.getByTestId('focus-session-overlay')).toBeInTheDocument();
    expect(screen.getByText(/本组第 1 \/ 4 词/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /下一个词/i }));
    fireEvent.click(screen.getByRole('button', { name: /下一个词/i }));
    fireEvent.click(screen.getByRole('button', { name: /下一个词/i }));
    fireEvent.click(screen.getByRole('button', { name: /开始本组 4 词听音检验/i }));
    expect(screen.getByTestId('focus-quiz-panel')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByTestId('focus-session-overlay')).toBeNull();

    // 2. Switch to Practice -> Dictation & Blind Recall variants
    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
    fireEvent.click(screen.getByRole('button', { name: /听音直连/i }));
    expect(screen.getByText(/跳过中文翻译/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /剪影记忆/i }));
    expect(screen.getByText(/点击对应剪影点亮全彩真身/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /听写与跟读/i }));
    expect(screen.getByTestId('dictation-shadowing-lab')).toBeInTheDocument();

    // 3. Open Printable A4 Study Sheet Studio from minimalist Toolbox popover
    fireEvent.click(screen.getByRole('button', { name: /教辅工具箱/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: /A4 教辅打印工坊/i }));
    expect(screen.getByRole('dialog', { name: /A4 教辅打印工坊/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close print preview/i }));
    expect(screen.queryByRole('dialog', { name: /A4 教辅打印工坊/i })).toBeNull();

    // 4. Open Fullscreen Classroom Projector Mode from Toolbox popover
    fireEvent.click(screen.getByRole('button', { name: /教辅工具箱/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: /课堂全屏白板/i }));
    expect(screen.getByTestId('classroom-projector-overlay')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByTestId('classroom-projector-overlay')).toBeNull();
  });

  it('renders Homepage with 3-second interactive 3D clay hero and Chinglish vs Native wall', () => {
    render(
      <AppStateProvider>
        <HomeClient />
      </AppStateProvider>
    );
    expect(screen.getByTestId('hero-live-canvas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /试玩 1 题听音点图/i }));
    expect(screen.getByText(/听音试玩：点击上方图片中对应的厨房物件/i)).toBeInTheDocument();

    const wall = screen.getByTestId('chinglish-vs-native-wall');
    expect(wall).toBeInTheDocument();
    expect(CHINGLISH_VS_NATIVE).toHaveLength(8);
    expect(screen.getByText('turn on the light')).toBeInTheDocument();
    expect(screen.getByText('do yoga')).toBeInTheDocument();
  });

  it('renders ReviewDeckClient with 12-Domain Memory Decay Heatmap, Mistake Notebook, and Cross-Device Sync', () => {
    render(
      <AppStateProvider>
        <ReviewDeckClient />
      </AppStateProvider>
    );
    expect(screen.getByText(/12 大人生领域大脑记忆保鲜热力星图/i)).toBeInTheDocument();
    expect(screen.getByText(/智能错题本/i)).toBeInTheDocument();
    expect(screen.getByTestId('cross-device-sync-panel')).toBeInTheDocument();
  });

  it('encodes and safely merges zero-backend cross-device progress sync codes while ignoring invalid IDs', () => {
    const source = {
      ...createInitialState(),
      masteredWordIds: ['kitchen-blender', 'kitchen-sink', 'fake-deleted-id'],
      streakDays: 7,
      lastActiveDate: '2026-12-09',
    };
    const code = encodeSyncCode(source);
    expect(code.startsWith('SLX1.')).toBe(true);

    const target = {
      ...createInitialState(),
      masteredWordIds: ['kitchen-sink'],
      streakDays: 2,
    };
    const res = decodeAndMergeSyncCode(`https://scenelex.app/review?sync=${code}`, target);
    expect(res).not.toBeNull();
    expect(res!.addedWords).toBe(1);
    expect(res!.merged.masteredWordIds).toContain('kitchen-blender');
    expect(res!.merged.masteredWordIds).toContain('kitchen-sink');
    expect(res!.merged.masteredWordIds).not.toContain('fake-deleted-id');
    expect(res!.merged.streakDays).toBe(7);
    expect(decodeAndMergeSyncCode('INVALID_CODE', target)).toBeNull();
  });

  it('renders PronunciationLabClient minimal pairs & ear-training quiz and PlacementQuizClient 8-question roadmap', () => {
    render(
      <AppStateProvider>
        <PronunciationLabClient />
      </AppStateProvider>
    );
    expect(screen.getByText(/华人发音痛点/i)).toBeInTheDocument();
    expect(screen.getByText('think')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /10 题听音辨词盲测/i }));
    expect(screen.getByTestId('pronunciation-quiz-panel')).toBeInTheDocument();

    render(
      <AppStateProvider>
        <PlacementQuizClient />
      </AppStateProvider>
    );
    expect(screen.getByTestId('placement-question-card')).toBeInTheDocument();
    for (let i = 0; i < 8; i++) {
      const card = screen.getByTestId('placement-question-card');
      const optionBtns = Array.from(card.querySelectorAll('button')).filter(
        (b) => !b.textContent?.includes('收听真人发音')
      );
      fireEvent.click(optionBtns[0]);
    }
    expect(screen.getByTestId('placement-result-card')).toBeInTheDocument();
  });
});
