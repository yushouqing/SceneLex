'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, BookMarked, CalendarCheck, Languages, Moon, Sun, Map, Sparkles, Ear, Compass, Route, Orbit, Palette } from 'lucide-react';
import { useAppState } from '@/context/AppStateProvider';
import { AmbientSoundButton } from './AmbientSoundButton';

export function Navbar() {
  const pathname = usePathname();
  const { state, locale, dueReviewIds, setLocale, toggleTheme } = useAppState();

  const navItems = [
    { href: '/', label: locale === 'zh-TW' ? '全景地圖' : '全景地图', icon: Map },
    { href: '/tracks', label: locale === 'zh-TW' ? '路線包' : '路线包', icon: Route },
    { href: '/galaxy', label: locale === 'zh-TW' ? '語義星圖' : '语义星图', icon: Orbit },
    { href: '/studio', label: locale === 'zh-TW' ? '微課工坊' : '微课工坊', icon: Palette },
    { href: '/placement', label: locale === 'zh-TW' ? '60s 定級' : '60s 定级', icon: Compass },
    { href: '/pronunciation', label: locale === 'zh-TW' ? '發音辨析' : '发音辨析', icon: Ear },
    { href: '/daily', label: locale === 'zh-TW' ? '每日一圖' : '每日一图', icon: CalendarCheck },
    { href: '/review', label: locale === 'zh-TW' ? 'FSRS 複習' : 'FSRS 复习', icon: BookMarked, badge: dueReviewIds.length },
    { href: '/verbs', label: locale === 'zh-TW' ? '動詞實驗室' : '动词实验室', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] font-display text-lg font-bold text-[var(--on-primary)] shadow-sm transition group-hover:scale-105">
            S
          </span>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
              SceneLex
            </span>
            <span className="ml-1.5 rounded-md bg-[var(--color-primary-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--color-primary)]">
              {locale === 'zh-TW' ? '詞境 · 免費公益' : '词境 · 免费公益'}
            </span>
          </div>
        </Link>

        {/* Primary Nav */}
        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition',
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={[
                      'ml-0.5 rounded-full px-1.5 py-0.5 font-mono-code text-[10px] font-bold',
                      active
                        ? 'bg-[var(--on-primary)]/20 text-[var(--on-primary)]'
                        : 'bg-[var(--color-accent)] text-[var(--on-accent)]',
                    ].join(' ')}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <AmbientSoundButton />
          <div
            title={locale === 'zh-TW' ? '連續學習天數' : '连续学习天数'}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[var(--color-accent-soft)] px-2.5 font-mono-code text-xs font-bold text-[var(--color-accent)]"
          >
            <Flame className="h-4 w-4" />
            <span>{state.streakDays}</span>
          </div>

          <button
            type="button"
            onClick={() => setLocale(locale === 'zh-CN' ? 'zh-TW' : 'zh-CN')}
            aria-label="Toggle Simplified or Traditional Chinese"
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            <span>{locale === 'zh-CN' ? '简' : '繁'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--color-primary)] cursor-pointer"
          >
            {state.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
