'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import {
  Volume2,
  Download,
  Upload,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RotateCw,
  AlertCircle,
  Trash2,
  Smartphone,
  Copy,
  Check,
  Calendar,
  QrCode,
} from 'lucide-react';
import { getAllVocab, getVocabById } from '@/data/scenes';
import { exportAnkiCsv, exportStateJson, importStateJson } from '@/lib/fsrs-store';
import { withBasePath } from '@/lib/base-path';
import { decodeAndMergeSyncCode, encodeSyncCode } from '@/lib/sync-code';
import { generateQrCode } from '@/lib/qrcode';
import { getPhonicsBreakdown } from '@/lib/phonics';
import { speakText } from '@/lib/speech';
import { playCorrectChime, playTapTone, playWrongBuzz } from '@/lib/sound-fx';
import { useAppState } from '@/context/AppStateProvider';
import { MemoryDecayHeatmap } from './MemoryDecayHeatmap';
import { CommutePodcastPlayer, type PodcastItem } from './CommutePodcastPlayer';
import { UnitTrophyRoom } from './UnitTrophyRoom';

export function ReviewDeckClient() {
  const {
    state,
    hydrated,
    locale,
    dueReviewIds,
    masteredSet,
    mistakes,
    rateReview,
    addToReview,
    clearMistake,
    replaceState,
  } = useAppState();
  const isTW = locale === 'zh-TW';
  const [revealed, setRevealed] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [syncInput, setSyncInput] = useState('');
  const [syncCopied, setSyncCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [syncOrigin, setSyncOrigin] = useState('');
  const [recentDays, setRecentDays] = useState<string[]>([]);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Client-only 112-day (16-week) study activity calendar + auto ?sync= import
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return;
    setSyncOrigin(window.location.origin);
    const days: string[] = [];
    const now = new Date();
    for (let i = 111; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      days.push(d.toISOString().slice(0, 10));
    }
    setRecentDays(days);

    const params = new URLSearchParams(window.location.search);
    const syncToken = params.get('sync');
    if (syncToken) {
      const res = decodeAndMergeSyncCode(syncToken, state);
      if (res) {
        replaceState(res.merged);
        setImportMsg(
          isTW
            ? `已透過同步連結自動合併進度（新增 ${res.addedWords} 個掌握詞）！`
            : `已通过同步链接自动合并进度（新增 ${res.addedWords} 个掌握词）！`
        );
      }
      params.delete('sync');
      const cleanUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
      window.history.replaceState({}, '', cleanUrl);
    }
    // Run once upon hydration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const handleCopySyncLink = () => {
    if (typeof window === 'undefined') return;
    const code = encodeSyncCode(state);
    const url = `${window.location.origin}${withBasePath('/review')}?sync=${encodeURIComponent(code)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setSyncCopied(true);
    setTimeout(() => setSyncCopied(false), 2200);
  };

  const handleApplySyncCode = () => {
    const res = decodeAndMergeSyncCode(syncInput, state);
    if (res) {
      replaceState(res.merged);
      setSyncInput('');
      setImportMsg(
        isTW
          ? `跨裝置同步成功！已合併新增 ${res.addedWords} 個掌握詞。`
          : `跨设备同步成功！已合并新增 ${res.addedWords} 个掌握词。`
      );
    } else {
      setImportMsg(isTW ? '同步碼格式無效，請檢查是否完整複製。' : '同步码格式无效，请检查是否完整复制。');
    }
  };

  const currentId = dueReviewIds[0];
  const currentVocab = currentId ? getVocabById(currentId) : undefined;
  const allVocab = getAllVocab();

  const mistakeEntries = Object.entries(mistakes)
    .map(([id, meta]) => ({ vocab: getVocabById(id), meta }))
    .filter((entry): entry is { vocab: NonNullable<ReturnType<typeof getVocabById>>; meta: { count: number; lastMissed: string } } => Boolean(entry.vocab))
    .sort((a, b) => b.meta.count - a.meta.count);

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
      setImportMsg(isTW ? '備份已成功匯入！' : '学习进度备份已成功导入！');
    } else {
      setImportMsg(`${isTW ? '匯入失敗' : '导入失败'}：${res.error}`);
    }
  };

  const handleQuickSeed = () => {
    allVocab.slice(0, 6).forEach((v) => addToReview(v.id));
  };

  const phonics = currentVocab ? getPhonicsBreakdown(currentVocab.word, currentVocab.ipa) : null;

  // Build podcast playlist: due review words + mistakes, falling back to first 20 high-frequency words
  const podcastSourceIds = Array.from(new Set([...dueReviewIds, ...Object.keys(mistakes)]));
  const podcastVocabs =
    podcastSourceIds.length > 0
      ? podcastSourceIds.map((id) => getVocabById(id)).filter((v): v is NonNullable<typeof v> => Boolean(v))
      : allVocab.slice(0, 20);
  const podcastItems: PodcastItem[] = podcastVocabs.slice(0, 40).map((v) => ({
    id: v.id,
    word: v.word,
    ipa: v.ipa,
    zhCN: v.zhCN,
    zhTW: v.zhTW,
    exampleEn: v.example.en,
    sceneTitle: v.sceneTitleEn,
  }));

  const syncQrUrl = syncOrigin ? `${syncOrigin}/review?sync=${encodeURIComponent(encodeSyncCode(state))}` : '';
  const syncQr = showQr && syncQrUrl ? generateQrCode(syncQrUrl, 3) : null;

  const handleCardRating = (rating: 1 | 2 | 3 | 4) => {
    if (!currentVocab) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(rating === 1 ? [25, 30, 25] : 14);
    }
    if (rating === 1) playWrongBuzz();
    else playCorrectChime(rating);
    rateReview(currentVocab.id, rating);
    if (rating >= 3) clearMistake(currentVocab.id);
    setRevealed(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            Local-First FSRS Spaced Repetition · 3D Flip Deck
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            {isTW ? 'FSRS 科學記憶複習中心 & 錯題本' : 'FSRS 科学记忆复习中心 & 错题本'}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {isTW
              ? '免登入、零隱私外洩：結合 3D 物理翻轉閃卡、12 領域遺忘熱力星圖與錯題專項攻克。'
              : '免登录、零隐私泄露：结合 3D 物理翻转闪卡、12 领域遗忘热力星图与错题专项攻克。'}
          </p>
        </div>

        <div className="flex gap-3 text-center">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
            <div data-testid="due-count-value" className="font-mono-code text-xl font-bold text-[var(--color-accent)]">
              {dueReviewIds.length}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">{isTW ? '待複習' : '待复习'}</div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
            <div className="font-mono-code text-xl font-bold text-rose-600">{mistakeEntries.length}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{isTW ? '錯題本' : '错题本'}</div>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5">
            <div className="font-mono-code text-xl font-bold text-green-600">{state.masteredWordIds.length}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{isTW ? '已掌握' : '已掌握'}</div>
          </div>
        </div>
      </div>

      {/* 3D Perspective Physical Flip Flashcard Stage (with mobile swipe support) */}
      <div className="mt-8">
        {currentVocab ? (
          <div
            className="perspective-1200"
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (!revealed || touchStartX === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX;
              const dx = endX - touchStartX;
              setTouchStartX(null);
              if (dx <= -70) handleCardRating(1);
              else if (dx >= 70) handleCardRating(3);
            }}
          >
            <div
              className={[
                'preserve-3d relative min-h-[340px] w-full transition-transform duration-500',
                revealed ? 'rotate-y-180' : '',
              ].join(' ')}
            >
              {/* FRONT FACE */}
              <div className="backface-hidden flex min-h-[340px] flex-col items-center justify-center rounded-3xl border-2 border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-md">
                <span className="rounded-full bg-[var(--bg-muted)] px-3 py-1 font-mono-code text-xs text-[var(--text-muted)]">
                  {currentVocab.sceneTitleEn} · {currentVocab.partOfSpeech}
                </span>
                <h2 className="mt-4 text-4xl font-bold text-[var(--text-primary)]">{currentVocab.word}</h2>
                <p className="mt-1 font-mono-code text-sm text-[var(--text-muted)]">{currentVocab.ipa}</p>

                {phonics && phonics.syllableCount > 1 && (
                  <div className="mt-2 inline-flex items-center gap-0.5 rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-muted)]">
                    {phonics.chunks.map((c, i) => (
                      <span key={i}>
                        {i > 0 && <span className="mx-0.5 opacity-40">·</span>}
                        <span className={c.stressed ? 'font-extrabold text-[var(--color-primary)] uppercase' : ''}>
                          {c.text}
                        </span>
                      </span>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => speakText(currentVocab.word)}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--color-primary-soft)] px-4 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                  {isTW ? '播放標準美音' : '播放标准美音'}
                </button>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      playTapTone();
                      setRevealed(true);
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] px-8 text-sm font-semibold text-[var(--on-primary)] shadow-sm transition hover:bg-[var(--color-primary-hover)] cursor-pointer"
                  >
                    <RotateCw className="h-4 w-4" />
                    {isTW ? '3D 翻轉顯示釋義與例句' : '3D 翻转显示释义与例句'}
                  </button>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-[var(--color-primary)] bg-[var(--bg-card)] p-7 shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold text-[var(--color-primary)]">
                      {currentVocab.word} · {currentVocab.ipa}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(currentVocab.example.en)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {isTW ? '讀例句' : '读例句'}
                    </button>
                  </div>

                  <div className="mt-4 rounded-2xl bg-[var(--bg-muted)] p-5 text-left">
                    <p className="text-2xl font-bold text-[var(--color-primary)]">
                      {isTW ? currentVocab.zhTW : currentVocab.zhCN}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[var(--text-muted)]">
                      {currentVocab.collocation}
                    </p>
                    <p className="mt-2 text-sm text-[var(--text-primary)]">{currentVocab.example.en}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {isTW ? currentVocab.example.zhTW : currentVocab.example.zhCN}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { r: 1 as const, label: isTW ? '忘記 Again' : '忘记 Again', cls: 'bg-red-600 text-white' },
                    { r: 2 as const, label: isTW ? '困難 Hard' : '困难 Hard', cls: 'bg-amber-600 text-white' },
                    { r: 3 as const, label: isTW ? '記得 Good' : '记得 Good', cls: 'bg-[var(--color-primary)] text-[var(--on-primary)]' },
                    { r: 4 as const, label: isTW ? '秒殺 Easy' : '秒杀 Easy', cls: 'bg-green-600 text-white' },
                  ].map((btn) => (
                    <button
                      key={btn.r}
                      type="button"
                      onClick={() => handleCardRating(btn.r)}
                      className={`min-h-[46px] rounded-xl text-xs font-bold transition hover:opacity-90 cursor-pointer ${btn.cls}`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
              {isTW ? '太棒了！目前沒有待複習卡片' : '太棒了！当前没有到期复习卡片'}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {isTW
                ? '去互動場景點讀、盲測或聽寫，生詞會自動排入你的 FSRS 複習清單。'
                : '去互动场景点读、盲测或听写，错词与收藏词会自动排入你的 FSRS 复习队列。'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleQuickSeed}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-semibold text-[var(--on-primary)] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {isTW ? '一鍵載入 6 個精選高頻詞試玩' : '一键载入 6 个精选高频词体验 FSRS'}
              </button>
              <Link
                href="/scenes/kitchen-vocabulary"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-5 text-xs font-semibold text-[var(--text-primary)]"
              >
                {isTW ? '前往廚房場景' : '前往厨房场景'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Hands-Free Commute Audio Podcast Player */}
      <div className="mt-8">
        <CommutePodcastPlayer items={podcastItems} locale={locale} />
      </div>

      {/* 12-Domain FSRS Memory Freshness & Decay Heatmap */}
      <MemoryDecayHeatmap cards={state.cards} masteredSet={masteredSet} locale={locale} />

      {/* 12-Unit 3D Clay Trophy Room & Vertical Poster Export */}
      <UnitTrophyRoom masteredSet={masteredSet} streakDays={state.streakDays} locale={locale} />

      {/* Smart Mistake Notebook */}
      <section
        aria-labelledby="mistake-notebook-heading"
        className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-rose-600" />
            <h3 id="mistake-notebook-heading" className="text-sm font-bold text-[var(--text-primary)]">
              {isTW ? `智能錯題本 (${mistakeEntries.length})` : `智能错题本 (${mistakeEntries.length})`}
            </h3>
          </div>
          <span className="text-[11px] text-[var(--text-muted)]">
            {isTW ? '盲測與聽寫失誤詞自動收錄' : '盲测与听写失误词自动收录'}
          </span>
        </div>

        {mistakeEntries.length === 0 ? (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {isTW ? '目前零錯題！保持節奏，在盲測或聽寫裡做錯的詞會自動歸集在這裡。' : '目前零错题！保持节奏，在盲测或听写里做错的词会自动归集在这里方便集中攻克。'}
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {mistakeEntries.slice(0, 12).map(({ vocab, meta }) => (
              <div
                key={vocab.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900/50 dark:bg-rose-950/20"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/scenes/${vocab.sceneSlug}`}
                      className="truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)]"
                    >
                      {vocab.word}
                    </Link>
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-rose-700 dark:bg-rose-900/60 dark:text-rose-200">
                      ×{meta.count}
                    </span>
                  </div>
                  <div className="truncate text-xs text-[var(--text-muted)]">
                    {isTW ? vocab.zhTW : vocab.zhCN} · {vocab.sceneTitleEn}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakText(vocab.word)}
                    aria-label={`Speak ${vocab.word}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-card)] text-[var(--color-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => clearMistake(vocab.id)}
                    aria-label={isTW ? `移出錯題 ${vocab.word}` : `移出错题 ${vocab.word}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-green-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 16-Week Study Persistence Activity Heatmap */}
      {recentDays.length > 0 && (
        <section
          aria-label="Study activity heatmap"
          className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
              {isTW ? '近 16 週每日堅持打卡熱力日曆' : '近 16 周每日坚持打卡热力日历'}
            </div>
            <span className="font-mono-code text-xs font-bold text-[var(--color-accent)]">
              {isTW ? `連續打卡 ${state.streakDays} 天` : `连续打卡 ${state.streakDays} 天`}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-16 gap-1 sm:gap-1.5" style={{ gridTemplateColumns: 'repeat(16, minmax(0, 1fr))' }}>
            {recentDays.map((dateStr) => {
              const rec = state.dailyRecords[dateStr];
              const activeLast = state.lastActiveDate === dateStr;
              const level = rec ? (rec.score >= 8 ? 3 : 2) : activeLast ? 1 : 0;
              const bg =
                level === 3
                  ? 'bg-[#0F766E]'
                  : level === 2
                    ? 'bg-[#14B8A6]'
                    : level === 1
                      ? 'bg-[#5EEAD4]'
                      : 'bg-[var(--bg-muted)]';
              return (
                <div
                  key={dateStr}
                  title={`${dateStr}${rec ? ` · ${rec.score}/${rec.total}` : activeLast ? ' · Studied' : ''}`}
                  className={`aspect-square rounded-[4px] ${bg}`}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* Zero-Backend Cross-Device Progress Sync (Login-Free!) */}
      <section
        aria-label="Cross-device progress sync"
        data-testid="cross-device-sync-panel"
        className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Smartphone className="h-4 w-4 text-[var(--color-primary)]" />
              {isTW ? '免登入跨裝置進度同步（零伺服器 · 100% 隱私）' : '免登录跨设备进度同步（零服务器 · 100% 隐私）'}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {isTW
                ? '複製專屬同步連結傳給手機或電腦打開，立刻自動合併掌握詞與連續天數，無需註冊帳號！'
                : '复制专属同步链接发给手机或电脑打开，立刻自动合并掌握词与连续天数，无需注册账号！'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowQr((v) => !v)}
              data-testid="toggle-sync-qr-btn"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] cursor-pointer"
            >
              <QrCode className="h-4 w-4 text-[var(--color-primary)]" />
              {showQr
                ? isTW ? '收起二維碼' : '收起二维码'
                : isTW ? '手機掃碼秒同步' : '手机扫码秒同步'}
            </button>
            <button
              type="button"
              onClick={handleCopySyncLink}
              className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-4 text-xs font-bold text-white cursor-pointer"
            >
              {syncCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {syncCopied
                ? isTW
                  ? '已複製跨端同步連結 ✓'
                  : '已复制跨端同步链接 ✓'
                : isTW
                  ? '一鍵複製跨端同步連結'
                  : '一键复制跨端同步链接'}
            </button>
          </div>
        </div>

        {showQr && (
          <div
            data-testid="sync-qr-panel"
            className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:flex-row"
          >
            {syncQr ? (
              <div className="shrink-0 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200">
                <svg
                  viewBox={`0 0 ${syncQr.viewBoxSize} ${syncQr.viewBoxSize}`}
                  className="h-40 w-40"
                  role="img"
                  aria-label={isTW ? '跨裝置同步二維碼' : '跨设备同步二维码'}
                >
                  <rect width={syncQr.viewBoxSize} height={syncQr.viewBoxSize} fill="#FFFFFF" />
                  <path d={syncQr.svgPath} fill="#111827" />
                </svg>
              </div>
            ) : (
              <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                {isTW
                  ? '目前學習紀錄較龐大，請改用「一鍵複製跨端同步連結」或 JSON 備份。'
                  : '当前学习记录较庞大，请改用「一键复制跨端同步链接」或 JSON 备份。'}
              </div>
            )}
            <div className="text-xs leading-relaxed text-[var(--text-muted)]">
              <p className="font-bold text-[var(--text-primary)]">
                {isTW ? '📱 用手機相機或微信掃一掃，1 秒無縫接力學習' : '📱 用手机相机或微信扫一扫，1 秒无缝接力学习'}
              </p>
              <p className="mt-1">
                {isTW
                  ? '所有進度已壓縮編碼於二維碼 URL 中，不經過任何第三方伺服器，掃描打開即自動合併！'
                  : '所有进度已压缩编码于二维码 URL 中，不经过任何第三方服务器，扫描打开即自动合并！'}
              </p>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={syncInput}
            onChange={(e) => setSyncInput(e.target.value)}
            placeholder={isTW ? '貼上來自另一台裝置的同步連結或 SLX1... 同步碼' : '粘贴来自另一台设备的同步链接或 SLX1... 同步码'}
            aria-label={isTW ? '同步碼輸入框' : '同步码输入框'}
            className="min-h-[42px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 font-mono-code text-xs text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleApplySyncCode}
            disabled={!syncInput.trim()}
            className="min-h-[42px] rounded-xl bg-[var(--color-accent)] px-4 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            {isTW ? '合併同步進度' : '合并同步进度'}
          </button>
        </div>
      </section>

      {/* Data Portability: Anki CSV & JSON Backup */}
      <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">
          {isTW ? '本機進度備份 & Anki 詞卡匯出（免費開放）' : '本地进度备份 & Anki 词卡导出（100% 免费）'}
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
            {isTW ? '匯出全部詞彙至 Anki (.csv)' : '导出全部词库至 Anki (.csv)'}
          </button>

          <button
            type="button"
            onClick={() =>
              downloadFile(exportStateJson(state), 'scenelex-backup.json', 'application/json')
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {isTW ? '匯出本機進度 (.json)' : '导出本地进度 (.json)'}
          </button>

          <label className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--color-primary)]">
            <Upload className="h-4 w-4" />
            {isTW ? '匯入備份還原' : '导入备份还原'}
            <input type="file" accept="application/json" onChange={handleImportJson} className="sr-only" />
          </label>
        </div>
        {importMsg && <p className="mt-2.5 text-xs font-medium text-[var(--color-primary)]">{importMsg}</p>}
      </div>
    </div>
  );
}
