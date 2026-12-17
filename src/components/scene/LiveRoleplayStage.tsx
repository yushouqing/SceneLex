'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Send, Sparkles, KeyRound, Volume2, MessageCircle } from 'lucide-react';
import { speakText } from '@/lib/speech';
import type { Locale, SceneData } from '@/types/scenelex';

interface ChatTurn {
  role: 'npc' | 'user';
  text: string;
  coachTip?: string;
}

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SESSION_KEY_STORAGE = 'scenelex_byok_gemini_key_v1';

export function LiveRoleplayStage({ scene, locale }: { scene: SceneData; locale: Locale }) {
  const isTW = locale === 'zh-TW';
  const firstNpcLine =
    scene.dialogues[0]?.turns.find((t) => t.role === 'npc')?.text ??
    `Hi! Welcome to ${scene.title.en}. How can I help you today?`;

  const [messages, setMessages] = useState<ChatTurn[]>([{ role: 'npc', text: firstNpcLine }]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showByok, setShowByok] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [keySaved, setKeySaved] = useState(false);
  const recRef = useRef<SpeechRecLike | null>(null);

  useEffect(() => {
    setMessages([{ role: 'npc', text: firstNpcLine }]);
  }, [scene.id, firstNpcLine]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = window.sessionStorage.getItem(SESSION_KEY_STORAGE);
    if (saved) {
      setApiKey(saved);
      setKeySaved(true);
    }
  }, []);

  const saveByokKey = () => {
    if (typeof window === 'undefined') return;
    const clean = apiKey.trim();
    if (clean) {
      window.sessionStorage.setItem(SESSION_KEY_STORAGE, clean);
      setKeySaved(true);
    } else {
      window.sessionStorage.removeItem(SESSION_KEY_STORAGE);
      setKeySaved(false);
    }
    setShowByok(false);
  };

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript ?? '';
      if (spoken) setInput(spoken);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const generateLocalReply = (userText: string): { reply: string; coachTip: string } => {
    const lower = userText.toLowerCase();
    const matchedVocab = scene.hotspots.find((h) => lower.includes(h.vocab.word.toLowerCase().split(' ')[0]));
    const nextNpcTurns = scene.dialogues.flatMap((d) => d.turns.filter((t) => t.role === 'npc'));
    const fallbackLine =
      nextNpcTurns[messages.length % Math.max(1, nextNpcTurns.length)]?.text ??
      `Sounds great! Anything else you need around ${scene.title.en}?`;

    if (matchedVocab) {
      return {
        reply: `Awesome — you used "${matchedVocab.vocab.word}" naturally! ${fallbackLine}`,
        coachTip: isTW
          ? `✨ 成功命中場景核心詞「${matchedVocab.vocab.word}」！參考高頻搭配：${matchedVocab.vocab.collocation}`
          : `✨ 成功命中场景核心词「${matchedVocab.vocab.word}」！参考高频搭配：${matchedVocab.vocab.collocation}`,
      };
    }
    const suggested = scene.hotspots[messages.length % scene.hotspots.length];
    return {
      reply: fallbackLine,
      coachTip: suggested
        ? isTW
          ? `💡 下輪試著把本場景詞「${suggested.vocab.word}（${suggested.vocab.zhTW}）」融進你的回答裡！`
          : `💡 下轮试着把本场景词「${suggested.vocab.word}（${suggested.vocab.zhCN}）」融进你的回答里！`
        : '',
    };
  };

  const handleSend = async () => {
    const userText = input.trim();
    if (!userText || busy) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);

    // Mode B: Optional Pro BYOK Gemini Live Coaching (strictly direct browser -> Gemini API)
    if (keySaved && apiKey.trim()) {
      setBusy(true);
      try {
        const vocabList = scene.hotspots.slice(0, 10).map((h) => h.vocab.word).join(', ');
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `You are an encouraging native English roleplay partner in the scene "${scene.title.en}". Target vocabulary: ${vocabList}.
User just said: "${userText}".
Reply in JSON ONLY with two short fields:
{"reply": "<natural 1-2 sentence in-character English reply>", "coach": "<brief Chinese tip showing a more native rewrite if helpful>"}`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const raw = json.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
          const match = raw.match(/\{[\s\S]*\}/);
          if (match) {
            const parsed = JSON.parse(match[0]) as { reply?: string; coach?: string };
            if (parsed.reply) {
              setMessages((prev) => [...prev, { role: 'npc', text: parsed.reply!, coachTip: parsed.coach }]);
              speakText(parsed.reply, { accent: 'en-US', rate: 0.96 });
              setBusy(false);
              return;
            }
          }
        }
      } catch {
        // Gracefully fall through to free built-in local roleplay engine
      }
      setBusy(false);
    }

    // Mode A: 100% Free Built-In Zero-Key Local Voice Roleplay Engine
    const local = generateLocalReply(userText);
    setMessages((prev) => [...prev, { role: 'npc', text: local.reply, coachTip: local.coachTip }]);
    speakText(local.reply, { accent: 'en-US', rate: 0.96 });
  };

  return (
    <section
      data-testid="live-roleplay-stage"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-[var(--color-primary)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            {isTW ? '🎙️ 場景沉浸語音實戰（免費內建 + 可選 BYOK AI）' : '🎙️ 场景沉浸语音实战（免费内置 + 可选 BYOK AI）'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowByok((v) => !v)}
          className={[
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer',
            keySaved
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--color-primary)]',
          ].join(' ')}
        >
          <KeyRound className="h-3 w-3" />
          {keySaved
            ? isTW ? 'BYOK AI 已就緒' : 'BYOK AI 已就绪'
            : isTW ? '可選：接入自有 Gemini Key' : '可选：接入自有 Gemini Key'}
        </button>
      </div>

      {showByok && (
        <div className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-xs dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-[var(--text-primary)]">
            {isTW
              ? '高階可選：貼入你自己的 Gemini API Key（僅存於本分頁 sessionStorage，關閉即清、絕不經過任何第三方伺服器），即可解鎖不限腳本的自由口語陪練與逐句地道改寫！'
              : '高阶可选：贴入你自己的 Gemini API Key（仅存于本标签页 sessionStorage，关闭即清、绝不经过任何第三方服务器），即可解锁不限脚本的自由口语陪练与逐句地道改写！'}
          </p>
          <div className="mt-2 flex gap-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIza..."
              className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono-code text-xs"
            />
            <button
              type="button"
              onClick={saveByokKey}
              className="rounded-lg bg-[var(--color-primary)] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              {isTW ? '套用' : '启用'}
            </button>
          </div>
        </div>
      )}

      {/* Conversation Bubbles */}
      <div className="mt-3 max-h-60 space-y-2.5 overflow-y-auto rounded-xl bg-[var(--bg-muted)]/70 p-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={[
                'max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-xs',
                m.role === 'user'
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)]',
              ].join(' ')}
            >
              <div className="flex items-start gap-2">
                <span>{m.text}</span>
                {m.role === 'npc' && (
                  <button
                    type="button"
                    onClick={() => speakText(m.text)}
                    aria-label="Play NPC reply"
                    className="mt-0.5 shrink-0 text-[var(--color-primary)] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            {m.coachTip && (
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                <Sparkles className="h-3 w-3" />
                {m.coachTip}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Voice + Text Input Bar */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMic}
          aria-label={isTW ? '語音輸入' : '语音输入'}
          className={[
            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition cursor-pointer',
            listening
              ? 'bg-rose-600 text-white animate-pulse'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--color-primary)]',
          ].join(' ')}
        >
          {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder={
            isTW
              ? '點麥克風說英語或直接打字回覆（試著用上本場景詞彙）…'
              : '点麦克风说英语或直接打字回复（试着用上本场景词汇）…'
          }
          className="min-h-[40px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!input.trim() || busy}
          className="inline-flex h-10 items-center gap-1 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          {busy ? '…' : isTW ? '發送' : '发送'}
        </button>
      </div>
    </section>
  );
}
