import { describe, it, expect } from 'vitest';
import {
  createInitialState,
  loadUserState,
  enqueueForReview,
  recordReviewRating,
  getDueReviewIds,
  updateDailyStreak,
  exportStateJson,
  importStateJson,
  exportAnkiCsv,
  STORAGE_KEY,
} from '@/lib/fsrs-store';
import { getAllVocab } from '@/data/scenes';

describe('Local-First FSRS Store', () => {
  it('recovers safely from corrupted or partial localStorage JSON', () => {
    const broken = { getItem: () => '{bad json' };
    expect(loadUserState(broken).masteredWordIds).toEqual([]);
    const partial = { getItem: () => JSON.stringify({ streakDays: 5 }) };
    const loaded = loadUserState(partial);
    expect(loaded.streakDays).toBe(5);
    expect(loaded.cards).toEqual({});
    expect(STORAGE_KEY).toBe('scenelex_state_v1');
  });

  it('schedules reviews via FSRS and moves cards out of due queue on Good rating', () => {
    const t0 = new Date('2026-12-05T10:00:00Z');
    let state = enqueueForReview(createInitialState(), 'kitchen-counter', t0);
    expect(getDueReviewIds(state, t0)).toContain('kitchen-counter');
    state = recordReviewRating(state, 'kitchen-counter', 3, t0);
    expect(getDueReviewIds(state, t0)).not.toContain('kitchen-counter');
    const future = new Date('2027-01-01T10:00:00Z');
    expect(getDueReviewIds(state, future)).toContain('kitchen-counter');
  });

  it('tracks consecutive daily streaks without double-counting the same day', () => {
    let s = updateDailyStreak(createInitialState(), '2026-12-05');
    expect(s.streakDays).toBe(1);
    s = updateDailyStreak(s, '2026-12-05');
    expect(s.streakDays).toBe(1);
    s = updateDailyStreak(s, '2026-12-06');
    expect(s.streakDays).toBe(2);
    s = updateDailyStreak(s, '2026-12-09');
    expect(s.streakDays).toBe(1);
  });

  it('round-trips JSON backup, rejects invalid imports, and exports valid Anki CSV', () => {
    const s = updateDailyStreak(createInitialState(), '2026-12-05');
    const parsed = importStateJson(exportStateJson(s));
    expect(parsed.ok).toBe(true);
    expect(importStateJson('{"invalid":true}').ok).toBe(false);
    const csv = exportAnkiCsv(getAllVocab().slice(0, 2), 'zh-CN');
    expect(csv.split('\n').length).toBeGreaterThanOrEqual(3);
  });
});
