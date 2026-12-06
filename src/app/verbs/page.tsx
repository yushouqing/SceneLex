import type { Metadata } from 'next';
import { VerbLabClient } from '@/components/verbs/VerbLabClient';

export const metadata: Metadata = {
  title: '互动动词变形实验室 (Verb Guide Lab)',
  description: '规则动词 4 类拼写规律与美式不规则动词三态互动点读及速刷实验室。',
};

export default function VerbsPage() {
  return <VerbLabClient />;
}
