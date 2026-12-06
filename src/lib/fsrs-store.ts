import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { DailyRecord, Locale, StoredCard, UserState, VocabItem } from '@/types/scenelex';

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

function isValidStoredCard(val: unknown): val is StoredCard {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const c = val as Record<string, unknown>;
  if (typeof c.vocabId !== 'string' || !c.vocabId) return false;
  if (typeof c.due !== 'string' || !Number.isFinite(Date.parse(c.due))) return false;
  if (typeof c.stability !== 'number' || !Number.isFinite(c.stability)) return false;
  if (typeof c.difficulty !== 'number' || !Number.isFinite(c.difficulty)) return false;
  if (typeof c.elapsed_days !== 'number' || !Number.isFinite(c.elapsed_days)) return false;
  if (typeof c.scheduled_days !== 'number' || !Number.isFinite(c.scheduled_days)) return false;
  if (typeof c.reps !== 'number' || !Number.isFinite(c.reps)) return false;
  if (typeof c.lapses !== 'number' || !Number.isFinite(c.lapses)) return false;
  if (typeof c.state !== 'number' || ![0, 1, 2, 3].includes(c.state)) return false;
  if (c.last_review !== undefined && (typeof c.last_review !== 'string' || !Number.isFinite(Date.parse(c.last_review)))) {
    return false;
  }
  return true;
}

function isValidDailyRecord(val: unknown): val is DailyRecord {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const r = val as Record<string, unknown>;
  return (
    typeof r.date === 'string' &&
    typeof r.sceneSlug === 'string' &&
    Array.isArray(r.results) &&
    r.results.every((b) => typeof b === 'boolean') &&
    typeof r.score === 'number' &&
    typeof r.total === 'number'
  );
}

function sanitizeUserState(raw: unknown): UserState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const obj = raw as Record<string, unknown>;

  const safeCards: Record<string, StoredCard> = {};
  if (obj.cards && typeof obj.cards === 'object' && !Array.isArray(obj.cards)) {
    for (const [k, v] of Object.entries(obj.cards as Record<string, unknown>)) {
      if (isValidStoredCard(v)) {
        safeCards[k] = {
          ...v,
          learning_steps: typeof v.learning_steps === 'number' && Number.isFinite(v.learning_steps) ? v.learning_steps : 0,
        };
      }
    }
  }

  const safeDaily: Record<string, DailyRecord> = {};
  if (obj.dailyRecords && typeof obj.dailyRecords === 'object' && !Array.isArray(obj.dailyRecords)) {
    for (const [k, v] of Object.entries(obj.dailyRecords as Record<string, unknown>)) {
      if (isValidDailyRecord(v)) {
        safeDaily[k] = v;
      }
    }
  }

  return {
    version: 1,
    locale: obj.locale === 'zh-TW' ? 'zh-TW' : 'zh-CN',
    theme: obj.theme === 'dark' ? 'dark' : 'light',
    streakDays:
      typeof obj.streakDays === 'number' && Number.isFinite(obj.streakDays) && obj.streakDays >= 0
        ? Math.floor(obj.streakDays)
        : 0,
    lastActiveDate: typeof obj.lastActiveDate === 'string' ? obj.lastActiveDate : null,
    masteredWordIds: Array.isArray(obj.masteredWordIds)
      ? Array.from(new Set(obj.masteredWordIds.filter((id): id is string => typeof id === 'string')))
      : [],
    cards: safeCards,
    dailyRecords: safeDaily,
  };
}

export function loadUserState(storage?: Pick<Storage, 'getItem'>): UserState {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store || typeof store.getItem !== 'function') return createInitialState();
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
    if (!store || typeof store.setItem !== 'function') return;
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
  if (state.cards[vocabId] && isValidStoredCard(state.cards[vocabId])) {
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

  // If the word is already in the FSRS queue and due, advance it as Good instead of creating a new due-now card
  const existing = state.cards[vocabId];
  if (existing && isValidStoredCard(existing) && new Date(existing.due).getTime() <= now.getTime()) {
    const advanced = recordReviewRating(state, vocabId, 3, now);
    return {
      ...advanced,
      masteredWordIds: Array.from(masteredSet),
    };
  }

  return {
    ...state,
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
  const stored = state.cards[vocabId];
  const currentCard = stored && isValidStoredCard(stored) ? deserializeCard(stored) : createEmptyCard(now);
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
      if (!isValidStoredCard(card)) return false;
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
      Array.isArray(parsed) ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.masteredWordIds) ||
      !parsed.cards ||
      typeof parsed.cards !== 'object' ||
      Array.isArray(parsed.cards)
    ) {
      return { ok: false, error: 'Invalid SceneLex backup schema' };
    }
    for (const v of Object.values(parsed.cards as Record<string, unknown>)) {
      if (!isValidStoredCard(v)) {
        return { ok: false, error: 'Backup contains malformed FSRS card entry' };
      }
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
