import type { MetadataRoute } from 'next';
import { withBasePath } from '@/lib/base-path';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SceneLex 词境 — 3D 粘土全景互动图解英语',
    short_name: 'SceneLex 词境',
    description:
      '100% 免费、免登录、支持离线的皮克斯 3D 粘土全景图解英语学习站，含 168 实景主题与 2,369 条真人发音。',
    start_url: withBasePath('/') || '/',
    display: 'standalone',
    background_color: '#FAF8F4',
    theme_color: '#0F766E',
    icons: [
      {
        src: withBasePath('/icon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
