'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, Square, Play, Repeat, Volume2, AlertCircle } from 'lucide-react';
import { speakText, stopSpeech } from '@/lib/speech';
import type { Locale } from '@/types/scenelex';

interface VoiceRecorderCompareProps {
  targetText: string;
  locale: Locale;
}

/**
 * Pure client-side MediaRecorder + live Web Audio waveform + Native-vs-You A/B comparison.
 * Zero audio upload, works in Chrome / Edge / Safari / Firefox & offline PWA.
 */
export function VoiceRecorderCompare({ targetText, locale }: VoiceRecorderCompareProps) {
  const isTW = locale === 'zh-TW';
  const [supported, setSupported] = useState(true);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [abPlaying, setAbPlaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [levels, setLevels] = useState<number[]>(() => Array(24).fill(12));

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const playbackRef = useRef<HTMLAudioElement | null>(null);
  const abTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const ok =
      typeof window !== 'undefined' &&
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== 'undefined';
    setSupported(ok);
  }, []);

  // Reset recording whenever target word changes
  useEffect(() => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    setErrorMsg(null);
    setAbPlaying(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetText]);

  const stopTracks = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopTracks();
      if (abTimerRef.current) clearTimeout(abTimerRef.current);
      playbackRef.current?.pause();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [stopTracks, audioUrl]);

  const startRecording = async () => {
    setErrorMsg(null);
    stopSpeech();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Live visualizer via AnalyserNode
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          analyser.getByteFrequencyData(data);
          const bars: number[] = [];
          for (let i = 0; i < 24; i++) {
            const v = data[i % data.length] ?? 0;
            bars.push(Math.max(10, Math.min(100, Math.round((v / 255) * 100))));
          }
          setLevels(bars);
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      }

      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const nextUrl = URL.createObjectURL(blob);
        setAudioUrl(nextUrl);
        stopTracks();
        setRecording(false);
        setLevels(Array(24).fill(18));
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      stopTracks();
      setRecording(false);
      setErrorMsg(
        isTW
          ? '無法存取麥克風，請在瀏覽器網址列允許麥克風權限後重試。'
          : '无法访问麦克风，请在浏览器地址栏允许麦克风权限后重试。'
      );
    }
  };

  const stopRecording = () => {
    try {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
    } catch {
      stopTracks();
      setRecording(false);
    }
  };

  const playOwnRecording = () => {
    if (!audioUrl) return;
    stopSpeech();
    playbackRef.current?.pause();
    const audio = new Audio(audioUrl);
    playbackRef.current = audio;
    audio.play().catch(() => {});
  };

  const playABCompare = () => {
    if (!audioUrl) return;
    if (abTimerRef.current) clearTimeout(abTimerRef.current);
    playbackRef.current?.pause();
    setAbPlaying(true);

    // Step A: Play native neural voice
    speakText(targetText, { accent: 'en-US', rate: 0.92 });
    const nativeDelay = Math.max(1350, targetText.length * 105 + 750);

    // Step B: Play user's own recording right after
    abTimerRef.current = setTimeout(() => {
      const audio = new Audio(audioUrl);
      playbackRef.current = audio;
      audio.onended = () => setAbPlaying(false);
      audio.onerror = () => setAbPlaying(false);
      audio.play().catch(() => setAbPlaying(false));
    }, nativeDelay);
  };

  if (!supported) return null;

  return (
    <div
      data-testid="voice-recorder-compare"
      className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[var(--text-primary)]">
            {isTW ? '🎙️ 本機錄音 · 原聲 vs 我讀 A/B 波形對比' : '🎙️ 本地录音 · 原声 vs 我读 A/B 波形对比'}
          </p>
          <p className="text-[11px] text-[var(--text-muted)]">
            {isTW
              ? '100% 本機處理不上傳，全瀏覽器與離線可用，聽出真實發音差距'
              : '100% 本地处理不上传，全浏览器与离线可用，一耳听出真实发音差距'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => speakText(targetText, { accent: 'en-US', rate: 0.92 })}
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-muted)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-primary)] cursor-pointer"
        >
          <Volume2 className="h-3.5 w-3.5" />
          {isTW ? '聽原聲' : '听原声'}
        </button>
      </div>

      {/* Live Waveform Bars */}
      <div className="mt-3 flex h-12 items-end justify-center gap-1 rounded-xl bg-[var(--bg-muted)] px-3 py-2" aria-hidden="true">
        {levels.map((lvl, i) => (
          <span
            key={i}
            style={{ height: `${lvl}%` }}
            className={[
              'w-1.5 rounded-full transition-all duration-75',
              recording ? 'bg-rose-500' : audioUrl ? 'bg-[var(--color-primary)]/70' : 'bg-[var(--border-strong)]/60',
            ].join(' ')}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-bold text-white cursor-pointer"
          >
            <Mic className="h-3.5 w-3.5" />
            {audioUrl
              ? isTW ? '重新錄製' : '重新录制'
              : isTW ? '錄下我的發音' : '录下我的发音'}
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-bold text-white animate-pulse cursor-pointer"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
            {isTW ? '停止錄音' : '停止录音'}
          </button>
        )}

        {audioUrl && !recording && (
          <>
            <button
              type="button"
              onClick={playOwnRecording}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--color-primary)]"
            >
              <Play className="h-3.5 w-3.5" />
              {isTW ? '只聽我讀' : '只听我读'}
            </button>
            <button
              type="button"
              onClick={playABCompare}
              disabled={abPlaying}
              className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 text-xs font-bold text-[var(--on-primary)] cursor-pointer disabled:opacity-60"
            >
              <Repeat className="h-3.5 w-3.5" />
              {abPlaying
                ? isTW ? '正在 A/B 對比…' : '正在 A/B 对比…'
                : isTW ? 'A/B 連續對比（原聲 → 我讀）' : 'A/B 连续对比（原声 → 我读）'}
            </button>
          </>
        )}
      </div>

      {errorMsg && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {errorMsg}
        </p>
      )}
    </div>
  );
}
