import type { Metadata } from 'next';
import { PronunciationLabClient } from '@/components/pronunciation/PronunciationLabClient';

export const metadata: Metadata = {
  title: '华人发音痛点 · 最小对立体辨音实验室',
  description:
    '专治中文母语者最常混淆的 10 组英语音素（think/sink、vine/wine、light/right、sheep/ship、bed/bad），配口型指南、真人朗读与听音盲测。',
  alternates: { canonical: '/pronunciation' },
};

export default function PronunciationPage() {
  return <PronunciationLabClient />;
}
