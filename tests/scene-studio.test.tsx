import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { getSceneBySlug } from '@/data/scenes';

describe('SceneStudioClient 4-Mode Studio', () => {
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
});
