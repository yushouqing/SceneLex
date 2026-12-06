import type { Metadata } from 'next';
import { DailyChallengeClient } from '@/components/daily/DailyChallengeClient';

export const metadata: Metadata = {
  title: '每日一图盲测挑战 (Daily Scene Challenge)',
  description: '全球每日同一张图解英语盲测挑战，免登录 60 秒自测生活英语盲区并生成分享战绩卡。',
};

export default function DailyPage() {
  return <DailyChallengeClient />;
}
