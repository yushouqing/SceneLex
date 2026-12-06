'use client';

import { useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { Volume2, Download, Upload, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { getAllVocab, getVocabById } from '@/data/scenes';
import { exportAnkiCsv, exportStateJson, importStateJson } from '@/lib/fsrs-store';
import { speakText } from '@/lib/speech';
import { useAppState } from '@/context/AppStateProvider';

export function ReviewDeckClient() {
  const { state, locale, dueReviewIds, rateReview, addToReview, replaceState } = useAppState();
  const [revealed, setRevealed] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const currentId = dueReviewIds[0];
  const currentVocab = currentId ? getVocabById(currentId) : undefined;
  const allVocab = getAllVocab();

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importStateJson(text);
    if (res.ok) {
      replaceState(res.state);
      setImportMsg(locale === 'zh-TW' ? '備份已成功匯入！' : '学习进度备份已成功导入！');
    } else {
      setImportMsg(`${locale === 'zh-TW' ? '匯入失敗' : '导入失败'}：${res.error}`);
    }
  };

  const handleQuickSeed = () => {
    allVocab.slice(0, 6).forEach((v) => addToReview(v.id));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            Local-First FSRS Spaced Repetition
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            {locale === 'zh-TW' ? 'FSRS 科學記憶複習中心' : 'FSRS 科学记忆复习中心'}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {locale === 'zh-TW'
              ? '免登入、零隱私外洩：採用新一代 FSRS 遺忘曲線演算法，所有資料保存在你的本機瀏覽器。'
              : '免登录、零隐私泄露：采用新一代 FSRS 遗忘曲线算法，所有进度均安全保存在本地浏览器。'}
          </p>
        </div>

        <div className="flex gap-3 text-center">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
            <div data-testid="due-count-value" className="font-mono-code text-xl font-bold text-[var(--color-accent)]">
              {dueReviewIds.length}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">{locale === 'zh-TW' ? '待複習' : '待复习'}</div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
            <div className="font-mono-code text-xl font-bold text-green-600">{state.masteredWordIds.length}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{locale === 'zh-TW' ? '已掌握' : '已掌握'}</div>
          </div>
        </div>
      </div>

      {/* Flashcard Stage */}
      <div className="mt-8">
        {currentVocab ? (
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-sm">
            <span className="rounded-full bg-[var(--bg-muted)] px-3 py-1 font-mono-code text-xs text-[var(--text-muted)]">
              {currentVocab.sceneTitleEn} · {currentVocab.partOfSpeech}
            </span>
            <h2 className="mt-4 text-4xl font-bold text-[var(--text-primary)]">{currentVocab.word}</h2>
            <p className="mt-1 font-mono-code text-sm text-[var(--text-muted)]">{currentVocab.ipa}</p>

            <button
              type="button"
              onClick={() => speakText(currentVocab.word)}
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--color-primary-soft)] px-4 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {locale === 'zh-TW' ? '播放標準美音' : '播放标准美音'}
            </button>

            {!revealed ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-[var(--color-primary)] px-8 text-sm font-semibold text-[var(--on-primary)] transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
                >
                  {locale === 'zh-TW' ? '顯示中文釋義與例句' : '显示中文释义与例句'}
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-[var(--bg-muted)] p-5 text-left">
                  <p className="text-xl font-bold text-[var(--color-primary)]">
                    {locale === 'zh-TW' ? currentVocab.zhTW : currentVocab.zhCN}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[var(--text-muted)]">
                    {currentVocab.collocation}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-primary)]">{currentVocab.example.en}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {locale === 'zh-TW' ? currentVocab.example.zhTW : currentVocab.example.zhCN}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { r: 1 as const, label: locale === 'zh-TW' ? '忘記 Again' : '忘记 Again', cls: 'bg-red-600 text-white' },
                    { r: 2 as const, label: locale === 'zh-TW' ? '困難 Hard' : '困难 Hard', cls: 'bg-amber-600 text-white' },
                    { r: 3 as const, label: locale === 'zh-TW' ? '記得 Good' : '记得 Good', cls: 'bg-[var(--color-primary)] text-[var(--on-primary)]' },
                    { r: 4 as const, label: locale === 'zh-TW' ? '秒殺 Easy' : '秒杀 Easy', cls: 'bg-green-600 text-white' },
                  ].map((btn) => (
                    <button
                      key={btn.r}
                      type="button"
                      onClick={() => {
                        rateReview(currentVocab.id, btn.r);
                        setRevealed(false);
                      }}
                      className={`min-h-[46px] rounded-xl text-xs font-bold transition hover:opacity-90 cursor-pointer ${btn.cls}`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
              {locale === 'zh-TW' ? '太棒了！目前沒有待複習卡片' : '太棒了！当前没有到期复习卡片'}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {locale === 'zh-TW'
                ? '去互動場景點讀或盲測，生詞會自動排入你的 FSRS 複習清單。'
                : '去互动场景点读或盲测，错词与收藏词会自动排入你的 FSRS 复习队列。'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleQuickSeed}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-semibold text-[var(--on-primary)] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {locale === 'zh-TW' ? '一鍵載入 6 個精選高頻詞試玩' : '一键载入 6 个精选高频词体验 FSRS'}
              </button>
              <Link
                href="/scenes/kitchen-vocabulary"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-5 text-xs font-semibold text-[var(--text-primary)]"
              >
                {locale === 'zh-TW' ? '前往廚房場景' : '前往厨房场景'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Data Portability: Anki CSV & JSON Backup */}
      <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">
          {locale === 'zh-TW' ? '本機進度備份 & Anki 詞卡匯出（免費開放）' : '本地进度备份 & Anki 词卡导出（100% 免费）'}
        </h3>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              downloadFile(
                exportAnkiCsv(allVocab, locale),
                'scenelex-anki-deck.csv',
                'text/csv;charset=utf-8'
              )
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--color-primary-soft)] px-4 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {locale === 'zh-TW' ? '匯出全部詞彙至 Anki (.csv)' : '导出全部词库至 Anki (.csv)'}
          </button>

          <button
            type="button"
            onClick={() =>
              downloadFile(exportStateJson(state), 'scenelex-backup.json', 'application/json')
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {locale === 'zh-TW' ? '匯出本機進度 (.json)' : '导出本地进度 (.json)'}
          </button>

          <label className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--color-primary)]">
            <Upload className="h-4 w-4" />
            {locale === 'zh-TW' ? '匯入備份還原' : '导入备份还原'}
            <input type="file" accept="application/json" onChange={handleImportJson} className="sr-only" />
          </label>
        </div>
        {importMsg && <p className="mt-2.5 text-xs font-medium text-[var(--color-primary)]">{importMsg}</p>}
      </div>
    </div>
  );
}
