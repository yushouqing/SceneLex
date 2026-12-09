'use client';

import Link from 'next/link';
import { useAppState } from '@/context/AppStateProvider';

export function Footer() {
  const { locale } = useAppState();
  const isTW = locale === 'zh-TW';

  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[var(--text-primary)]">
            SceneLex {isTW ? '詞境 — 12 大人生領域免費公益全景圖解英語站' : '词境 — 12 大人生领域免费公益全景图解英语站'}
          </p>
          <p className="mt-1">
            {isTW
              ? '無廣告 · 免登入 · 12 大領域原創可互動矢量場景 · 學習紀錄保存在本機瀏覽器。'
              : '无广告 · 免登录 · 12 大领域原创可交互矢量场景 · 学习进度 100% 保存在本地浏览器。'}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-medium">
          <Link href="/units/everyday-language" className="hover:text-[var(--color-primary)]">
            Unit 1 {isTW ? '日常' : '日常'}
          </Link>
          <Link href="/scenes/airport-travel-hub" className="hover:text-[var(--color-primary)]">
            Unit 8 {isTW ? '機場出行' : '机场出行'}
          </Link>
          <Link href="/scenes/job-interview-soft-skills" className="hover:text-[var(--color-primary)]">
            Unit 9 {isTW ? '求職面試' : '求职面试'}
          </Link>
          <Link href="/scenes/academic-writing-research" className="hover:text-[var(--color-primary)]">
            Unit 11 {isTW ? '學術寫作' : '学术写作'}
          </Link>
          <Link href="/placement" className="hover:text-[var(--color-primary)]">
            {isTW ? '60 秒定級' : '60 秒定级'}
          </Link>
          <Link href="/pronunciation" className="hover:text-[var(--color-primary)]">
            {isTW ? '發音痛點實驗室' : '发音痛点实验室'}
          </Link>
          <Link href="/daily" className="hover:text-[var(--color-primary)]">
            {isTW ? '每日一圖' : '每日一图'}
          </Link>
          <Link href="/verbs" className="hover:text-[var(--color-primary)]">
            {isTW ? '動詞實驗室' : '动词实验室'}
          </Link>
          <Link href="/review" className="hover:text-[var(--color-primary)]">
            {isTW ? '複習與 Anki 匯出' : '复习与 Anki 导出'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
