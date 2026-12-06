import type { Metadata } from 'next';
import { AppStateProvider } from '@/context/AppStateProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SceneLex 词境 — 100% 免费全景互动图解英语学习站',
    template: '%s | SceneLex 词境',
  },
  description:
    '完全免费、免登录、无广告的全景互动图解英语网站。覆盖 12 大领域 168 主题，融合点图发声、盲测找物、动静拼句、FSRS 科学记忆与每日一图挑战。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <AppStateProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppStateProvider>
      </body>
    </html>
  );
}
