import type { Metadata } from 'next';
import { buildLearningTracks } from '@/data/tracks';
import { TracksClient } from '@/components/tracks/TracksClient';

export const metadata: Metadata = {
  title: '目标学习路线包 · 出国旅游 / 外企职场 / 考试 / 雅思 / 少儿 — 词境 SceneLex',
  description:
    '按真实目标精选 5 大实景英语学习路线包（出国旅游 7 天生存、外企职场 14 天、Core 3000 考试核心、雅思学术写作与少儿启蒙），实时追踪掌握进度。',
  alternates: { canonical: '/tracks' },
};

export default function TracksPage() {
  const tracks = buildLearningTracks();
  return <TracksClient tracks={tracks} />;
}
