import { VALID_VOCAB_IDS } from '@/data/valid-vocab-ids';
import type { UserState } from '@/types/scenelex';

const PREFIX = 'SLX1.';

interface CompactSyncPayload {
  v: 1;
  m: string[];
  s: number;
  l: string | null;
  loc: 'zh-CN' | 'zh-TW';
  tr?: 'all' | 'k12' | 'exam' | 'abroad';
  d: Record<string, { sc: string; s: number; t: number }>;
}

function toBase64Url(input: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(input, 'utf-8')
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '');
  }
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(padded, 'base64').toString('utf-8');
  }
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes user study progress into a compact, zero-backend, login-free sync code (`SLX1...`)
 * safe to embed inside a URL query param or share between phone & computer.
 */
export function encodeSyncCode(state: UserState): string {
  const compactDaily: CompactSyncPayload['d'] = {};
  for (const [date, rec] of Object.entries(state.dailyRecords)) {
    compactDaily[date] = { sc: rec.sceneSlug, s: rec.score, t: rec.total };
  }
  const payload: CompactSyncPayload = {
    v: 1,
    m: state.masteredWordIds.filter((id) => VALID_VOCAB_IDS.has(id)),
    s: state.streakDays,
    l: state.lastActiveDate,
    loc: state.locale,
    tr: state.studyTrack,
    d: compactDaily,
  };
  return `${PREFIX}${toBase64Url(JSON.stringify(payload))}`;
}

/**
 * Safely decodes & merges a sync code into the current UserState (union of mastered words,
 * max streak, merged daily records). Returns null on invalid/corrupted input.
 */
export function decodeAndMergeSyncCode(
  rawCode: string,
  current: UserState
): { merged: UserState; addedWords: number } | null {
  try {
    const trimmed = rawCode.trim();
    const token = trimmed.includes('sync=')
      ? new URL(trimmed).searchParams.get('sync') ?? ''
      : trimmed;
    if (!token.startsWith(PREFIX)) return null;
    const json = fromBase64Url(token.slice(PREFIX.length));
    const parsed = JSON.parse(json) as Partial<CompactSyncPayload>;
    if (parsed.v !== 1 || !Array.isArray(parsed.m)) return null;

    const existingSet = new Set(current.masteredWordIds);
    let addedWords = 0;
    for (const id of parsed.m) {
      if (typeof id === 'string' && VALID_VOCAB_IDS.has(id) && !existingSet.has(id)) {
        existingSet.add(id);
        addedWords++;
      }
    }

    const mergedDaily = { ...current.dailyRecords };
    if (parsed.d && typeof parsed.d === 'object') {
      for (const [date, entry] of Object.entries(parsed.d)) {
        if (!mergedDaily[date] && entry && typeof entry.sc === 'string') {
          const total = Math.max(1, Number(entry.t) || 10);
          const score = Math.min(total, Math.max(0, Number(entry.s) || 0));
          mergedDaily[date] = {
            date,
            sceneSlug: entry.sc,
            score,
            total,
            results: Array.from({ length: total }, (_, idx) => idx < score),
          };
        }
      }
    }

    const merged: UserState = {
      ...current,
      masteredWordIds: [...existingSet],
      streakDays: Math.max(current.streakDays, Number(parsed.s) || 0),
      lastActiveDate:
        parsed.l && (!current.lastActiveDate || parsed.l > current.lastActiveDate)
          ? parsed.l
          : current.lastActiveDate,
      locale: parsed.loc === 'zh-TW' || parsed.loc === 'zh-CN' ? parsed.loc : current.locale,
      studyTrack: parsed.tr ?? current.studyTrack,
      dailyRecords: mergedDaily,
    };

    return { merged, addedWords };
  } catch {
    return null;
  }
}
