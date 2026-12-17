'use client';

import Link from 'next/link';
import { Volume2, BookmarkPlus, CheckCircle2, KeyRound, GraduationCap, ExternalLink, Lightbulb } from 'lucide-react';
import { speakText } from '@/lib/speech';
import { getPhonicsBreakdown } from '@/lib/phonics';
import { ConnectedSpeechText } from './ConnectedSpeechText';
import type { Hotspot, Locale } from '@/types/scenelex';

interface VocabDetailCardProps {
  hotspot: Hotspot;
  locale: Locale;
  showChinese: boolean;
  isMastered: boolean;
  isInReview: boolean;
  onMarkMastered: () => void;
  onAddToReview: () => void;
}

export function VocabDetailCard({
  hotspot,
  locale,
  showChinese,
  isMastered,
  isInReview,
  onMarkMastered,
  onAddToReview,
}: VocabDetailCardProps) {
  const { vocab } = hotspot;
  const meaning = locale === 'zh-TW' ? vocab.zhTW : vocab.zhCN;
  const exampleZh = locale === 'zh-TW' ? vocab.example.zhTW : vocab.example.zhCN;
  const phonics = getPhonicsBreakdown(vocab.word, vocab.ipa);

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={[
              'inline-flex h-8 w-8 shrink-0 items-center justify-center text-sm font-bold',
              hotspot.kind === 'action'
                ? 'rounded-lg bg-[var(--color-accent)] text-[var(--on-accent)]'
                : 'rounded-full bg-[var(--color-primary)] text-[var(--on-primary)]',
            ].join(' ')}
          >
            {hotspot.badge}
          </span>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">{vocab.word}</h2>
            <p className="font-mono-code text-xs text-[var(--text-muted)]">
              {vocab.ipa} · {vocab.partOfSpeech}
            </p>
            {phonics.syllableCount > 1 && (
              <div
                aria-label="Syllable stress breakdown"
                className="mt-1 inline-flex flex-wrap items-center gap-0.5 rounded-md bg-[var(--bg-muted)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]"
              >
                {phonics.chunks.map((c, idx) => (
                  <span key={idx} className="inline-flex items-center">
                    {idx > 0 && <span className="mx-0.5 opacity-50">·</span>}
                    <span
                      className={
                        c.stressed
                          ? 'rounded bg-[var(--color-primary-soft)] px-1 font-extrabold text-[var(--color-primary)] uppercase'
                          : ''
                      }
                    >
                      {c.text}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <Link
          href={`/words/${vocab.slug}`}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          title={locale === 'zh-TW' ? '查看單字詳情頁' : '查看词条百科页'}
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {vocab.tags.includes('core3000') && (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
            <KeyRound className="h-3 w-3" />
            Core 3000
          </span>
        )}
        {vocab.tags.includes('awl') && (
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <GraduationCap className="h-3 w-3" />
            {locale === 'zh-TW' ? 'AWL 學術詞' : 'AWL 学术词'}
          </span>
        )}
        {vocab.tags
          .filter((t) => t !== 'core3000' && t !== 'awl')
          .map((level) => (
            <span
              key={level}
              className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]"
            >
              CEFR {level}
            </span>
          ))}
      </div>

      {/* Visual Mnemonic / Spelling Hook */}
      {phonics.tip && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{locale === 'zh-TW' ? phonics.tip.zhTW : phonics.tip.zhCN}</span>
        </div>
      )}

      {/* Meaning */}
      <div className="mt-4">
        {showChinese ? (
          <p className="text-lg font-semibold text-[var(--color-primary)]">{meaning}</p>
        ) : (
          <p className="text-sm italic text-[var(--text-muted)]">
            {locale === 'zh-TW' ? '（已隱藏中文，按 H 鍵顯示）' : '（已隐藏中文，按 H 键显示）'}
          </p>
        )}
      </div>

      {/* Audio Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => speakText(vocab.word, { accent: 'en-US', rate: 1 })}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-3.5 text-xs font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          美音 US
        </button>
        <button
          type="button"
          onClick={() => speakText(vocab.word, { accent: 'en-GB', rate: 1 })}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
        >
          <Volume2 className="h-4 w-4" />
          英音 UK
        </button>
        <button
          type="button"
          onClick={() => speakText(vocab.word, { accent: 'en-US', rate: 0.72 })}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
        >
          0.75x 慢速
        </button>
      </div>

      {/* Collocation & Example */}
      <div className="mt-4 space-y-2.5 rounded-xl bg-[var(--bg-muted)] p-3.5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {locale === 'zh-TW' ? '高頻搭配 Collocation' : '高频搭配 Collocation'}
          </span>
          <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">{vocab.collocation}</p>
        </div>
        <div className="border-t border-[var(--border-subtle)] pt-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {locale === 'zh-TW' ? '實境例句 Example' : '实景例句 Example'}
            </span>
            <button
              type="button"
              onClick={() => speakText(vocab.example.en, { accent: 'en-US', rate: 0.95 })}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:underline cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {locale === 'zh-TW' ? '朗讀例句' : '朗读例句'}
            </button>
          </div>
          <div className="mt-1">
            <ConnectedSpeechText sentence={vocab.example.en} locale={locale} compact />
          </div>
          {showChinese && <p className="mt-1 text-xs text-[var(--text-muted)]">{exampleZh}</p>}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onMarkMastered}
          className={[
            'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition cursor-pointer',
            isMastered
              ? 'bg-green-600 text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-green-600 hover:text-green-700',
          ].join(' ')}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isMastered
            ? locale === 'zh-TW'
              ? '已掌握'
              : '已掌握'
            : locale === 'zh-TW'
              ? '標記掌握'
              : '标记掌握'}
        </button>

        <button
          type="button"
          onClick={onAddToReview}
          className={[
            'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition cursor-pointer',
            isInReview
              ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
          ].join(' ')}
        >
          <BookmarkPlus className="h-4 w-4" />
          {isInReview
            ? locale === 'zh-TW'
              ? '已在複習庫'
              : '已在复习库'
            : locale === 'zh-TW'
              ? '加入 FSRS 複習'
              : '加入 FSRS 复习'}
        </button>
      </div>
    </div>
  );
}
