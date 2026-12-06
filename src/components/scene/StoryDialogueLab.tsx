'use client';

import { useState } from 'react';
import { BookOpen, MessageSquare, Volume2, Copy, Check, CheckCircle2, AlertCircle } from 'lucide-react';
import { speakText } from '@/lib/speech';
import type { Locale, SceneData } from '@/types/scenelex';

interface StoryDialogueLabProps {
  scene: SceneData;
  locale: Locale;
}

export function StoryDialogueLab({ scene, locale }: StoryDialogueLabProps) {
  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleCopyPrompt = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('failed');
      return;
    }
    try {
      await navigator.clipboard.writeText(scene.roleplayPrompt);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div data-testid="story-dialogue-lab" className="space-y-6">
      {/* Interactive Story Section */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--color-primary)]">
            <BookOpen className="h-4 w-4" />
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {scene.story.title.en}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(scene.story.paragraphs.map((p) => p.en).join(' '), { rate: 0.92 })}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3 text-xs font-semibold text-[var(--on-primary)] cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {locale === 'zh-TW' ? '全文朗讀' : '全文朗读'}
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[var(--border-subtle)] px-3 text-xs font-medium text-[var(--text-muted)] cursor-pointer"
            >
              {showTranslation
                ? locale === 'zh-TW'
                  ? '隱藏譯文'
                  : '隐藏译文'
                : locale === 'zh-TW'
                  ? '顯示譯文'
                  : '显示译文'}
            </button>
          </div>
        </div>

        {/* Pre-reading */}
        <div className="mt-4 rounded-xl bg-[var(--bg-muted)] p-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {locale === 'zh-TW' ? '讀前思考 Pre-reading' : '读前思考 Pre-reading'}
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--text-primary)]">
            {scene.story.preQuestions.map((q, idx) => (
              <li key={idx}>
                {q.en} — <span className="text-[var(--text-muted)]">{locale === 'zh-TW' ? q.zhTW : q.zhCN}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Paragraphs */}
        <div className="mt-4 space-y-4">
          {scene.story.paragraphs.map((p, idx) => (
            <div key={idx} className="space-y-1.5">
              <p className="font-display text-[17px] leading-relaxed text-[var(--text-primary)]">{p.en}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.highlightWords.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => speakText(w)}
                    className="rounded-md bg-[var(--color-primary-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--color-primary)] transition hover:opacity-80 cursor-pointer"
                  >
                    🔊 {w}
                  </button>
                ))}
              </div>
              {showTranslation && (
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {locale === 'zh-TW' ? p.zhTW : p.zhCN}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Post-reading */}
        <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {locale === 'zh-TW' ? '思辨與口語輸出 What do you think?' : '思辨与口语输出 What do you think?'}
          </p>
          <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-primary)]">
            {scene.story.postQuestions.map((q, idx) => (
              <li key={idx}>
                {idx + 1}. {q.en} ({locale === 'zh-TW' ? q.zhTW : q.zhCN})
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Branching Dialogues */}
      {scene.dialogues.map((dlg) => (
        <section
          key={dlg.id}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <MessageSquare className="h-4 w-4" />
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {locale === 'zh-TW' ? dlg.title.zhTW : dlg.title.zhCN}
            </h3>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {locale === 'zh-TW' ? dlg.setting.zhTW : dlg.setting.zhCN}
          </p>

          <div className="mt-4 space-y-3">
            {dlg.turns.map((turn, idx) => {
              const turnKey = `${dlg.id}-${idx}`;
              if (turn.role === 'npc') {
                return (
                  <div key={turnKey} className="rounded-xl bg-[var(--bg-muted)] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--color-primary)]">{turn.speaker}</span>
                      <button
                        type="button"
                        onClick={() => speakText(turn.text)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        {locale === 'zh-TW' ? '聽原聲' : '听原声'}
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">{turn.text}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {locale === 'zh-TW' ? turn.zhTW : turn.zhCN}
                    </p>
                  </div>
                );
              }

              const chosenIdx = selectedChoices[turnKey];
              const chosen = chosenIdx !== undefined ? turn.choices?.[chosenIdx] : undefined;

              return (
                <div key={turnKey} className="rounded-xl border border-[var(--border-subtle)] p-3.5">
                  <p className="text-xs font-bold text-[var(--color-accent)]">
                    {turn.speaker} · {locale === 'zh-TW' ? turn.zhTW : turn.zhCN}
                  </p>
                  <div className="mt-2 space-y-2">
                    {turn.choices?.map((choice, cIdx) => (
                      <button
                        key={cIdx}
                        type="button"
                        onClick={() => {
                          setSelectedChoices((prev) => ({ ...prev, [turnKey]: cIdx }));
                          speakText(choice.text);
                        }}
                        className={[
                          'w-full rounded-xl border p-3 text-left text-sm transition cursor-pointer',
                          chosenIdx === cIdx
                            ? choice.isBest
                              ? 'border-green-600 bg-green-50/70 dark:bg-green-950/40'
                              : 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]',
                        ].join(' ')}
                      >
                        <p className="font-medium text-[var(--text-primary)]">{choice.text}</p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {locale === 'zh-TW' ? choice.zhTW : choice.zhCN}
                        </p>
                      </button>
                    ))}
                  </div>
                  {chosen && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-[var(--bg-muted)] p-2.5 text-xs">
                      {chosen.isBest ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      )}
                      <span className="text-[var(--text-primary)]">
                        {locale === 'zh-TW' ? chosen.feedback.zhTW : chosen.feedback.zhCN}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* Zero-Cost BYOK AI Roleplay Prompt Box */}
      <section className="rounded-2xl border border-dashed border-[var(--color-primary)] bg-[var(--color-primary-soft)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-[var(--text-primary)]">
              {locale === 'zh-TW' ? '免費進階：一鍵複製 AI 口語陪練指令' : '免费进阶：一键复制 AI 情景口语陪练 Prompt'}
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              {locale === 'zh-TW'
                ? '貼到 Gemini / ChatGPT 語音模式即可 0 成本開啟本場景自由對話。'
                : '粘贴到你常用的 Gemini / ChatGPT 语音对话中，即可 0 成本开展自由口语实战。'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            {copyState === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copyState === 'copied'
              ? locale === 'zh-TW'
                ? '已複製指令'
                : '已复制指令'
              : copyState === 'failed'
                ? locale === 'zh-TW'
                  ? '瀏覽器不支援自動複製'
                  : '浏览器不支持自动复制'
                : locale === 'zh-TW'
                  ? '複製陪練 Prompt'
                  : '复制陪练 Prompt'}
          </button>
        </div>
      </section>
    </div>
  );
}
