'use client';

import Link from 'next/link';
import { RotateCcw, Compass } from 'lucide-react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 shadow-sm">
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          页面加载遇到一点小波折
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          你的学习记录安全保存在本地浏览器中不会丢失，点击下方即可立即恢复。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-5 text-sm font-bold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            重新加载本页
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-5 text-sm font-bold text-[var(--text-primary)]"
          >
            <Compass className="h-4 w-4" />
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
