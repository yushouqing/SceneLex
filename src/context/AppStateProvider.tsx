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
import { getVocabById } from '@/data/scenes';
import type { DailyRecord, Locale, UserState } from '@/types/scenelex';

interface AppStateContextValue {
  state: UserState;
  hydrated: boolean;
  locale: Locale;
  dueReviewIds: string[];
  masteredSet: Set<string>;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
  markMastered: (vocabId: string, sceneSlug?: string) => void;
  addToReview: (vocabId: string) => void;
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
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveUserState(state);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      document.documentElement.lang = state.locale;
    }
  }, [state, hydrated]);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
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
    () => getDueReviewIds(state).filter((id) => Boolean(getVocabById(id))),
    [state]
  );
  const masteredSet = useMemo(() => new Set(state.masteredWordIds), [state.masteredWordIds]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      hydrated,
      locale: state.locale,
      dueReviewIds,
      masteredSet,
      setLocale,
      toggleTheme,
      markMastered,
      addToReview,
      rateReview,
      recordDailyResult,
      replaceState,
    }),
    [
      state,
      hydrated,
      dueReviewIds,
      masteredSet,
      setLocale,
      toggleTheme,
      markMastered,
      addToReview,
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
