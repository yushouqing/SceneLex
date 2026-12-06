import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { UnitHubClient } from '@/components/atlas/UnitHubClient';
import { getSceneBySlug, getSceneByUnitId } from '@/data/scenes';
import { getUnitById } from '@/data/units';

afterEach(() => {
  vi.useRealTimers();
});

describe('SceneStudioClient 4-Mode Studio & Auto-Tour', () => {
  it('switches across Explore, Blind Recall, Sentence Lab, and Story & Dialogue modes', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    expect(screen.getByRole('tab', { name: /探索|Explore/i })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('tab', { name: /盲测|Blind/i }));
    expect(screen.getByTestId('blind-recall-panel')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /拼句|Sentence/i }));
    expect(screen.getByTestId('sentence-grammar-lab')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /故事|Story/i }));
    expect(screen.getByTestId('story-dialogue-lab')).toBeInTheDocument();
  });

  it('prevents double-scoring when clicking the correct hotspot twice rapidly in Blind Recall', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    fireEvent.click(screen.getByRole('tab', { name: /盲测|Blind/i }));
    const targetBadge = screen.getByTestId('blind-target-badge').getAttribute('data-badge')!;
    const btn = screen.getByRole('button', { name: new RegExp(`^${targetBadge}\\b`) });
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(screen.getByTestId('blind-score').textContent).toContain('1');
  });

  it('toggles Blind Recall mode with keyboard shortcut B', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    fireEvent.keyDown(window, { key: 'b' });
    expect(screen.getByTestId('blind-recall-panel')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'b' });
    expect(screen.queryByTestId('blind-recall-panel')).toBeNull();
  });

  it('runs Audio Auto-Tour cleanly and stops when toggled off or switching modes', () => {
    vi.useFakeTimers();
    const scene = getSceneBySlug('classroom-everyday')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    const tourBtn = screen.getByRole('button', { name: /全图跟读漫游/i });
    expect(tourBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(tourBtn);
    expect(screen.getByRole('button', { name: /停止漫游跟读/i })).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('button', { name: /停止漫游跟读/i })).toHaveAttribute('aria-pressed', 'true');

    // Switching mode stops Auto-Tour cleanly
    fireEvent.click(screen.getByRole('tab', { name: /盲测|Blind/i }));
    expect(screen.getByRole('button', { name: /全图跟读漫游/i })).toHaveAttribute('aria-pressed', 'false');
  });

  it('renders UnitHubClient with ALL unit topics clickable and live', () => {
    const unit = getUnitById('academic-study')!;
    const scene = getSceneByUnitId('academic-study')!;
    render(
      <AppStateProvider>
        <UnitHubClient unit={unit} scene={scene} />
      </AppStateProvider>
    );
    expect(screen.getByRole('heading', { name: /Academic Study/i })).toBeInTheDocument();
    expect(screen.getByText(/thesis statement/i)).toBeInTheDocument();
    // Every single one of the 18 topics in Unit 11 must have a live link
    for (const topic of unit.topics) {
      const links = screen.getAllByRole('link').filter(
        (el) => el.getAttribute('href') === `/scenes/${topic.liveSceneSlug}`
      );
      expect(links.length, `Missing live link for ${topic.code} ${topic.en}`).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders a newly authored Topic Visual Board scene (11.10 The Universe) across all 4 modes', () => {
    const scene = getSceneBySlug('the-universe-astronomy')!;
    expect(scene).toBeDefined();
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    expect(screen.getByRole('heading', { name: /The Universe & Space Exploration/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^solar system$/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /拼句|Sentence/i }));
    expect(screen.getByTestId('sentence-grammar-lab')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /故事|Story/i }));
    expect(screen.getByTestId('story-dialogue-lab')).toBeInTheDocument();
  });
});
