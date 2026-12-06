import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { Locale, StoredCard, UserState, VocabItem } from '@/types/scenelex';

export const STORAGE_KEY = 'scenelex_state_v1';

const scheduler = fsrs();

export function createInitialState(): UserState {
  return {
    version: 1,
    locale: 'zh-CN',
    theme: 'light',
    streakDays: 0,
    lastActiveDate: null,
    masteredWordIds: [],
    cards: {},
    dailyRecords: {},
  };
}

function sanitizeUserState(raw: unknown): UserState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  return {
    version: 1,
    locale: obj.locale === 'zh-TW' ? 'zh-TW' : 'zh-CN',
    theme: obj.theme === 'dark' ? 'dark' : 'light',
    streakDays: typeof obj.streakDays === 'number' && Number.isFinite(obj.streakDays) && obj.streakDays >= 0
      ? Math.floor(obj.streakDays)
      : 0,
    lastActiveDate: typeof obj.lastActiveDate === 'string' ? obj.lastActiveDate : null,
    masteredWordIds: Array.isArray(obj.masteredWordIds)
      ? obj.masteredWordIds.filter((id): id is string => typeof id === 'string')
      : [],
    cards:
      obj.cards && typeof obj.cards === 'object' && !Array.isArray(obj.cards)
        ? (obj.cards as Record<string, StoredCard>)
        : {},
    dailyRecords:
      obj.dailyRecords && typeof obj.dailyRecords === 'object' && !Array.isArray(obj.dailyRecords)
        ? (obj.dailyRecords as UserState['dailyRecords'])
        : {},
  };
}

export function loadUserState(storage?: Pick<Storage, 'getItem'>): UserState {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return createInitialState();
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return sanitizeUserState(parsed);
  } catch {
    return createInitialState();
  }
}

export function saveUserState(state: UserState, storage?: Pick<Storage, 'setItem'>): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    store.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

function serializeCard(vocabId: string, card: Card): StoredCard {
  return {
    vocabId,
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: Number(card.state),
    last_review: card.last_review ? card.last_review.toISOString() : undefined,
  };
}

function deserializeCard(stored: StoredCard): Card {
  return {
    due: new Date(stored.due),
    stability: stored.stability,
    difficulty: stored.difficulty,
    elapsed_days: stored.elapsed_days,
    scheduled_days: stored.scheduled_days,
    learning_steps: stored.learning_steps ?? 0,
    reps: stored.reps,
    lapses: stored.lapses,
    state: stored.state,
    last_review: stored.last_review ? new Date(stored.last_review) : undefined,
  };
}

export function enqueueForReview(state: UserState, vocabId: string, now: Date = new Date()): UserState {
  if (state.cards[vocabId]) {
    return state;
  }
  const empty = createEmptyCard(now);
  return {
    ...state,
    cards: {
      ...state.cards,
      [vocabId]: serializeCard(vocabId, empty),
    },
  };
}

export function markWordMastered(
  state: UserState,
  vocabId: string,
  _sceneSlug?: string,
  now: Date = new Date()
): UserState {
  const masteredSet = new Set(state.masteredWordIds);
  masteredSet.add(vocabId);
  const withCard = enqueueForReview(state, vocabId, now);
  return {
    ...withCard,
    masteredWordIds: Array.from(masteredSet),
  };
}

function toGrade(rating: 1 | 2 | 3 | 4): Grade {
  switch (rating) {
    case 1:
      return Rating.Again;
    case 2:
      return Rating.Hard;
    case 3:
      return Rating.Good;
    case 4:
      return Rating.Easy;
  }
}

export function recordReviewRating(
  state: UserState,
  vocabId: string,
  rating: 1 | 2 | 3 | 4,
  now: Date = new Date()
): UserState {
  const currentCard = state.cards[vocabId] ? deserializeCard(state.cards[vocabId]) : createEmptyCard(now);
  const scheduled = scheduler.repeat(currentCard, now);
  const nextCard = scheduled[toGrade(rating)].card;

  const masteredSet = new Set(state.masteredWordIds);
  if (rating >= 3) {
    masteredSet.add(vocabId);
  }

  return {
    ...state,
    masteredWordIds: Array.from(masteredSet),
    cards: {
      ...state.cards,
      [vocabId]: serializeCard(vocabId, nextCard),
    },
  };
}

export function getDueReviewIds(state: UserState, now: Date = new Date()): string[] {
  const nowMs = now.getTime();
  return Object.values(state.cards)
    .filter((card) => {
      const dueMs = new Date(card.due).getTime();
      return Number.isFinite(dueMs) && dueMs <= nowMs;
    })
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())
    .map((c) => c.vocabId);
}

function daysBetween(prevDateStr: string, nextDateStr: string): number {
  const prev = new Date(`${prevDateStr}T00:00:00Z`).getTime();
  const next = new Date(`${nextDateStr}T00:00:00Z`).getTime();
  if (!Number.isFinite(prev) || !Number.isFinite(next)) return 999;
  return Math.round((next - prev) / (24 * 60 * 60 * 1000));
}

export function updateDailyStreak(state: UserState, todayStr: string): UserState {
  if (!state.lastActiveDate) {
    return { ...state, streakDays: 1, lastActiveDate: todayStr };
  }
  if (state.lastActiveDate === todayStr) {
    return state;
  }
  const diff = daysBetween(state.lastActiveDate, todayStr);
  if (diff === 1) {
    return { ...state, streakDays: state.streakDays + 1, lastActiveDate: todayStr };
  }
  if (diff > 1) {
    return { ...state, streakDays: 1, lastActiveDate: todayStr };
  }
  return state;
}

export function exportStateJson(state: UserState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(
  raw: string
): { ok: true; state: UserState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.masteredWordIds) ||
      typeof parsed.cards !== 'object'
    ) {
      return { ok: false, error: 'Invalid SceneLex backup schema' };
    }
    return { ok: true, state: sanitizeUserState(parsed) };
  } catch {
    return { ok: false, error: 'Invalid JSON format' };
  }
}

function csvEscape(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

export function exportAnkiCsv(items: VocabItem[], locale: Locale): string {
  const header = ['Word', 'IPA', 'Meaning', 'Collocation', 'Example', 'Tags'].join(',');
  const rows = items.map((item) => {
    const meaning = locale === 'zh-TW' ? item.zhTW : item.zhCN;
    const example = `${item.example.en} (${locale === 'zh-TW' ? item.example.zhTW : item.example.zhCN})`;
    return [
      csvEscape(item.word),
      csvEscape(item.ipa),
      csvEscape(meaning),
      csvEscape(item.collocation),
      csvEscape(example),
      csvEscape(item.tags.join(' ')),
    ].join(',');
  });
  return [header, ...rows].join('\n');
}
