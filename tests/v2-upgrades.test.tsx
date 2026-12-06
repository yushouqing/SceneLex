import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { ReviewDeckClient } from '@/components/review/ReviewDeckClient';
import { getSceneBySlug } from '@/data/scenes';
import { SPATIAL_LAYOUTS, resolveSpatialLayout } from '@/data/topics/builder';
import { getPhonicsBreakdown } from '@/lib/phonics';
import {
  isSoundEffectsEnabled,
  playCorrectChime,
  playTapTone,
  setSoundEffectsEnabled,
} from '@/lib/sound-fx';

describe('SceneLex 2.0 Multidisciplinary Upgrades', () => {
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

  it('supports 3D Isometric Diorama, Audio-Only & Silhouette Recall, Dictation Lab, A4 Print & Projector Mode', () => {
    const scene = getSceneBySlug('the-universe-astronomy')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );

    // 1. Toggle 3D Isometric Diorama
    fireEvent.click(screen.getByRole('button', { name: /3D 立体实景/i }));
    expect(screen.getByTestId('isometric-3d-diorama')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /返回 2\.5D 实景/i }));
    expect(screen.queryByTestId('isometric-3d-diorama')).toBeNull();

    // 2. Switch to Mode 5: Dictation & Shadowing Lab
    fireEvent.click(screen.getByRole('tab', { name: /听写与跟读/i }));
    expect(screen.getByTestId('dictation-shadowing-lab')).toBeInTheDocument();

    // 3. Switch to Blind Recall -> Audio-Only & Silhouette variants
    fireEvent.click(screen.getByRole('tab', { name: /盲测/i }));
    fireEvent.click(screen.getByRole('button', { name: /听音直连/i }));
    expect(screen.getByText(/跳过中文翻译/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /剪影记忆/i }));
    expect(screen.getByText(/点击对应剪影点亮全彩真身/i)).toBeInTheDocument();

    // 4. Open Printable A4 Study Sheet Studio
    fireEvent.click(screen.getByRole('button', { name: /A4 教辅打印/i }));
    expect(screen.getByRole('dialog', { name: /A4 教辅打印工坊/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close print preview/i }));
    expect(screen.queryByRole('dialog', { name: /A4 教辅打印工坊/i })).toBeNull();

    // 5. Open Fullscreen Classroom Projector Mode
    fireEvent.click(screen.getByRole('button', { name: /课堂白板/i }));
    expect(screen.getByTestId('classroom-projector-overlay')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByTestId('classroom-projector-overlay')).toBeNull();
  });

  it('renders ReviewDeckClient with 12-Domain Memory Decay Heatmap and Mistake Notebook', () => {
    render(
      <AppStateProvider>
        <ReviewDeckClient />
      </AppStateProvider>
    );
    expect(screen.getByText(/12 大人生领域大脑记忆保鲜热力星图/i)).toBeInTheDocument();
    expect(screen.getByText(/智能错题本/i)).toBeInTheDocument();
  });
});
