import type { Metadata } from 'next';
import { PlacementQuizClient } from '@/components/placement/PlacementQuizClient';

export const metadata: Metadata = {
  title: '60 秒英语实景定级 & 14 天通关计划',
  description:
    '免登录 8 题实景诊断，60 秒测出你的 CEFR 等级（A1–B2）并自动定制专属 14 天 3D 粘土英语场景速通路径。',
  alternates: { canonical: '/placement' },
};

export default function PlacementPage() {
  return <PlacementQuizClient />;
}
