'use client';

import { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { REGULAR_VERBS, REGULAR_VERB_PATTERNS, IRREGULAR_VERBS } from '@/data/verbs';
import { speakText } from '@/lib/speech';
import { useAppState } from '@/context/AppStateProvider';

export function VerbLabClient() {
  const { locale } = useAppState();
  const [tab, setTab] = useState<'regular' | 'irregular' | 'drill'>('regular');
  const [patternFilter, setPatternFilter] = useState<number | null>(null);

  // Drill state
  const drillPool = IRREGULAR_VERBS.slice(0, 12);
  const [drillIdx, setDrillIdx] = useState(0);
  const [pastInput, setPastInput] = useState('');
  const [partInput, setPartInput] = useState('');
  const [drillStatus, setDrillStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const currentDrill = drillPool[drillIdx % drillPool.length];
  const filteredRegular = patternFilter
    ? REGULAR_VERBS.filter((v) => v.pattern === patternFilter)
    : REGULAR_VERBS;

  const checkDrill = () => {
    const pOk = currentDrill.past.toLowerCase().split('/').some((p) => p.trim() === pastInput.trim().toLowerCase());
    const ppOk = currentDrill.participle.toLowerCase() === partInput.trim().toLowerCase();
    setDrillStatus(pOk && ppOk ? 'correct' : 'wrong');
    if (pOk && ppOk) {
      speakText(`${currentDrill.base}, ${currentDrill.past}, ${currentDrill.participle}`);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
          Interactive Verb Guide · 4 Spelling Patterns + US Irregular Triples
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
          {locale === 'zh-TW' ? '互動動詞變形實驗室' : '互动动词变形实验室'}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {locale === 'zh-TW'
            ? '把書末動詞指南變成可點讀、可篩選、可衝關的互動訓練場。'
            : '将书末动词指南升级为可点读、按 4 类拼写规律筛选、可打字闯关的互动实验室。'}
        </p>
      </div>

      {/* Mode Switch */}
      <div className="mt-6 inline-flex gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-sm">
        {[
          { id: 'regular' as const, label: locale === 'zh-TW' ? '規則動詞 4 類拼寫' : '规则动词 4 类拼写' },
          { id: 'irregular' as const, label: locale === 'zh-TW' ? '美式不規則三態表' : '美式不规则三态表' },
          { id: 'drill' as const, label: locale === 'zh-TW' ? '⚡ 不規則三態速刷' : '⚡ 不规则三态速刷' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={[
              'min-h-[44px] rounded-xl px-4 text-xs font-semibold transition cursor-pointer',
              tab === t.id
                ? 'bg-[var(--color-primary)] text-[var(--on-primary)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)]',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'regular' && (
        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REGULAR_VERB_PATTERNS.map((p) => {
              const active = patternFilter === p.pattern;
              return (
                <button
                  key={p.pattern}
                  type="button"
                  onClick={() => setPatternFilter(active ? null : p.pattern)}
                  className={[
                    'rounded-2xl border p-4 text-left transition cursor-pointer',
                    active
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]',
                  ].join(' ')}
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] font-mono-code text-xs font-bold text-[var(--on-primary)]">
                    {p.pattern}
                  </span>
                  <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                    {locale === 'zh-TW' ? p.zhTW : p.zhCN}
                  </p>
                  <p className="mt-1 font-mono-code text-xs text-[var(--color-primary)]">{p.example}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRegular.map((v) => (
              <div
                key={v.base}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--text-primary)]">{v.base}</span>
                    <span className="font-mono-code text-xs text-[var(--color-primary)]">→ {v.past}</span>
                    <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                      ({v.pattern})
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {locale === 'zh-TW' ? v.zhTW : v.zhCN} · {v.example}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(`${v.base}, ${v.past}`)}
                  aria-label={`Speak ${v.base}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'irregular' && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs uppercase text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3">Base 原形</th>
                <th className="px-4 py-3">{locale === 'zh-TW' ? 'Past 過去式' : 'Past 过去式'}</th>
                <th className="px-4 py-3">{locale === 'zh-TW' ? 'Past Participle 過去分詞' : 'Past Participle 过去分词'}</th>
                <th className="px-4 py-3">中文</th>
                <th className="px-4 py-3">{locale === 'zh-TW' ? '發聲' : '发声'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {IRREGULAR_VERBS.map((v) => (
                <tr key={v.base} className="hover:bg-[var(--bg-muted)]/60">
                  <td className="px-4 py-3 font-bold text-[var(--text-primary)]">{v.base}</td>
                  <td className="px-4 py-3 font-mono-code text-[var(--color-primary)]">{v.past}</td>
                  <td className="px-4 py-3 font-mono-code text-[var(--color-accent)]">{v.participle}</td>
                  <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
                    {locale === 'zh-TW' ? v.zhTW : v.zhCN}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => speakText(`${v.base}, ${v.past}, ${v.participle}`)}
                      aria-label={`Speak ${v.base} forms`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'drill' && (
        <div className="mt-6 max-w-xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1 font-bold text-[var(--color-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === 'zh-TW' ? '輸入過去式與過去分詞' : '输入过去式与过去分词'}
            </span>
            <span className="font-mono-code">
              #{(drillIdx % drillPool.length) + 1} / {drillPool.length}
            </span>
          </div>

          <div className="mt-4 text-center">
            <p className="text-3xl font-bold text-[var(--text-primary)]">{currentDrill.base}</p>
            <p className="mt-1 text-sm text-[var(--color-primary)]">
              {locale === 'zh-TW' ? currentDrill.zhTW : currentDrill.zhCN}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)]">
                {locale === 'zh-TW' ? 'Past 過去式' : 'Past 过去式'}
              </label>
              <input
                type="text"
                value={pastInput}
                onChange={(e) => setPastInput(e.target.value)}
                placeholder="e.g. broke"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono-code text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)]">
                {locale === 'zh-TW' ? 'Past Participle 過去分詞' : 'Past Participle 过去分词'}
              </label>
              <input
                type="text"
                value={partInput}
                onChange={(e) => setPartInput(e.target.value)}
                placeholder="e.g. broken"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono-code text-sm"
              />
            </div>
          </div>

          {drillStatus !== 'idle' && (
            <div
              className={[
                'mt-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold',
                drillStatus === 'correct'
                  ? 'bg-green-50 text-green-800 dark:bg-green-950/50 dark:text-green-300'
                  : 'bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-300',
              ].join(' ')}
            >
              {drillStatus === 'correct' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" />
              )}
              <span>
                {currentDrill.base} → {currentDrill.past} → {currentDrill.participle} ({currentDrill.example})
              </span>
            </div>
          )}

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={checkDrill}
              className="min-h-[44px] flex-1 rounded-xl bg-[var(--color-primary)] text-sm font-semibold text-[var(--on-primary)] cursor-pointer"
            >
              {locale === 'zh-TW' ? '檢查答案' : '检查答案'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDrillIdx((i) => i + 1);
                setPastInput('');
                setPartInput('');
                setDrillStatus('idle');
              }}
              className="min-h-[44px] rounded-xl border border-[var(--border-subtle)] px-5 text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              {locale === 'zh-TW' ? '下一個 →' : '下一个 →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
