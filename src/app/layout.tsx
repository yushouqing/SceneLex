import type { Metadata, Viewport } from 'next';
import { AppStateProvider } from '@/context/AppStateProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { withBasePath } from '@/lib/base-path';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://scenelex.app';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1120' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SceneLex 词境 — 100% 免费皮克斯 3D 粘土全景图解英语站',
    template: '%s | SceneLex 词境',
  },
  description:
    '完全免费、免登录、无广告的皮克斯 3D 粘土全景互动图解英语学习平台。覆盖 12 大人生领域 168 主题 2,066 核心词条，配 2,369 条播客级真人语音、3 分钟心流速通、FSRS 科学记忆与离线 PWA。',
  keywords: [
    '图解英语',
    '场景记单词',
    'Visual English Dictionary',
    'SceneLex',
    '词境',
    '牛津图解词典',
    'Core 3000',
    'FSRS 记单词',
    '免费英语学习网站',
  ],
  icons: {
    icon: withBasePath('/icon.svg'),
    apple: withBasePath('/icon.svg'),
  },
  manifest: withBasePath('/manifest.webmanifest'),
  openGraph: {
    type: 'website',
    siteName: 'SceneLex 词境',
    title: 'SceneLex 词境 — 把整座英语世界做成能摸会说的 3D 粘土微缩实景',
    description:
      '12 大人生领域 × 168 互动实景主题 × 2,369 条播客级真人发音。100% 永久免费、免登录、零广告。',
    images: [
      {
        url: withBasePath('/scenes/kitchen-vocabulary.webp'),
        width: 1200,
        height: 760,
        alt: 'SceneLex 3D Polymer Clay Kitchen English Diorama',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SceneLex 词境 — 3D 粘土全景互动图解英语',
    description: '12 大领域 × 168 主题 × 2,369 条真人发音，100% 免费免登录。',
    images: [withBasePath('/scenes/kitchen-vocabulary.webp')],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Newsreader:ital,opsz,wght@0,6..72,600;0,6..72,700;1,6..72,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <AppStateProvider>
          <Navbar />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <CommandPalette />
          <MobileBottomNav />
        </AppStateProvider>
      </body>
    </html>
  );
}
