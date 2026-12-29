'use client';

import { useEffect, useState } from 'react';
import { withBasePath } from '@/lib/base-path';
import {
  Palette,
  Plus,
  Trash2,
  Play,
  Share2,
  Check,
  Volume2,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  QrCode,
} from 'lucide-react';
import { decodeCustomDeck, encodeCustomDeck, type CustomCard, type CustomClayDeck } from '@/lib/custom-deck';
import { generateQrCode } from '@/lib/qrcode';
import { speakText } from '@/lib/speech';
import { playCorrectChime, playWrongBuzz, playCelebrationFanfare } from '@/lib/sound-fx';
import { playObjectFoley } from '@/lib/foley-fx';
import { useAppState } from '@/context/AppStateProvider';

export interface BackdropOption {
  id: string;
  label: string;
  url: string;
}

const STARTER_PRESETS: Array<{ labelCN: string; labelTW: string; deck: CustomClayDeck }> = [
  {
    labelCN: '☕ 咖啡馆点单 6 词作业',
    labelTW: '☕ 咖啡館點單 6 詞作業',
    deck: {
      v: 1,
      title: '咖啡馆点单 6 词速记',
      backdrop: '/scenes/coffee-shop-menu.webp',
      cards: [
        { word: 'iced latte', zh: '冰拿铁', example: 'Could I get an iced latte with oat milk?' },
        { word: 'espresso', zh: '浓缩咖啡', example: 'Add an extra shot of espresso, please.' },
        { word: 'pastry', zh: '酥皮糕点', example: 'Fresh pastries are in the display case.' },
        { word: 'bagel', zh: '贝果', example: 'I would like a toasted bagel with cream cheese.' },
        { word: 'to-go cup', zh: '外带杯', example: 'Can I have that in a to-go cup?' },
        { word: 'tip jar', zh: '小费罐', example: 'She dropped a dollar into the tip jar.' },
      ],
    },
  },
  {
    labelCN: '✈️ 国际机场通关 6 词',
    labelTW: '✈️ 國際機場通關 6 詞',
    deck: {
      v: 1,
      title: '国际机场通关必背 6 词',
      backdrop: '/scenes/airport-travel-hub.webp',
      cards: [
        { word: 'boarding pass', zh: '登机牌', example: 'Please keep your boarding pass handy.' },
        { word: 'carry-on', zh: '随身行李箱', example: 'My carry-on fits in the overhead bin.' },
        { word: 'security checkpoint', zh: '安检口', example: 'Take out your laptop at the security checkpoint.' },
        { word: 'gate', zh: '登机口', example: 'Boarding begins at Gate B12.' },
        { word: 'baggage claim', zh: '行李提取处', example: 'Follow the signs to baggage claim.' },
        { word: 'customs', zh: '海关', example: 'Do you have anything to declare at customs?' },
      ],
    },
  },
  {
    labelCN: '🌌 星空与科学探索 5 词',
    labelTW: '🌌 星空與科學探索 5 詞',
    deck: {
      v: 1,
      title: '星空与天文探索词卡',
      backdrop: '/scenes/env/cosmos-space.webp',
      cards: [
        { word: 'galaxy', zh: '星系；银河', example: 'Our solar system orbits inside the Milky Way galaxy.' },
        { word: 'telescope', zh: '望远镜', example: 'We spotted Saturn’s rings through the telescope.' },
        { word: 'orbit', zh: '轨道；绕行', example: 'The Moon completes one orbit around Earth in 27 days.' },
        { word: 'constellation', zh: '星座', example: 'Orion is an easy constellation to spot in winter.' },
        { word: 'eclipse', zh: '日食；月食', example: 'Never look directly at a solar eclipse.' },
      ],
    },
  },
];

