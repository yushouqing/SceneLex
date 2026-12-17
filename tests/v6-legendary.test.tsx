import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { classifyFoleyCategory } from '@/lib/foley-fx';
import { analyzeConnectedSpeech, countConnectedFeatures } from '@/lib/connected-speech';
import { getQuestForScene } from '@/data/quests';
import { encodeCustomDeck, decodeCustomDeck } from '@/lib/custom-deck';
import { SCENES, getSceneBySlug, isFlagshipScene } from '@/data/scenes';
import { UNITS } from '@/data/units';
import { AppStateProvider } from '@/context/AppStateProvider';
import { ConnectedSpeechText } from '@/components/scene/ConnectedSpeechText';
import { LivingSceneCanvas } from '@/components/scene/LivingSceneCanvas';
import { ClayTownWorldMap } from '@/components/atlas/ClayTownWorldMap';
import { LiveRoleplayStage } from '@/components/scene/LiveRoleplayStage';

describe('SceneLex 6.0 Wave 1–3 Legendary Upgrades', () => {
  it('classifies real-world Foley sound categories accurately across domains', () => {
    expect(classifyFoleyCategory('rinse the dishes', 'kitchen-vocabulary')).toBe('water');
    expect(classifyFoleyCategory('espresso machine', 'coffee-shop-menu')).toBe('steam');
    expect(classifyFoleyCategory('acoustic guitar', 'recreation-sports-hobbies')).toBe('guitar');
    expect(classifyFoleyCategory('boarding pass', 'airport-travel-hub')).toBe('airplane');
    expect(classifyFoleyCategory('camera')).toBe('camera');
    expect(classifyFoleyCategory('keyboard')).toBe('keyboard');
  });

  it('annotates C+V linking arcs, weak forms, and unreleased plosives in Connected Speech X-Ray', () => {
    const tokens = analyzeConnectedSpeech('Rinse it at the next stop for a good morning.');
    const counts = countConnectedFeatures(tokens);
    expect(counts.links).toBeGreaterThanOrEqual(2); // Rinse‿it, it‿at
    expect(counts.weakForms).toBeGreaterThanOrEqual(3); // at, the, for, a
    expect(counts.elisions).toBeGreaterThanOrEqual(2); // nex(t) stop, goo(d) morning

    render(<ConnectedSpeechText sentence="Pick up an apple at the next stop." locale="zh-CN" />);
    fireEvent.click(screen.getByTestId('toggle-xray-btn'));
    expect(screen.getByText(/0\.75×/)).toBeInTheDocument();
    expect(screen.getByText(/1\.15×/)).toBeInTheDocument();
  });

  it('guarantees ALL 12 bespoke flagship quests and topic quests target 100% valid hotspot IDs', () => {
    const flagships = SCENES.filter((s) => isFlagshipScene(s.slug));
    expect(flagships).toHaveLength(12);
    for (const scene of flagships) {
      const quest = getQuestForScene(scene);
      expect(quest.steps.length).toBeGreaterThanOrEqual(4);
      const validIds = new Set(scene.hotspots.map((h) => h.id));
      for (const step of quest.steps) {
        expect(validIds.has(step.targetHotspotId), `Invalid quest target ${step.targetHotspotId} in ${scene.id}`).toBe(
          true
        );
      }
    }

    const fruit = getSceneBySlug('fruit-market')!;
    const topicQuest = getQuestForScene(fruit);
    expect(topicQuest.steps).toHaveLength(4);
  });

  it('encodes/decodes zero-backend custom 3D clay decks and sanitizes unsafe backdrop URLs', () => {
    const token = encodeCustomDeck({
      v: 1,
      title: 'Test Class Deck',
      backdrop: '/scenes/env/cosmos-space.webp',
      cards: [
        { word: 'galaxy', zh: '星系' },
        { word: 'orbit', zh: '轨道' },
      ],
    });
    expect(token.startsWith('SLD1.')).toBe(true);
    const decoded = decodeCustomDeck(`https://scenelex.app/studio?deck=${encodeURIComponent(token)}`);
    expect(decoded?.title).toBe('Test Class Deck');
    expect(decoded?.backdrop).toBe('/scenes/env/cosmos-space.webp');
    expect(decoded?.cards).toHaveLength(2);

    // Unsafe external backdrop must be sanitized to local clay scene
    const badToken = encodeCustomDeck({
      v: 1,
      title: 'Unsafe',
      backdrop: 'https://evil.example/x.png',
      cards: [{ word: 'hello', zh: '你好' }],
    });
    const safeDecoded = decodeCustomDeck(badToken);
    expect(safeDecoded?.backdrop).toBe('/scenes/kitchen-vocabulary.webp');
  });

  it('cycles LivingSceneCanvas Day -> Golden -> Night lighting mood cleanly', () => {
    const kitchen = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <LivingSceneCanvas
        scene={kitchen}
        selectedId={kitchen.hotspots[0].id}
        masteredIds={new Set()}
        blindMode={false}
        showChinese
        locale="zh-CN"
        onSelectHotspot={() => {}}
      />
    );
    const btn = screen.getByTestId('lighting-mood-btn');
    expect(btn.textContent).toContain('日光');
    fireEvent.click(btn);
    expect(btn.textContent).toContain('暖阳');
    fireEvent.click(btn);
    expect(btn.textContent).toContain('夜灯');
  });

  it('renders interactive ClayTownWorldMap with all 12 districts and LiveRoleplayStage', () => {
    const districts = UNITS.map((u) => {
      const s = SCENES.find((sc) => sc.unitId === u.id)!;
      return { unitId: u.id, sceneId: s.id, flagshipSlug: s.slug, vocabIds: s.hotspots.map((h) => h.vocab.id) };
    });
    const kitchen = getSceneBySlug('kitchen-vocabulary')!;

    render(
      <AppStateProvider>
        <ClayTownWorldMap districts={districts} />
        <LiveRoleplayStage scene={kitchen} locale="zh-CN" />
      </AppStateProvider>
    );
    expect(screen.getByTestId('clay-town-world-map')).toBeInTheDocument();
    expect(screen.getByTestId('live-roleplay-stage')).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/点麦克风说英语/);
    fireEvent.change(input, { target: { value: 'I will rinse the dishes in the sink.' } });
    fireEvent.click(screen.getByRole('button', { name: /发送/ }));
    expect(screen.getByText(/成功命中场景核心词/)).toBeInTheDocument();
  });
});
