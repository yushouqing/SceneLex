import { SCENES, isFlagshipScene } from '@/data/scenes';

export interface TrackSceneItem {
  slug: string;
  topicCode: string;
  titleEn: string;
  titleZhCN: string;
  titleZhTW: string;
  vocabIds: string[];
  accentColor: string;
}

export interface LearningTrack {
  id: string;
  emoji: string;
  badge: string;
  titleZhCN: string;
  titleZhTW: string;
  titleEn: string;
  descriptionZhCN: string;
  descriptionZhTW: string;
  durationZhCN: string;
  durationZhTW: string;
  accentColor: string;
  scenes: TrackSceneItem[];
}

function pickScenes(predicate: (s: (typeof SCENES)[number]) => boolean, maxCount = 12): TrackSceneItem[] {
  return SCENES.filter(predicate)
    .slice(0, maxCount)
    .map((s) => ({
      slug: s.slug,
      topicCode: s.topicCode,
      titleEn: s.title.en,
      titleZhCN: s.title.zhCN,
      titleZhTW: s.title.zhTW,
      vocabIds: s.hotspots.map((h) => h.vocab.id),
      accentColor: s.accentColor,
    }));
}

export function buildLearningTracks(): LearningTrack[] {
  return [
    {
      id: 'travel-survival',
      emoji: '✈️',
      badge: '7-Day Survival',
      titleZhCN: '出国旅游 7 天生存实战包',
      titleZhTW: '出國旅遊 7 天生存實戰包',
      titleEn: '7-Day Global Travel Survival Pack',
      descriptionZhCN: '精选机场值机、过海关、咖啡点餐、问路买票、酒店住宿与紧急就医 10 大刚需实景，落地即开口。',
      descriptionZhTW: '精選機場報到、過海關、咖啡點餐、問路買票、飯店住宿與緊急就醫 10 大剛需實景，落地即開口。',
      durationZhCN: '每天 10 分钟 · 7 天通关',
      durationZhTW: '每天 10 分鐘 · 7 天通關',
      accentColor: '#0284C7',
      scenes: pickScenes(
        (s) =>
          s.slug === 'airport-travel-hub' ||
          s.slug === 'coffee-shop-menu' ||
          s.slug === 'health-insurance-clinic' ||
          s.slug === 'community-cyber-safety' ||
          s.topicCode.startsWith('8.') ||
          s.topicCode === '1.1' ||
          s.topicCode === '4.11' ||
          s.topicCode === '4.13',
        10
      ),
    },
    {
      id: 'workplace-pro',
      emoji: '💼',
      badge: 'Career & Office',
      titleZhCN: '外企求职与职场 14 天实战包',
      titleZhTW: '外商求職與職場 14 天實戰包',
      titleEn: '14-Day Global Workplace & Interview Track',
      descriptionZhCN: '打通英文简历、STAR 面试、薪资谈判、IT 远程协作、会议汇报与职业安全沟通全流程。',
      descriptionZhTW: '打通英文履歷、STAR 面試、薪資談判、IT 遠距協作、會議簡報與職場安全溝通全流程。',
      durationZhCN: '每天 12 分钟 · 14 天通关',
      durationZhTW: '每天 12 分鐘 · 14 天通關',
      accentColor: '#4F46E5',
      scenes: pickScenes(
        (s) => s.topicCode.startsWith('9.') || s.topicCode.startsWith('10.'),
        12
      ),
    },
    {
      id: 'exam-core3000',
      emoji: '🎓',
      badge: 'Core 3000 · A2–B2',
      titleZhCN: '中高考 / 四六级核心高频词包',
      titleZhTW: '升學 / 多益 / 全民英檢核心高頻包',
      titleEn: 'Core 3000 & CEFR A2–B2 Exam Track',
      descriptionZhCN: '围绕 12 大核心生活王牌全景与高频 Core 3000 词汇，用 3D 粘土空间图像彻底消灭抽象背词遗忘。',
      descriptionZhTW: '圍繞 12 大核心生活王牌全景與高頻 Core 3000 詞彙，用 3D 粘土空間圖像徹底消滅抽象背詞遺忘。',
      durationZhCN: '12 大王牌全景 · 190+ 黄金词',
      durationZhTW: '12 大王牌全景 · 190+ 黃金詞',
      accentColor: '#0F766E',
      scenes: pickScenes((s) => isFlagshipScene(s.slug), 12),
    },
    {
      id: 'academic-ielts',
      emoji: '📚',
      badge: 'IELTS / TOEFL / AWL',
      titleZhCN: '雅思 / 托福 / 留学学术写作包',
      titleZhTW: '雅思 / 托福 / 留學學術寫作包',
      titleEn: 'Academic Research & IELTS/TOEFL Track',
      descriptionZhCN: '聚焦大学课堂、论文引用、实验假设、数据分析、自然科学与社会人文高频学术词（AWL）。',
      descriptionZhTW: '聚焦大學課堂、論文引用、實驗假設、數據分析、自然科學與社會人文高頻學術詞（AWL）。',
      durationZhCN: '12 个学术实景 · 强化 AWL 词族',
      durationZhTW: '12 個學術實景 · 強化 AWL 詞族',
      accentColor: '#7C3AED',
      scenes: pickScenes(
        (s) => s.topicCode.startsWith('11.') || s.slug === 'classroom-everyday',
        12
      ),
    },
    {
      id: 'kids-a1',
      emoji: '🧒',
      badge: 'A1 Visual Starter',
      titleZhCN: '少儿与零基础启蒙具象词包',
      titleZhTW: '少兒與零基礎啟蒙具象詞包',
      titleEn: 'A1 Everyday Visual Starter Pack',
      descriptionZhCN: '精选厨房、水果、衣物、居家日常、公园运动等 100% 看得见摸得着的具象实景，零压力建立英语母语直觉。',
      descriptionZhTW: '精選廚房、水果、衣物、居家日常、公園運動等 100% 看得見摸得著的具象實景，零壓力建立母語直覺。',
      durationZhCN: '10 大趣味生活场景 · 适合亲子共学',
      durationZhTW: '10 大趣味生活場景 · 適合親子共學',
      accentColor: '#EA580C',
      scenes: pickScenes(
        (s) =>
          s.slug === 'kitchen-vocabulary' ||
          s.slug === 'fruit-market' ||
          s.slug === 'wardrobe-clothing-care' ||
          s.slug === 'recreation-sports-hobbies' ||
          s.slug === 'daily-routines-feelings' ||
          s.topicCode.startsWith('3.') ||
          s.topicCode.startsWith('12.'),
        10
      ),
    },
  ];
}