export function CustomSceneStudioClient({ backdrops }: { backdrops: BackdropOption[] }) {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';

  const [mode, setMode] = useState<'create' | 'play'>('create');
  const [title, setTitle] = useState(STARTER_PRESETS[0].deck.title);
  const [backdrop, setBackdrop] = useState(STARTER_PRESETS[0].deck.backdrop);
  const [cards, setCards] = useState<CustomCard[]>(STARTER_PRESETS[0].deck.cards);
  const [origin, setOrigin] = useState('');
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  // Student Play Mode state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setOrigin(window.location.origin);
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('deck');
    if (raw) {
      const decoded = decodeCustomDeck(raw);
      if (decoded) {
        setTitle(decoded.title);
        setBackdrop(decoded.backdrop);
        setCards(decoded.cards);
        setMode('play');
      }
    }
  }, []);

  const validCards = cards.filter((c) => c.word.trim() && c.zh.trim());
  const deckObj: CustomClayDeck = { v: 1, title: title || 'Custom Clay Deck', backdrop, cards: validCards };
  const token = encodeCustomDeck(deckObj);
  const shareUrl = origin ? `${origin}${withBasePath('/studio')}?deck=${encodeURIComponent(token)}` : '';
  const qr = showQr && shareUrl ? generateQrCode(shareUrl, 3) : null;

  const handleCopyLink = () => {
    if (!shareUrl) return;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const startPlay = () => {
    setQuizIdx(0);
    setQuizScore(0);
    setQuizDone(false);
    setFeedback(null);
    setMode('play');
    if (validCards[0]) {
      speakText(validCards[0].word);
    }
  };

  const currentQuizCard = validCards[quizIdx];

  const handleAnswerCard = (picked: CustomCard) => {
    if (!currentQuizCard || quizDone) return;
    if (picked.word === currentQuizCard.word) {
      playObjectFoley(picked.word);
      playCorrectChime(quizIdx + 1);
      setQuizScore((s) => s + 1);
      setFeedback({
        ok: true,
        msg: isTW ? `答對了！${picked.word} = ${picked.zh}` : `答对了！${picked.word} = ${picked.zh}`,
      });
      const next = quizIdx + 1;
      setTimeout(() => {
        setFeedback(null);
        if (next >= validCards.length) {
          setQuizDone(true);
          playCelebrationFanfare();
        } else {
          setQuizIdx(next);
          speakText(validCards[next].word);
        }
      }, 480);
    } else {
      playWrongBuzz();
      setFeedback({
        ok: false,
        msg: isTW ? `那是「${picked.zh}」，再聽一次找對卡片！` : `那是「${picked.zh}」，再听一次找对卡片！`,
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 font-mono-code text-[11px] font-bold text-amber-800 dark:text-amber-300">
            <Palette className="h-3.5 w-3.5" />
            ZERO-SERVER 3D CLAY REMIX STUDIO · 46 PIXAR WORLDS
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {isTW ? '教師 / 家長零後端 3D 粘土自訂微課工坊' : '教师 / 家长零后端 3D 粘土自定义微课工坊'}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {isTW
              ? '任選 46 幅皮克斯 3D 粘土實景底座、自訂重點詞卡，一鍵生成無需伺服器的分享連結與掃碼二維碼，學生打開即練！'
              : '任选 46 幅皮克斯 3D 粘土实景底座、自定义重点词卡，一键生成无需服务器的分享链接与扫码二维码，学生打开即练！'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('create')}
            className={[
              'min-h-[40px] rounded-xl px-4 text-xs font-bold transition cursor-pointer',
              mode === 'create'
                ? 'bg-[var(--color-primary)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]',
            ].join(' ')}
          >
            {isTW ? '編輯製作' : '编辑制作'}
          </button>
          <button
            type="button"
            onClick={startPlay}
            disabled={validCards.length < 2}
            data-testid="studio-preview-play-btn"
            className={[
              'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition cursor-pointer disabled:opacity-40',
              mode === 'play'
                ? 'bg-amber-400 text-slate-950'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]',
            ].join(' ')}
          >
            <Play className="h-3.5 w-3.5" />
            {isTW ? '學生端實景體驗' : '学生端实景体验'}
          </button>
        </div>
      </header>

      {mode === 'play' ? (
        <section
          data-testid="studio-play-stage"
          className="mt-6 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-md"
        >
          {/* 3D Clay Backdrop Banner */}
          <div className="relative aspect-[16/7] min-h-[220px] w-full overflow-hidden bg-slate-900">
            <img src={withBasePath(backdrop)} alt={title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <span className="rounded-full bg-amber-400 px-2.5 py-0.5 font-mono-code text-[10px] font-extrabold text-slate-950">
                  CUSTOM 3D CLAY MICRO-LESSON
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{title}</h2>
              </div>
              <span className="font-mono-code text-sm font-bold text-amber-300">
                {Math.min(quizIdx + (quizDone ? 0 : 1), validCards.length)} / {validCards.length}
              </span>
            </div>
          </div>

          <div className="p-6">
            {quizDone ? (
              <div className="rounded-2xl bg-emerald-50 p-6 text-center dark:bg-emerald-950/30">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {isTW ? `🎉 專屬微課通關！得分 ${quizScore} / ${validCards.length}` : `🎉 专属微课通关！得分 ${quizScore} / ${validCards.length}`}
                </h3>
                <button
                  type="button"
                  onClick={startPlay}
                  className="btn-tactile mt-4 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-5 text-xs font-bold text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  {isTW ? '再練一次' : '再练一次'}
                </button>
              </div>
            ) : (
              currentQuizCard && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--bg-muted)] p-4">
                    <div>
                      <p className="text-xs font-bold text-[var(--text-muted)]">
                        {isTW ? '聽發音並選出對應的中文詞卡：' : '听发音并选出对应的中文词卡：'}
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
                        {currentQuizCard.word}
                      </p>
                      {currentQuizCard.example && (
                        <p className="mt-1 text-xs text-[var(--text-muted)]">“{currentQuizCard.example}”</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(currentQuizCard.word)}
                      className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-white cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                      {isTW ? '播放真人發音' : '播放真人发音'}
                    </button>
                  </div>

                  {feedback && (
                    <p
                      className={`mt-3 text-xs font-bold ${feedback.ok ? 'text-emerald-600' : 'text-rose-600'}`}
                    >
                      {feedback.msg}
                    </p>
                  )}

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {validCards.map((c, idx) => (
                      <button
                        key={`${c.word}-${idx}`}
                        type="button"
                        onClick={() => handleAnswerCard(c)}
                        className="flex min-h-[64px] flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center transition hover:border-[var(--color-primary)] hover:shadow-sm cursor-pointer"
                      >
                        <span className="text-sm font-bold text-[var(--text-primary)]">{c.zh}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Builder Form */}
          <div className="space-y-5 lg:col-span-7">
            {/* Quick Starter Presets */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
              <p className="text-xs font-bold text-[var(--text-muted)]">
                {isTW ? '一鍵套用示範模板' : '一键套用示范模板'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {STARTER_PRESETS.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setTitle(p.deck.title);
                      setBackdrop(p.deck.backdrop);
                      setCards(p.deck.cards);
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--color-primary)] cursor-pointer"
                  >
                    {isTW ? p.labelTW : p.labelCN}
                  </button>
                ))}
              </div>
            </div>

            {/* Title & 3D Clay World Picker */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
              <label className="block text-xs font-bold text-[var(--text-primary)]">
                {isTW ? '1. 微課 / 作業標題' : '1. 微课 / 作业标题'}
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </label>

              <p className="mt-4 text-xs font-bold text-[var(--text-primary)]">
                {isTW ? `2. 選擇皮克斯 3D 粘土實景底座（共 ${backdrops.length} 套可選）` : `2. 选择皮克斯 3D 粘土实景底座（共 ${backdrops.length} 套可选）`}
              </p>
              <div className="mt-2 grid max-h-48 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
                {backdrops.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBackdrop(b.url)}
                    className={[
                      'group relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition cursor-pointer',
                      backdrop === b.url
                        ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/40'
                        : 'border-transparent opacity-80 hover:opacity-100',
                    ].join(' ')}
                  >
                    <img src={withBasePath(b.url)} alt={b.label} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute bottom-0 left-0 right-0 truncate bg-slate-950/70 px-1.5 py-0.5 text-[9px] font-bold text-white">
                      {b.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Word Cards Editor */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {isTW ? `3. 自訂詞卡列表 (${cards.length}/12)` : `3. 自定义词卡列表 (${cards.length}/12)`}
                </p>
                <button
                  type="button"
                  disabled={cards.length >= 12}
                  onClick={() => setCards((prev) => [...prev, { word: '', zh: '', example: '' }])}
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--color-primary-soft)] px-2.5 py-1 text-xs font-bold text-[var(--color-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {isTW ? '新增一詞' : '新增一词'}
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {cards.map((card, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={card.word}
                      onChange={(e) =>
                        setCards((prev) => prev.map((c, idx) => (idx === i ? { ...c, word: e.target.value } : c)))
                      }
                      placeholder="English word"
                      className="col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    />
                    <input
                      type="text"
                      value={card.zh}
                      onChange={(e) =>
                        setCards((prev) => prev.map((c, idx) => (idx === i ? { ...c, zh: e.target.value } : c)))
                      }
                      placeholder="中文释义"
                      className="col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      aria-label="Remove word"
                      onClick={() => setCards((prev) => prev.filter((_, idx) => idx !== i))}
                      className="col-span-2 inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Share Preview & QR Export */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img src={withBasePath(backdrop)} alt={title} className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-4 text-white">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    {validCards.length} CARDS READY
                  </div>
                  <h2 className="font-display text-xl font-bold">{title || 'Untitled Deck'}</h2>
                </div>
              </div>

              <div className="space-y-3 p-5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  disabled={validCards.length < 2}
                  data-testid="studio-copy-share-btn"
                  className="btn-tactile flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                  {copied
                    ? isTW ? '已複製班級分享連結 ✓' : '已复制班级分享链接 ✓'
                    : isTW ? '一鍵複製零伺服器分享連結' : '一键复制零服务器分享链接'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowQr((v) => !v)}
                  disabled={validCards.length < 2}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] cursor-pointer"
                >
                  <QrCode className="h-4 w-4 text-[var(--color-primary)]" />
                  {showQr
                    ? isTW ? '隱藏課堂掃碼二維碼' : '隐藏课堂扫码二维码'
                    : isTW ? '生成投影掃碼二維碼（微信即掃即練）' : '生成投影扫码二维码（微信即扫即练）'}
                </button>

                {showQr && qr && (
                  <div className="flex flex-col items-center rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <svg viewBox={`0 0 ${qr.viewBoxSize} ${qr.viewBoxSize}`} className="h-44 w-44">
                      <rect width={qr.viewBoxSize} height={qr.viewBoxSize} fill="#FFFFFF" />
                      <path d={qr.svgPath} fill="#111827" />
                    </svg>
                    <p className="mt-2 text-[11px] font-semibold text-slate-600">
                      {isTW ? '手機掃碼即可打開這套專屬 3D 粘土微課' : '手机扫码即可打开这套专属 3D 粘土微课'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
