'use client';

import Link from 'next/link';
import { useAppState } from '@/context/AppStateProvider';

export function Footer() {
  const { locale } = useAppState();
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[var(--text-primary)]">
            SceneLex {locale === 'zh-TW' ? '詞境 — 100% 免費公益全景圖解英語站' : '词境 — 100% 免费公益全景图解英语站'}
          </p>
          <p className="mt-1">
            {locale === 'zh-TW'
              ? '無廣告 · 免登入 · 原創可互動矢量場景 · 學習紀錄保存在本機瀏覽器。'
              : '无广告 · 免登录 · 原创可交互矢量场景 · 学习进度 100% 保存在本地浏览器。'}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-medium">
          <Link href="/scenes/kitchen-vocabulary" className="hover:text-[var(--color-primary)]">
            A Kitchen
          </Link>
          <Link href="/scenes/coffee-shop-menu" className="hover:text-[var(--color-primary)]">
            Coffee Shop
          </Link>
          <Link href="/scenes/health-insurance-clinic" className="hover:text-[var(--color-primary)]">
            Health Insurance
          </Link>
          <Link href="/daily" className="hover:text-[var(--color-primary)]">
            {locale === 'zh-TW' ? '每日一圖' : '每日一图'}
          </Link>
          <Link href="/review" className="hover:text-[var(--color-primary)]">
            {locale === 'zh-TW' ? '備份與 Anki 匯出' : '备份与 Anki 导出'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
