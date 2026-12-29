'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Volume2, ArrowRight, X, Loader2 } from 'lucide-react';
import { UNITS } from '@/data/units';
import { speakText } from '@/lib/speech';
import { useAppState } from '@/context/AppStateProvider';
import type { TopicMeta, UnitMeta, VocabKind, VocabTag } from '@/types/scenelex';

interface CompactVocabEntry {
  id: string;
  slug: string;
  word: string;
  ipa: string;
  zhCN: string;
  zhTW: string;
  kind: VocabKind;
  tags: VocabTag[];
  collocation: string;
  sceneSlug: string;
  sceneTitleEn: string;
  unitId: string;
}

import { withBasePath } from '@/lib/base-path';

let cachedVocabIndex: CompactVocabEntry[] | null = null;
let inflightFetch: Promise<CompactVocabEntry[]> | null = null;

async function loadSearchIndex(): Promise<CompactVocabEntry[]> {
  if (cachedVocabIndex) return cachedVocabIndex;
  if (!inflightFetch) {
    inflightFetch = fetch(withBasePath('/search-index.json'))
      .then((res) => (res.ok ? (res.json() as Promise<CompactVocabEntry[]>) : []))
      .then((data) => {
        cachedVocabIndex = Array.isArray(data) ? data : [];
        return cachedVocabIndex;
      })
      .catch(() => []);
  }
  return inflightFetch;
}

export function GlobalSearchBar() {
  const { locale } = useAppState();
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<VocabTag | undefined>(undefined);
  const [vocabIndex, setVocabIndex] = useState<CompactVocabEntry[] | null>(() => cachedVocabIndex);
  const [loadingIndex, setLoadingIndex] = useState(false);

  const ensureIndexLoaded = useCallback(() => {
    if (cachedVocabIndex) {
      if (!vocabIndex) setVocabIndex(cachedVocabIndex);
      return;
    }
    if (typeof fetch === 'undefined') return;
    setLoadingIndex(true);
    loadSearchIndex().then((data) => {
      setVocabIndex(data);
      setLoadingIndex(false);
    });
  }, [vocabIndex]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && !tagFilter) return null;

    const matchesText = (...fields: Array<string | undefined>): boolean => {
      if (!q) return true;
      return fields.some((f) => (f ? f.toLowerCase().includes(q) : false));
    };

    const topics: Array<TopicMeta & { unit: UnitMeta }> = [];
    if (!(tagFilter && !q)) {
      for (const unit of UNITS) {
        for (const topic of unit.topics) {
          if (matchesText(topic.code, topic.en, topic.zhCN, topic.zhTW, unit.en, unit.zhCN, unit.zhTW)) {
            topics.push({ ...topic, unit });
          }
        }
      }
    }

    const vocab = (vocabIndex ?? []).filter((item) => {
      if (tagFilter && !item.tags.includes(tagFilter)) return false;
      return matchesText(item.word, item.zhCN, item.zhTW, item.collocation, item.sceneTitleEn);
    });

    return { vocab, topics };
  }, [query, tagFilter, vocabIndex]);

  return (
    <div className="w-full">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            aria-label={locale === 'zh-TW' ? '雙語搜尋單字與主題' : '双语搜索单词与主题'}
            value={query}
            onFocus={ensureIndexLoaded}
            onChange={(e) => {
              ensureIndexLoaded();
              setQuery(e.target.value);
            }}
            placeholder={
              locale === 'zh-TW'
                ? '雙語即時搜尋：輸入英文或中文（如 blender、水波蛋、deductible、醫療保險）...'
                : '双语实时搜索：输入英文或中文（如 blender、水波蛋、deductible、医疗保险）...'
            }
            className="min-h-[48px] w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-10 text-sm text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {(['core3000', 'awl'] as VocabTag[]).map((tag) => {
            const active = tagFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  ensureIndexLoaded();
                  setTagFilter(active ? undefined : tag);
                }}
                className={[
                  'min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition cursor-pointer',
                  active
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--color-primary)]',
                ].join(' ')}
              >
                {tag === 'core3000'
                  ? '🔑 Core 3000'
                  : locale === 'zh-TW'
                    ? '🎓 AWL 學術詞'
                    : '🎓 AWL 学术词'}
              </button>
            );
          })}
        </div>
      </div>

      {results && (
        <div className="mt-3 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              {loadingIndex && <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--color-primary)]" />}
              {locale === 'zh-TW'
                ? `找到 ${results.vocab.length} 個互動詞條 · ${results.topics.length} 個主題`
                : `找到 ${results.vocab.length} 个互动词条 · ${results.topics.length} 个主题`}
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTagFilter(undefined);
              }}
              className="font-medium text-[var(--color-primary)] hover:underline cursor-pointer"
            >
              {locale === 'zh-TW' ? '清除篩選' : '清除筛选'}
            </button>
          </div>

          {results.vocab.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {locale === 'zh-TW' ? '互動詞條' : '互动词条'}
                {results.vocab.length > 12
                  ? locale === 'zh-TW'
                    ? `（顯示前 12 / 共 ${results.vocab.length} 筆）`
                    : `（显示前 12 / 共 ${results.vocab.length} 条）`
                  : ''}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {results.vocab.slice(0, 12).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/words/${item.slug}`}
                        className="block truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)]"
                      >
                        {item.word}
                      </Link>
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {locale === 'zh-TW' ? item.zhTW : item.zhCN} ·{' '}
                        <Link href={`/scenes/${item.sceneSlug}`} className="text-[var(--color-primary)] hover:underline">
                          {item.sceneTitleEn}
                        </Link>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(item.word)}
                      aria-label={`Speak ${item.word}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-card)] text-[var(--color-primary)] shadow-sm cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results.topics.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {locale === 'zh-TW' ? '匹配主題' : '匹配主题'}
              </p>
              <div className="flex flex-wrap gap-2">
                {results.topics.slice(0, 12).map((t) =>
                  t.liveSceneSlug ? (
                    <Link
                      key={t.code}
                      href={`/scenes/${t.liveSceneSlug}`}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-xl bg-[var(--color-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--on-primary)]"
                    >
                      {t.code} {t.en} ({locale === 'zh-TW' ? t.zhTW : t.zhCN}) <ArrowRight className="h-3 w-3" />
                    </Link>
                  ) : (
                    <span
                      key={t.code}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1.5 text-xs text-[var(--text-muted)]"
                    >
                      {t.code} {t.en} ({locale === 'zh-TW' ? t.zhTW : t.zhCN})
                    </span>
                  )
                )}
              </div>
            </div>
          )}

          {!loadingIndex && results.vocab.length === 0 && results.topics.length === 0 && (
            <p className="text-xs text-[var(--text-muted)]">
              {locale === 'zh-TW'
                ? '沒有找到匹配項，試試搜尋 kitchen、egg 或 co-pay。'
                : '没有找到匹配项，试试搜索 kitchen、egg 或 co-pay。'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
