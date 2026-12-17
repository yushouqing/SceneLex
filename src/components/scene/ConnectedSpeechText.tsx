'use client';

import { useMemo, useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { analyzeConnectedSpeech, countConnectedFeatures } from '@/lib/connected-speech';
import { speakText } from '@/lib/speech';
import type { Locale } from '@/types/scenelex';

interface ConnectedSpeechTextProps {
  sentence: string;
  locale: Locale;
  defaultOpen?: boolean;
  compact?: boolean;
}

/**
 * Toggleable Native Connected Speech X-Ray overlay for any English sentence:
 * reveals linking arcs (‿), weak forms (/tə/, /fər/), and unreleased stops,
 * plus 1-click Slow (0.75x) vs Street Speed (1.15x) A/B listening.
 */
export function ConnectedSpeechText({
  sentence,
  locale,
  defaultOpen = false,
  compact = false,
}: ConnectedSpeechTextProps) {
  const isTW = locale === 'zh-TW';
  const [xrayOn, setXrayOn] = useState(defaultOpen);

  const tokens = useMemo(() => analyzeConnectedSpeech(sentence), [sentence]);
  const counts = useMemo(() => countConnectedFeatures(tokens), [tokens]);
  const hasFeatures = counts.links + counts.weakForms + counts.elisions > 0;

  return (
    <div data-testid="connected-speech-xray" className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={compact ? 'text-sm leading-relaxed text-[var(--text-primary)]' : 'text-[15px] leading-relaxed text-[var(--text-primary)]'}>
          {!xrayOn ? (
            sentence
          ) : (
            <span className="inline-flex flex-wrap items-baseline gap-y-1">
              {tokens.map((tok, idx) => {
                const body = tok.elidedFinalChar ? tok.raw.slice(0, -1) : tok.raw;
                return (
                  <span key={idx} className="inline-flex items-baseline">
                    <span
                      className={
                        tok.weakFormIpa
                          ? 'rounded bg-slate-200/70 px-1 text-[var(--text-muted)] dark:bg-slate-800'
                          : 'font-medium text-[var(--text-primary)]'
                      }
                      title={tok.weakFormIpa ? `弱读 ${tok.weakFormIpa}` : undefined}
                    >
                      {body}
                      {tok.elidedFinalChar && (
                        <span
                          className="text-rose-500/80 line-through decoration-2"
                          title={isTW ? '失爆 / 吞音' : '失爆 / 吞音'}
                        >
                          {tok.elidedFinalChar}
                        </span>
                      )}
                      {tok.weakFormIpa && (
                        <sup className="ml-0.5 font-mono-code text-[9px] font-bold text-indigo-600 dark:text-indigo-300">
                          {tok.weakFormIpa}
                        </sup>
                      )}
                    </span>
                    {tok.linksToNext ? (
                      <span
                        className="mx-0.5 font-bold text-amber-600 dark:text-amber-400"
                        title={isTW ? '輔元連讀' : '辅元连读'}
                      >
                        ‿
                      </span>
                    ) : (
                      <span>&nbsp;</span>
                    )}
                  </span>
                );
              })}
            </span>
          )}
        </p>
      </div>

      {hasFeatures && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setXrayOn((v) => !v)}
            data-testid="toggle-xray-btn"
            className={[
              'inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer',
              xrayOn
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]',
            ].join(' ')}
          >
            <Sparkles className="h-3 w-3" />
            {xrayOn
              ? isTW ? '關閉連讀 X 光' : '关闭连读 X 光'
              : isTW ? '透視母語連讀 X 光' : '透视母语连读 X 光'}
          </button>

          {xrayOn && (
            <>
              <button
                type="button"
                onClick={() => speakText(sentence, { accent: 'en-US', rate: 0.75 })}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-primary)] ring-1 ring-[var(--border-subtle)] cursor-pointer"
              >
                <Volume2 className="h-3 w-3" />
                0.75× {isTW ? '清晰慢速' : '清晰慢速'}
              </button>
              <button
                type="button"
                onClick={() => speakText(sentence, { accent: 'en-US', rate: 1.15 })}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-200 cursor-pointer"
              >
                <Volume2 className="h-3 w-3" />
                1.15× {isTW ? '街頭常速' : '街头常速'}
              </button>
              <span className="text-[10px] text-[var(--text-muted)]">
                {counts.links > 0 && <span className="mr-2 text-amber-700 dark:text-amber-300">‿ 连读×{counts.links}</span>}
                {counts.weakForms > 0 && <span className="mr-2 text-indigo-600 dark:text-indigo-300">/ə/ 弱读×{counts.weakForms}</span>}
                {counts.elisions > 0 && <span className="text-rose-600 dark:text-rose-300">∅ 失爆×{counts.elisions}</span>}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
