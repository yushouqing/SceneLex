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

describe('SceneStudioClient Minimalist 3-Mode Studio & Auto-Tour', () => {
  it('switches across Explore, Practice (Blind / Dictation / Sentence), and Story modes', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    expect(screen.getByRole('tab', { name: /看图学/i })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
    expect(screen.getByTestId('blind-recall-panel')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /听写与跟读/i }));
    expect(screen.getByTestId('dictation-shadowing-lab')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /拼句微语法/i }));
    expect(screen.getByTestId('sentence-grammar-lab')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /情景说/i }));
    expect(screen.getByTestId('story-dialogue-lab')).toBeInTheDocument();
  });

  it('prevents double-scoring when clicking the correct hotspot twice rapidly in Blind Recall', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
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
    expect(screen.getByRole('button', { name: /正在全图漫游跟读/i })).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('button', { name: /正在全图漫游跟读/i })).toHaveAttribute('aria-pressed', 'true');

    // Switching mode stops Auto-Tour cleanly
    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
    expect(screen.queryByRole('button', { name: /正在全图漫游跟读/i })).toBeNull();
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
    for (const topic of unit.topics) {
      const links = screen.getAllByRole('link').filter(
        (el) => el.getAttribute('href') === `/scenes/${topic.liveSceneSlug}`
      );
      expect(links.length, `Missing live link for ${topic.code} ${topic.en}`).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders a Topic Visual Board scene (11.10 The Universe) across all modes', () => {
    const scene = getSceneBySlug('the-universe-astronomy')!;
    expect(scene).toBeDefined();
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    expect(screen.getByRole('heading', { name: /The Universe & Space Exploration/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^solar system$/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
    fireEvent.click(screen.getByRole('button', { name: /拼句微语法/i }));
    expect(screen.getByTestId('sentence-grammar-lab')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /情景说/i }));
    expect(screen.getByTestId('story-dialogue-lab')).toBeInTheDocument();
  });
});
