import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  createInitialState,
  loadUserState,
  getDueReviewIds,
  recordReviewRating,
  importStateJson,
  markWordMastered,
  STORAGE_KEY,
} from '@/lib/fsrs-store';
import { searchCatalog } from '@/lib/search';
import { speakText } from '@/lib/speech';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { GlobalSearchBar } from '@/components/atlas/GlobalSearchBar';
import { ReviewDeckClient } from '@/components/review/ReviewDeckClient';
import { DailyChallengeClient } from '@/components/daily/DailyChallengeClient';
import { getSceneBySlug } from '@/data/scenes';
import { getTodayDateString } from '@/lib/daily-challenge';

describe('Final Review Regression Tests (Critical & Important)', () => {
  it('CRITICAL-1: sanitizes malformed cards in localStorage and rejects invalid cards in importStateJson', () => {
    const corrupted = {
      getItem: () =>
        JSON.stringify({
          version: 1,
          masteredWordIds: [],
          cards: {
            nullEntry: null,
            badDate: { vocabId: 'badDate', due: 'not-a-date', state: 0 },
            missingFields: { vocabId: 'missingFields' },
          },
        }),
    };
    const state = loadUserState(corrupted);
    expect(() => getDueReviewIds(state, new Date('2026-12-06T00:00:00Z'))).not.toThrow();
    expect(Object.keys(state.cards)).toEqual([]);
    expect(() => recordReviewRating(state, 'kitchen-counter', 3, new Date('2026-12-06T00:00:00Z'))).not.toThrow();

    expect(importStateJson(JSON.stringify({ version: 1, masteredWordIds: [], cards: null })).ok).toBe(false);
    expect(importStateJson(JSON.stringify({ version: 1, masteredWordIds: [], cards: [] })).ok).toBe(false);
    expect(
      importStateJson(
        JSON.stringify({
          version: 1,
          masteredWordIds: [],
          cards: { broken: { vocabId: 'broken', due: 'invalid' } },
        })
      ).ok
    ).toBe(false);
  });

  it('IMPORTANT-2: markWordMastered does NOT flood dueReviewIds with already-mastered words', () => {
    const t0 = new Date('2026-12-06T10:00:00Z');
    const state = markWordMastered(createInitialState(), 'kitchen-counter', 'kitchen-vocabulary', t0);
    expect(state.masteredWordIds).toContain('kitchen-counter');
    expect(getDueReviewIds(state, t0)).not.toContain('kitchen-counter');
  });

  it('IMPORTANT-4a: searchCatalog suppresses unrelated topics when filtering only by vocab tag', () => {
    const res = searchCatalog('', { tag: 'awl' });
    expect(res.vocab.length).toBeGreaterThan(0);
    expect(res.topics).toHaveLength(0);
  });

  it('IMPORTANT-4b: GlobalSearchBar shows both matching vocab and matching topics together', () => {
    render(
      <AppStateProvider>
        <GlobalSearchBar />
      </AppStateProvider>
    );
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'kitchen' } });
    expect(screen.getByText(/3\.6/)).toBeInTheDocument();
  });

  it('IMPORTANT-5: SceneStudioClient ignores Ctrl+B and does not hijack Space on a focused button', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );
    fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
    expect(screen.queryByTestId('blind-recall-panel')).toBeNull();

    const tabBtn = screen.getByRole('tab', { name: /看图学|探索|Explore/i });
    tabBtn.focus();
    const evt = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    tabBtn.dispatchEvent(evt);
    expect(evt.defaultPrevented).toBe(false);
  });

  it('IMPORTANT-3: ReviewDeckClient ignores orphaned unknown vocabIds and shows 0 valid due count', () => {
    const orphanState = {
      ...createInitialState(),
      cards: {
        'deleted-old-word': {
          vocabId: 'deleted-old-word',
          due: '2020-01-01T00:00:00.000Z',
          stability: 1,
          difficulty: 5,
          elapsed_days: 0,
          scheduled_days: 0,
          learning_steps: 0,
          reps: 0,
          lapses: 0,
          state: 0,
        },
      },
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orphanState));
    render(
      <AppStateProvider>
        <ReviewDeckClient />
      </AppStateProvider>
    );
    expect(screen.getByTestId('due-count-value').textContent).toBe('0');
    window.localStorage.removeItem(STORAGE_KEY);
  });

  it('IMPORTANT-7: speakText prefers underscore en_GB voice over en-US for en-GB accent', () => {
    const speakMock = vi.fn();
    const cancelMock = vi.fn();
    const usVoice = { lang: 'en-US', name: 'US Voice' } as SpeechSynthesisVoice;
    const ukVoice = { lang: 'en_GB', name: 'UK Voice' } as SpeechSynthesisVoice;
    const captured: { instance?: { voice?: SpeechSynthesisVoice } } = {};
    class FakeUtterance {
      text: string;
      lang = '';
      rate = 1;
      voice?: SpeechSynthesisVoice;
      constructor(t: string) {
        this.text = t;
        captured.instance = this;
      }
    }
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { speak: speakMock, cancel: cancelMock, getVoices: () => [usVoice, ukVoice] },
    });
    const res = speakText('sink', { accent: 'en-GB' });
    expect(res.supported).toBe(true);
    expect(captured.instance?.voice).toBe(ukVoice);
    vi.unstubAllGlobals();
  });

  it('IMPORTANT-10: DailyChallengeClient restores completed record for today on mount', () => {
    const today = getTodayDateString();
    const completedState = {
      ...createInitialState(),
      dailyRecords: {
        [today]: {
          date: today,
          sceneSlug: 'kitchen-vocabulary',
          results: [true, true, true, false, true, true, true, true, true, true],
          score: 9,
          total: 10,
        },
      },
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedState));
    render(
      <AppStateProvider>
        <DailyChallengeClient />
      </AppStateProvider>
    );
    expect(screen.getByText(/9 \/ 10/)).toBeInTheDocument();
    window.localStorage.removeItem(STORAGE_KEY);
  });
});
