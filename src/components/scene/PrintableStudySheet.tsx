'use client';

import { useState } from 'react';
import { Printer, X, FileText, Scissors, Image as ImageIcon, Grid, Link2 } from 'lucide-react';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';
import type { TopicVisualMetadata } from '@/data/topics/builder';
import type { Locale, SceneData } from '@/types/scenelex';

type SheetTemplate = 'poster' | 'quiz' | 'matching' | 'bingo' | 'cards';

interface PrintableStudySheetProps {
  scene: SceneData;
  topicVisual?: TopicVisualMetadata | null;
  locale: Locale;
  onClose: () => void;
}

/**
 * Zero-Backend Print-Ready A4 Study Sheet Studio (`@media print`).
 * Generates 3 crisp teacher/parent/student study formats directly in browser:
 * 1. Illustrated Bilingual Knowledge Poster
 * 2. Blank Numbered Dictation/Recall Worksheet (with inverted answer key at bottom)
 * 3. Cut-Out A4 Pocket Flashcards
 */
export function PrintableStudySheet({ scene, topicVisual, locale, onClose }: PrintableStudySheetProps) {
  const isTW = locale === 'zh-TW';
  const [template, setTemplate] = useState<SheetTemplate>('quiz');

  const triggerPrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div
      id="scenelex-print-root"
      role="dialog"
      aria-modal="true"
      aria-label={isTW ? 'A4 教輔列印工坊' : 'A4 教辅打印工坊'}
      className="fixed inset-0 z-50 flex flex-col bg-slate-900/75 p-4 backdrop-blur-sm sm:p-6"
    >
      {/* Top Modal Controls (Hidden when printing) */}
      <div className="no-print mx-auto mb-3 flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-lg">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['quiz', isTW ? '空白默寫卷' : '空白默写卷', FileText],
              ['matching', isTW ? '圖詞連線卷' : '图词连线卷', Link2],
              ['bingo', isTW ? '課堂 Bingo 紙' : '课堂 Bingo 纸', Grid],
              ['poster', isTW ? '彩色圖解海報' : '彩色图解海报', ImageIcon],
              ['cards', isTW ? 'A4 裁剪閃卡' : 'A4 裁剪闪卡', Scissors],
            ] as Array<[SheetTemplate, string, typeof FileText]>
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTemplate(id)}
              className={[
                'inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition cursor-pointer',
                template === id
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
              ].join(' ')}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerPrint}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-amber-600 px-4 text-xs font-bold text-white shadow-sm hover:bg-amber-700 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            {isTW ? '列印 / 儲存為 PDF' : '打印 / 保存为 PDF'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close print preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet Canvas */}
      <div className="print-only-sheet mx-auto w-full max-w-4xl flex-1 overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        {/* Sheet Header */}
        <header className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div>
            <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-teal-700">
              SceneLex 詞境 · Visual Study Sheet · {scene.topicCode}
            </div>
            <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-900">
              {scene.title.en} · {isTW ? scene.title.zhTW : scene.title.zhCN}
            </h2>
          </div>
          {template === 'quiz' && (
            <div className="text-right font-mono-code text-xs text-slate-600">
              <div>Name: ____________</div>
              <div className="mt-1">Score: ____ / {scene.hotspots.length}</div>
            </div>
          )}
        </header>

        {/* Illustrated Scene with Numbered Pins (for Poster, Quiz & Matching) */}
        {(template === 'poster' || template === 'quiz' || template === 'matching') && (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-300">
            <svg viewBox="0 0 1200 760" className="block w-full" aria-label={scene.title.en}>
              <SceneArtwork sceneId={scene.id} topicVisual={topicVisual} />
              {scene.hotspots.map((h) => (
                <g key={h.id}>
                  {h.kind === 'action' ? (
                    <rect
                      x={h.badgeX - 15}
                      y={h.badgeY - 15}
                      width="30"
                      height="30"
                      rx="7"
                      fill="#B45309"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                  ) : (
                    <circle
                      cx={h.badgeX}
                      cy={h.badgeY}
                      r="16"
                      fill="#0F766E"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                  )}
                  <text
                    x={h.badgeX}
                    y={h.badgeY + 5}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="800"
                    fill="#FFFFFF"
                  >
                    {h.badge}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}

        {/* TEMPLATE 1: Blank Numbered Dictation / Recall Quiz */}
        {template === 'quiz' && (
          <>
            <p className="mt-4 text-xs font-semibold text-slate-600">
              {isTW
                ? '請看上圖對應編號 ①–⑧ 與 A–D，在橫線上默寫英文單字或動詞短語：'
                : '请看上图对应编号 ①–⑧ 与 A–D，在横线上默写英文单词或动词短语：'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
              {scene.hotspots.map((h) => (
                <div key={h.id} className="flex items-end gap-2 border-b border-dashed border-slate-400 pb-1.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-900 font-mono-code text-[10px] font-bold text-white">
                    {h.badge}
                  </span>
                  <span className="shrink-0 text-slate-600">
                    {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                  </span>
                  <span className="flex-1" />
                </div>
              ))}
            </div>

            {/* Upside-down Reference Answer Key at page footer */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Answer Key（折疊頁底參考答案）
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono-code text-[11px] text-slate-700">
                {scene.hotspots.map((h) => (
                  <span key={h.id}>
                    <strong>{h.badge}.</strong> {h.vocab.word}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* TEMPLATE 2: Illustrated Bilingual Knowledge Poster */}
        {template === 'poster' && (
          <>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              {scene.hotspots.map((h) => (
                <div key={h.id} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {h.badge}. {h.vocab.word}
                    </span>
                    <span className="font-mono-code text-[10px] text-slate-500">{h.vocab.ipa}</span>
                  </div>
                  <div className="font-semibold text-teal-700">
                    {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">{h.vocab.example.en}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">
              <div className="font-bold text-amber-900">
                {isTW ? scene.grammarTip.title.zhTW : scene.grammarTip.title.zhCN}
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                {scene.grammarTip.rules.map((r, i) => (
                  <li key={i}>{isTW ? r.zhTW : r.zhCN}</li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* TEMPLATE 4: Picture-Word Matching Worksheet */}
        {template === 'matching' && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-600">
              {isTW
                ? '連線測驗：請將左側場景編號與右側打亂順序的英文單字用線連起來（或填入對應括號）：'
                : '连线测验：请将左侧场景编号与右侧打乱顺序的英文单词连线（或在括号内填入对应编号）：'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                {scene.hotspots.map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center justify-between rounded-lg border border-slate-300 px-3 py-2"
                  >
                    <span className="font-bold text-slate-900">
                      {h.badge}. {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                    </span>
                    <span className="h-3 w-3 rounded-full border-2 border-slate-700" />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {[...scene.hotspots]
                  .sort((a, b) => a.vocab.word.localeCompare(b.vocab.word))
                  .map((h) => (
                    <div
                      key={`m-${h.id}`}
                      className="flex items-center justify-between rounded-lg border border-slate-300 px-3 py-2"
                    >
                      <span className="h-3 w-3 rounded-full border-2 border-slate-700" />
                      <span className="font-bold text-slate-900">{h.vocab.word}</span>
                      <span className="font-mono-code text-slate-500">( ___ )</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TEMPLATE 5: 4x4 Classroom Listening Bingo Card */}
        {template === 'bingo' && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-600">
              {isTW
                ? '課堂聽音 Bingo 遊戲：老師隨機朗讀單字，學生圈出對應格子，先連成 4 格一線喊出 BINGO 獲勝！'
                : '课堂听音 Bingo 游戏：老师随机朗读单词，学生圈出对应格子，先连成 4 格一线喊出 BINGO 获胜！'}
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Array.from({ length: 16 }).map((_, idx) => {
                const h = scene.hotspots[idx];
                return (
                  <div
                    key={idx}
                    className="flex min-h-[104px] flex-col items-center justify-center rounded-xl border-2 border-slate-800 p-2 text-center"
                  >
                    {h ? (
                      <>
                        <span className="font-mono-code text-[10px] font-bold text-teal-700">
                          {h.badge}
                        </span>
                        <span className="mt-1 text-sm font-extrabold text-slate-900">
                          {h.vocab.word}
                        </span>
                        <span className="mt-0.5 text-[10px] text-slate-500">
                          {h.vocab.ipa}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-sm font-bold text-amber-700">
                        ★ FREE STAR
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TEMPLATE 3: Cut-Out A4 Pocket Flashcards */}
        {template === 'cards' && (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {scene.hotspots.map((h) => (
              <div
                key={h.id}
                className="flex flex-col justify-between rounded-xl border-2 border-dashed border-slate-400 p-3.5 text-xs"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-500">
                    <span>{scene.topicCode} · {h.badge}</span>
                    <span>{h.vocab.partOfSpeech}</span>
                  </div>
                  <div className="mt-1 text-base font-bold text-slate-900">{h.vocab.word}</div>
                  <div className="font-mono-code text-[11px] text-slate-500">{h.vocab.ipa}</div>
                </div>
                <div className="mt-3 border-t border-slate-200 pt-2">
                  <div className="font-bold text-teal-700">
                    {isTW ? h.vocab.zhTW : h.vocab.zhCN}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">{h.vocab.collocation}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
