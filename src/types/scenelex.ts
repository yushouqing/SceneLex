export type Locale = 'zh-CN' | 'zh-TW';

export interface BilingualText {
  en: string;
  zhCN: string;
  zhTW: string;
}

export type VocabKind = 'object' | 'action';

export type VocabTag = 'core3000' | 'awl' | 'A1' | 'A2' | 'B1' | 'B2';

export interface VocabItem {
  id: string;
  slug: string;
  word: string;
  ipa: string;
  zhCN: string;
  zhTW: string;
  kind: VocabKind;
  partOfSpeech: string;
  tags: VocabTag[];
  collocation: string;
  example: BilingualText;
  note?: BilingualText;
}

export interface Hotspot {
  id: string;
  badge: string;
  kind: VocabKind;
  /** Percentage coordinates in the 1200x760 SVG viewBox: x, y, w, h */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Badge anchor point in SVG viewBox coordinates (0..1200, 0..760) */
  badgeX: number;
  badgeY: number;
  vocab: VocabItem;
}

export interface GrammarExercise {
  id: string;
  prompt: BilingualText;
  sentenceBefore: string;
  sentenceAfter: string;
  options: string[];
  answer: string;
  explanation: BilingualText;
}

export interface DialogueTurn {
  speaker: string;
  role: 'npc' | 'learner';
  text: string;
  zhCN: string;
  zhTW: string;
  choices?: Array<{
    text: string;
    zhCN: string;
    zhTW: string;
    feedback: BilingualText;
    isBest: boolean;
  }>;
}

export interface SceneDialogue {
  id: string;
  title: BilingualText;
  setting: BilingualText;
  turns: DialogueTurn[];
}

export interface SceneStory {
  title: BilingualText;
  preQuestions: BilingualText[];
  paragraphs: Array<{
    en: string;
    zhCN: string;
    zhTW: string;
    highlightWords: string[];
  }>;
  postQuestions: BilingualText[];
}

export interface SceneData {
  id: string;
  slug: string;
  unitId: string;
  topicCode: string;
  title: BilingualText;
  subtitle: BilingualText;
  accentColor: string;
  hotspots: Hotspot[];
  moreVocabulary: Array<{
    term: string;
    definition: BilingualText;
  }>;
  grammarTip: {
    title: BilingualText;
    rules: BilingualText[];
  };
  grammarExercises: GrammarExercise[];
  story: SceneStory;
  dialogues: SceneDialogue[];
  roleplayPrompt: string;
}

export interface TopicMeta {
  code: string;
  en: string;
  zhCN: string;
  zhTW: string;
  isStory?: boolean;
  liveSceneSlug?: string;
}

export interface UnitMeta {
  id: string;
  number: number;
  en: string;
  zhCN: string;
  zhTW: string;
  color: string;
  icon: string;
  summary: BilingualText;
  topics: TopicMeta[];
}

export interface VerbEntry {
  base: string;
  past: string;
  participle: string;
  zhCN: string;
  zhTW: string;
  kind: 'regular' | 'irregular';
  pattern?: 1 | 2 | 3 | 4;
  example: string;
}

export interface StoredCard {
  vocabId: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export interface DailyRecord {
  date: string;
  sceneSlug: string;
  results: boolean[];
  score: number;
  total: number;
}

export type StudyTrack = 'all' | 'k12' | 'exam' | 'abroad';

export interface MistakeEntry {
  count: number;
  lastMissed: string;
}

export interface UserState {
  version: 1;
  locale: Locale;
  theme: 'light' | 'dark';
  streakDays: number;
  lastActiveDate: string | null;
  masteredWordIds: string[];
  cards: Record<string, StoredCard>;
  dailyRecords: Record<string, DailyRecord>;
  studyTrack?: StudyTrack;
  soundEnabled?: boolean;
  mistakes?: Record<string, MistakeEntry>;
}

export interface DailyChallengeData {
  date: string;
  challengeNumber: number;
  scene: SceneData;
  items: Hotspot[];
}
