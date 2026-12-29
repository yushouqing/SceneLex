'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createInitialState,
  enqueueForReview,
  getDueReviewIds,
  loadUserState,
  markWordMastered,
  recordReviewRating,
  saveUserState,
  updateDailyStreak,
} from '@/lib/fsrs-store';
import { getTodayDateString } from '@/lib/daily-challenge';
import { setSoundEffectsEnabled } from '@/lib/sound-fx';
import { withBasePath } from '@/lib/base-path';
import { preloadAudioManifest } from '@/lib/speech';
import { VALID_VOCAB_IDS } from '@/data/valid-vocab-ids';
import type { DailyRecord, Locale, MistakeEntry, StudyTrack, UserState } from '@/types/scenelex';

interface AppStateContextValue {
  state: UserState;
  hydrated: boolean;
  locale: Locale;
  studyTrack: StudyTrack;
  soundEnabled: boolean;
  mistakes: Record<string, MistakeEntry>;
  dueReviewIds: string[];
  masteredSet: Set<string>;
  setLocale: (locale: Locale) => void;
  setStudyTrack: (track: StudyTrack) => void;
  toggleSound: () => void;
  toggleTheme: () => void;
  markMastered: (vocabId: string, sceneSlug?: string) => void;
  addToReview: (vocabId: string) => void;
  recordMistake: (vocabId: string) => void;
  clearMistake: (vocabId: string) => void;
  rateReview: (vocabId: string, rating: 1 | 2 | 3 | 4) => void;
  recordDailyResult: (record: DailyRecord) => void;
  replaceState: (next: UserState) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(() => createInitialState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadUserState();
    setState(loaded);
    setSoundEffectsEnabled(loaded.soundEnabled ?? true);
    setHydrated(true);
    preloadAudioManifest();

    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      process.env.NODE_ENV === 'production'
    ) {
      navigator.serviceWorker.register(withBasePath('/sw.js')).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveUserState(state);
    setSoundEffectsEnabled(state.soundEnabled ?? true);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      document.documentElement.lang = state.locale;
    }
  }, [state, hydrated]);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  }, []);

  const setStudyTrack = useCallback((studyTrack: StudyTrack) => {
    setState((prev) => ({ ...prev, studyTrack }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      soundEnabled: !(prev.soundEnabled ?? true),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const markMastered = useCallback((vocabId: string, sceneSlug?: string) => {
    setState((prev) => {
      const withMaster = markWordMastered(prev, vocabId, sceneSlug, new Date());
      return updateDailyStreak(withMaster, getTodayDateString());
    });
  }, []);

  const addToReview = useCallback((vocabId: string) => {
    setState((prev) => enqueueForReview(prev, vocabId, new Date()));
  }, []);

  const recordMistake = useCallback((vocabId: string) => {
    setState((prev) => {
      const enqueued = enqueueForReview(prev, vocabId, new Date());
      const existing = enqueued.mistakes?.[vocabId];
      return {
        ...enqueued,
        mistakes: {
          ...(enqueued.mistakes ?? {}),
          [vocabId]: {
            count: (existing?.count ?? 0) + 1,
            lastMissed: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const clearMistake = useCallback((vocabId: string) => {
    setState((prev) => {
      if (!prev.mistakes || !prev.mistakes[vocabId]) return prev;
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[vocabId];
      return { ...prev, mistakes: nextMistakes };
    });
  }, []);

  const rateReview = useCallback((vocabId: string, rating: 1 | 2 | 3 | 4) => {
    setState((prev) => {
      const rated = recordReviewRating(prev, vocabId, rating, new Date());
      return updateDailyStreak(rated, getTodayDateString());
    });
  }, []);

  const recordDailyResult = useCallback((record: DailyRecord) => {
    setState((prev) => {
      const next = {
        ...prev,
        dailyRecords: {
          ...prev.dailyRecords,
          [record.date]: record,
        },
      };
      return updateDailyStreak(next, record.date);
    });
  }, []);

  const replaceState = useCallback((next: UserState) => {
    setState(next);
  }, []);

  const dueReviewIds = useMemo(
    () => getDueReviewIds(state).filter((id) => VALID_VOCAB_IDS.has(id)),
    [state]
  );
  const masteredSet = useMemo(() => new Set(state.masteredWordIds), [state.masteredWordIds]);
  const studyTrack: StudyTrack = state.studyTrack ?? 'all';
  const soundEnabled = state.soundEnabled ?? true;
  const mistakes = useMemo(() => state.mistakes ?? {}, [state.mistakes]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      hydrated,
      locale: state.locale,
      studyTrack,
      soundEnabled,
      mistakes,
      dueReviewIds,
      masteredSet,
      setLocale,
      setStudyTrack,
      toggleSound,
      toggleTheme,
      markMastered,
      addToReview,
      recordMistake,
      clearMistake,
      rateReview,
      recordDailyResult,
      replaceState,
    }),
    [
      state,
      hydrated,
      studyTrack,
      soundEnabled,
      mistakes,
      dueReviewIds,
      masteredSet,
      setLocale,
      setStudyTrack,
      toggleSound,
      toggleTheme,
      markMastered,
      addToReview,
      recordMistake,
      clearMistake,
      rateReview,
      recordDailyResult,
      replaceState,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
