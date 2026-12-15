'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, Compass, Brain, CalendarCheck, Volume2 } from 'lucide-react';
import { useAppState } from '@/context/AppStateProvider';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale, dueReviewIds } = useAppState();
  const isTW = locale === 'zh-TW';

  const items = [
    { href: '/', label: isTW ? '地圖' : '地图', Icon: Map },
    { href: '/tracks', label: isTW ? '路線' : '路线', Icon: Compass },
    { href: '/daily', label: isTW ? '每日' : '每日', Icon: CalendarCheck },
    { href: '/pronunciation', label: isTW ? '發音' : '发音', Icon: Volume2 },
    { href: '/review', label: isTW ? '複習' : '复习', Icon: Brain, badge: dueReviewIds.length },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5">
        {items.map(({ href, label, Icon, badge }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={[
                'relative flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold transition',
                active ? 'text-[var(--color-primary)]' : 'text-[var(--text-muted)]',
              ].join(' ')}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className="absolute top-1 right-3 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--color-accent)] px-1 font-mono-code text-[9px] font-bold text-white">
                  {badge > 99 ? '99+' : badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
