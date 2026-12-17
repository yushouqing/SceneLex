import type { Metadata } from 'next';
import { SCENES, getAllVocab } from '@/data/scenes';
import { UNITS } from '@/data/units';
import {
  SemanticGalaxyClient,
  type GalaxyCluster,
  type GalaxyStarNode,
} from '@/components/galaxy/SemanticGalaxyClient';

export const metadata: Metadata = {
  title: '词境语义星图 · 2,066 词跨领域关联宇宙 — 词境 SceneLex',
  description:
    '交互式英语语义星图：按万能高频动词、词根词缀与 CEFR 等级探索 2,066 个实景词汇的跨场景隐形连接，点击星点发声并空降 3D 粘土主场。',
  alternates: { canonical: '/galaxy' },
};

function buildGalaxyClusters(): { clusters: GalaxyCluster[]; totalWords: number } {
  const all = getAllVocab();
  const unitNumById = new Map(UNITS.map((u) => [u.id, u.number]));
  const sceneAccentBySlug = new Map(SCENES.map((s) => [s.slug, { accent: s.accentColor, unitId: s.unitId }]));

  const toStar = (v: (typeof all)[number]): GalaxyStarNode => {
    const meta = sceneAccentBySlug.get(v.sceneSlug);
    return {
      id: v.id,
      word: v.word,
      slug: v.slug,
      ipa: v.ipa,
      zhCN: v.zhCN,
      zhTW: v.zhTW,
      exampleEn: v.example.en,
      sceneSlug: v.sceneSlug,
      sceneTitleZhCN: v.sceneTitleZhCN,
      sceneTitleZhTW: v.sceneTitleZhTW,
      unitNumber: meta ? unitNumById.get(meta.unitId) ?? 1 : 1,
      accentColor: meta?.accent ?? '#0F766E',
    };
  };

  const sample = (predicate: (v: (typeof all)[number]) => boolean, max = 16): GalaxyStarNode[] => {
    const out: GalaxyStarNode[] = [];
    const seen = new Set<string>();
    for (const v of all) {
      if (predicate(v) && !seen.has(v.word.toLowerCase())) {
        seen.add(v.word.toLowerCase());
        out.push(toStar(v));
        if (out.length >= max) break;
      }
    }
    return out;
  };

  const rawClusters: GalaxyCluster[] = [
    {
      id: 'verb-take',
      category: 'verb',
      labelEn: 'TAKE',
      labelZhCN: '万能动词 take 家族',
      labelZhTW: '萬能動詞 take 家族',
      descriptionZhCN: '跨越医疗、课堂、出行与摄影的 take 高频地道搭配。',
      descriptionZhTW: '跨越醫療、課堂、出行與攝影的 take 高頻地道搭配。',
      stars: sample((v) => /\btake\b/i.test(`${v.word} ${v.collocation}`)),
    },
    {
      id: 'verb-make',
      category: 'verb',
      labelEn: 'MAKE',
      labelZhCN: '万能动词 make 家族',
      labelZhTW: '萬能動詞 make 家族',
      descriptionZhCN: '从预约、决策到做饭，一次掌握母语者最爱的 make 语块。',
      descriptionZhTW: '從預約、決策到做飯，一次掌握母語者最愛的 make 語塊。',
      stars: sample((v) => /\bmake\b/i.test(`${v.word} ${v.collocation}`)),
    },
    {
      id: 'verb-check',
      category: 'verb',
      labelEn: 'CHECK',
      labelZhCN: '高频动词 check 家族',
      labelZhTW: '高頻動詞 check 家族',
      descriptionZhCN: '机场值机、诊所签到、账单核对与邮箱查收一网打尽。',
      descriptionZhTW: '機場報到、診所簽到、帳單核對與信箱查收一網打盡。',
      stars: sample((v) => /\bcheck\b/i.test(`${v.word} ${v.collocation}`)),
    },
    {
      id: 'verb-get',
      category: 'verb',
      labelEn: 'GET',
      labelZhCN: '万能动词 get 家族',
      labelZhTW: '萬能動詞 get 家族',
      descriptionZhCN: '北美日常口语出现率 No.1 的 get 场景表达星团。',
      descriptionZhTW: '北美日常口語出現率 No.1 的 get 場景表達星團。',
      stars: sample((v) => /\bget\b/i.test(`${v.word} ${v.collocation}`)),
    },
    {
      id: 'root-re',
      category: 'root',
      labelEn: 'RE-',
      labelZhCN: '前缀 re-（再/回）',
      labelZhTW: '前綴 re-（再/回）',
      descriptionZhCN: '用「再次/回到」一根逻辑线串起 12 领域高频长难词。',
      descriptionZhTW: '用「再次/回到」一根邏輯線串起 12 領域高頻長難詞。',
      stars: sample((v) => /^re[a-z]{4,}/i.test(v.word)),
    },
    {
      id: 'root-tion',
      category: 'root',
      labelEn: '-TION',
      labelZhCN: '名词后缀 -tion',
      labelZhTW: '名詞後綴 -tion',
      descriptionZhCN: '学术、职场与公共事务最核心的名词构词家族。',
      descriptionZhTW: '學術、職場與公共事務最核心的名詞構詞家族。',
      stars: sample((v) => /tion\b/i.test(v.word)),
    },
    {
      id: 'root-er',
      category: 'root',
      labelEn: '-ER / -OR',
      labelZhCN: '器具与职业 -er/-or',
      labelZhTW: '器具與職業 -er/-or',
      descriptionZhCN: '厨房电器、办公设备与各类职业人物的构词密码。',
      descriptionZhTW: '廚房電器、辦公設備與各類職業人物的構詞密碼。',
      stars: sample((v) => /[a-z]{4,}(er|or)\b/i.test(v.word)),
    },
    {
      id: 'cefr-awl',
      category: 'cefr',
      labelEn: 'AWL 🎓',
      labelZhCN: '学术核心词 AWL',
      labelZhTW: '學術核心詞 AWL',
      descriptionZhCN: '雅思、托福与全英文大学课程高频学术词星图。',
      descriptionZhTW: '雅思、托福與全英文大學課程高頻學術詞星圖。',
      stars: sample((v) => v.tags.includes('awl')),
    },
    {
      id: 'cefr-b2',
      category: 'cefr',
      labelEn: 'CEFR B2',
      labelZhCN: '高阶流利 B2 词群',
      labelZhTW: '高階流利 B2 詞群',
      descriptionZhCN: '突破中级瓶颈、迈向职场与海外独立生活的关键跃迁词。',
      descriptionZhTW: '突破中級瓶頸、邁向職場與海外獨立生活的關鍵躍遷詞。',
      stars: sample((v) => v.tags.includes('B2')),
    },
  ];

  const clusters = rawClusters.filter((c) => c.stars.length >= 4);

  return { clusters, totalWords: all.length };
}

export default function GalaxyPage() {
  const { clusters, totalWords } = buildGalaxyClusters();
  return <SemanticGalaxyClient clusters={clusters} totalWords={totalWords} />;
}
