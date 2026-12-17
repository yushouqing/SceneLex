import type { Metadata } from 'next';
import { CLAY_ARTWORK_BY_SCENE_ID, CLAY_ENV_BACKDROP_BY_ID } from '@/components/illustrations/ClayArtworkMap';
import { CustomSceneStudioClient, type BackdropOption } from '@/components/studio/CustomSceneStudioClient';

export const metadata: Metadata = {
  title: '3D 粘土自定义微课工坊 · 教师/家长零后端分享 — 词境 SceneLex',
  description:
    '任选 46 幅皮克斯 3D 粘土实景底座，自由编排专属词卡，一键生成免登录、零服务器的微信扫码练习链接。',
  alternates: { canonical: '/studio' },
};

export default function StudioPage() {
  const backdrops: BackdropOption[] = [
    ...Object.entries(CLAY_ARTWORK_BY_SCENE_ID).map(([id, url]) => ({
      id,
      label: id.replace(/^unit-\d+-/, ''),
      url,
    })),
    ...Object.entries(CLAY_ENV_BACKDROP_BY_ID).map(([id, url]) => ({
      id: `env-${id}`,
      label: id,
      url,
    })),
  ];

  return <CustomSceneStudioClient backdrops={backdrops} />;
}
