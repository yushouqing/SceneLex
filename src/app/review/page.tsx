import type { Metadata } from 'next';
import { ReviewDeckClient } from '@/components/review/ReviewDeckClient';

export const metadata: Metadata = {
  title: 'FSRS 科学复习与 Anki 词卡导出',
  description: '免登录本地 FSRS 间隔重复记忆中心，支持 JSON 进度备份与 Anki CSV 一键导出。',
};

export default function ReviewPage() {
  return <ReviewDeckClient />;
}
