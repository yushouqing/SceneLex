'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, Compass, Volume2 } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { withBasePath } from '@/lib/base-path';
import { useAppState } from '@/context/AppStateProvider';

interface SearchEntry {
  t: 's' | 'w'; // scene or word
  slug: string;
  en: string;
  cn: string;
  tw: string;
  sub?: string;
}

const QUICK_ROUTES = [
  { href: '/', labelCN: '全景地图（12 大领域）', labelTW: '全景地圖（12 大領域）', tag: 'HOME' },
  { href: '/tracks', labelCN: '目标学习路线包（旅游/职场/考试/雅思）', labelTW: '目標學習路線包（旅遊/職場/考試/雅思）', tag: 'TRACKS' },
  { href: '/galaxy', labelCN: '词境语义星图（2,066 词关联宇宙）', labelTW: '詞境語義星圖（2,066 詞關聯宇宙）', tag: 'GALAXY' },
  { href: '/studio', labelCN: '3D 粘土自定义微课工坊（零后端分享）', labelTW: '3D 粘土自訂微課工坊（零後端分享）', tag: 'STUDIO' },
  { href: '/placement', labelCN: '60s CEFR 英语水平定级', labelTW: '60s CEFR 英語水平定級', tag: 'TEST' },
  { href: '/pronunciation', labelCN: '华人最小对立音发音辨析', labelTW: '華人最小對立音發音辨析', tag: 'AUDIO' },
  { href: '/review', labelCN: 'FSRS 复习中心 / 磨耳朵播客 / 扫码同步', labelTW: 'FSRS 複習中心 / 磨耳朵播客 / 掃碼同步', tag: 'FSRS' },
  { href: '/daily', labelCN: '每日一图 60 秒挑战', labelTW: '每日一圖 60 秒挑戰', tag: 'DAILY' },
  { href: '/verbs', labelCN: '动词时态变形实验室', labelTW: '動詞時態變形實驗室', tag: 'VERBS' },
];

let cachedIndex: SearchEntry[] | null = null;

export function CommandPalette() {
  const router = useRouter();
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<SearchEntry[]>(cachedIndex ?? []);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Lazy-fetch lightweight search index only when opened
  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 20);
    if (cachedIndex) {
      setEntries(cachedIndex);
      return;
    }
    fetch(withBasePath('/search-index.json'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const list: SearchEntry[] = [];
        if (Array.isArray(data.scenes)) {
          for (const s of data.scenes) {
            list.push({
              t: 's',
              slug: s.slug,
              en: s.titleEn ?? s.en ?? '',
              cn: s.titleZhCN ?? s.cn ?? '',
              tw: s.titleZhTW ?? s.tw ?? '',
              sub: s.topicCode ?? s.code ?? '',
            });
          }
        }
        if (Array.isArray(data.words)) {
          for (const w of data.words) {
            list.push({
              t: 'w',
              slug: w.slug,
              en: w.word ?? w.en ?? '',
              cn: w.zhCN ?? w.cn ?? '',
              tw: w.zhTW ?? w.tw ?? '',
              sub: w.ipa ?? w.sceneTitleEn ?? '',
            });
          }
        }
        cachedIndex = list;
        setEntries(list);
      })
      .catch(() => {});
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matched: SearchEntry[] = [];
    for (const item of entries) {
      if (
        item.en.toLowerCase().includes(q) ||
        item.cn.toLowerCase().includes(q) ||
        item.tw.toLowerCase().includes(q)
      ) {
        matched.push(item);
        if (matched.length >= 12) break;
      }
    }
    return matched;
  }, [query, entries]);

  const navigableList = useMemo(() => {
    if (query.trim()) {
      return results.map((r) => ({
        href: r.t === 's' ? `/scenes/${r.slug}` : `/words/${r.slug}`,
        title: r.en,
        sub: `${isTW ? r.tw : r.cn}${r.sub ? ` · ${r.sub}` : ''}`,
        tag: r.t === 's' ? 'SCENE' : 'WORD',
        speakable: r.t === 'w' ? r.en : undefined,
      }));
    }
    return QUICK_ROUTES.map((q) => ({
      href: q.href,
      title: isTW ? q.labelTW : q.labelCN,
      sub: q.href,
      tag: q.tag,
      speakable: undefined,
    }));
  }, [query, results, isTW]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isTW ? '全站快捷指令與雙語搜尋' : '全站快捷指令与双语搜索'}
      data-testid="command-palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(navigableList.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && navigableList[activeIdx]) {
                e.preventDefault();
                setOpen(false);
                router.push(navigableList[activeIdx].href);
              }
            }}
            placeholder={
              isTW
                ? '輸入英文單字、中文釋義或場景名…（↑↓ 選擇 · Enter 直達）'
                : '输入英文单词、中文释义或场景名…（↑↓ 选择 · Enter 直达）'
            }
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--text-muted)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {navigableList.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">
              {isTW ? '未找到匹配結果，換個關鍵詞試試。' : '未找到匹配结果，换个关键词试试。'}
            </p>
          ) : (
            navigableList.map((item, i) => (
              <div
                key={`${item.href}-${i}`}
                onMouseEnter={() => setActiveIdx(i)}
                className={[
                  'flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 transition',
                  i === activeIdx ? 'bg-[var(--color-primary-soft)]' : 'hover:bg-[var(--bg-muted)]',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(item.href);
                  }}
                  className="flex flex-1 items-center gap-2.5 text-left cursor-pointer min-w-0"
                >
                  <Compass className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[var(--text-primary)]">{item.title}</div>
                    <div className="truncate text-xs text-[var(--text-muted)]">{item.sub}</div>
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  {item.speakable && (
                    <button
                      type="button"
                      onClick={() => speakText(item.speakable!)}
                      aria-label={`Speak ${item.speakable}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-card)] text-[var(--color-primary)] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <span className="rounded-md bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                    {item.tag}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
