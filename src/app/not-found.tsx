import Link from 'next/link';
import { Compass, Sparkles, Volume2, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 shadow-sm sm:p-12">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] font-mono-code text-2xl font-extrabold text-[var(--color-primary)]">
          404
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[var(--text-primary)]">
          这片英语实景还在探索地图之外
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
          你访问的链接可能已移动或拼写有误。别担心，全部 12 大人生领域、168 个 3D 粘土实景主题与 2,369 条真人发音都随时等你探索！
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-tactile inline-flex min-h-[46px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-6 text-sm font-bold text-white shadow-sm hover:brightness-105"
          >
            <Compass className="h-4 w-4" />
            返回 12 领域全景地图
          </Link>
          <Link
            href="/scenes/kitchen-vocabulary"
            className="inline-flex min-h-[46px] items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-5 text-sm font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
            去 3D 粘土厨房点读
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[var(--text-muted)]">
          <Link href="/placement" className="hover:text-[var(--color-primary)]">
            60 秒定级测试
          </Link>
          <span>·</span>
          <Link href="/pronunciation" className="inline-flex items-center gap-1 hover:text-[var(--color-primary)]">
            <Volume2 className="h-3.5 w-3.5" />
            发音痛点实验室
          </Link>
          <span>·</span>
          <Link href="/daily" className="hover:text-[var(--color-primary)]">
            今日 60 秒盲测
          </Link>
        </div>
      </div>
    </div>
  );
}
