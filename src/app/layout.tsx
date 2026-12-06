import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SceneLex 词境 — 全景互动图解英语学习站',
  description:
    '100% 免费、免登录的全景互动图解英语学习网站。12 大生活/职场/学术领域、双轨名动词交互场景、遮词找物、FSRS 科学记忆与每日一图挑战。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
