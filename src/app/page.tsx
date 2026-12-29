import { withBasePath } from '@/lib/base-path';
import { SCENES, getAllVocab, getSceneByUnitId, getScenesByUnitId, isFlagshipScene } from '@/data/scenes';
import { UNITS } from '@/data/units';
import { HomeClient } from '@/components/atlas/HomeClient';
import type { AtlasSummaryData, AtlasUnitSummary } from '@/components/atlas/MasteryAtlasGrid';

function buildAtlasSummary(): AtlasSummaryData {
  const units: Record<string, AtlasUnitSummary> = {};
  for (const unit of UNITS) {
    const unitScenes = getScenesByUnitId(unit.id);
    const flagship = getSceneByUnitId(unit.id) ?? unitScenes[0];
    const vocabIds: string[] = [];
    const topicsBySlug: AtlasUnitSummary['topicsBySlug'] = {};
    for (const s of unitScenes) {
      const ids = s.hotspots.map((h) => h.vocab.id);
      vocabIds.push(...ids);
      topicsBySlug[s.slug] = {
        totalWords: ids.length,
        vocabIds: ids,
        isFlagship: isFlagshipScene(s.slug),
      };
    }
    units[unit.id] = {
      flagshipId: flagship.id,
      flagshipSlug: flagship.slug,
      flagshipTitleZhCN: flagship.title.zhCN,
      flagshipTitleZhTW: flagship.title.zhTW,
      totalWords: vocabIds.length,
      vocabIds,
      topicsBySlug,
    };
  }
  return {
    totalScenes: SCENES.length,
    totalVocab: getAllVocab().length,
    units,
  };
}

export default function HomePage() {
  const atlasSummary = buildAtlasSummary();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'SceneLex 词境',
      alternateName: 'SceneLex Visual English Atlas',
      description:
        '100% 免费、免登录、零广告的皮克斯 3D 粘土全景互动图解英语学习平台，覆盖 12 大领域 168 主题 2,066 核心词条与 2,369 条播客级真人发音。',
      inLanguage: ['zh-CN', 'zh-TW', 'en'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'SceneLex 词境是完全免费的吗？需要注册账号吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '100% 永久免费、零广告、无需登录注册，支持离线 PWA 与免登录二维码跨端同步进度。',
          },
        },
        {
          '@type': 'Question',
          name: 'SceneLex 包含多少场景与真人发音？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '覆盖 12 大人生领域、168 个互动实景主题、2,066 个双轨核心词汇，全部配备播客级神经真人语音与 FSRS 科学复习。',
          },
        },
      ],
    },
  ];

  return (
    <>
      <link rel="preload" as="image" href={withBasePath('/scenes/kitchen-vocabulary.webp')} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient atlasSummary={atlasSummary} />
    </>
  );
}
