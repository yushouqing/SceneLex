import type { BilingualText, GrammarExercise, SceneDialogue, SceneStory, VocabTag } from '@/types/scenelex';
import type { TopicCurriculum, TopicVocabDraft, VisualMotif } from './types';

export type VocabTuple = [
  word: string,
  ipa: string,
  zhCN: string,
  zhTW: string,
  partOfSpeech: string,
  tags: VocabTag[],
  collocation: string,
  exEn: string,
  exCN: string,
  exTW: string,
  motif: VisualMotif,
];

export type MoreTuple = [term: string, en: string, zhCN: string, zhTW: string];

export type ExerciseTuple = [
  promptEn: string,
  promptCN: string,
  promptTW: string,
  before: string,
  after: string,
  options: [string, string, string],
  answer: string,
  expEn: string,
  expCN: string,
  expTW: string,
];

export interface CompactTopicSpec {
  code: string;
  unitId: string;
  slug: string;
  title: [en: string, zhCN: string, zhTW: string];
  subtitle: [en: string, zhCN: string, zhTW: string];
  objects: VocabTuple[];
  actions: VocabTuple[];
  more: MoreTuple[];
  grammarTitle: [en: string, zhCN: string, zhTW: string];
  grammarRules: Array<[en: string, zhCN: string, zhTW: string]>;
  exercises: ExerciseTuple[];
  story: {
    title: [en: string, zhCN: string, zhTW: string];
    preQ: [en: string, zhCN: string, zhTW: string];
    p1: [en: string, zhCN: string, zhTW: string, words: string[]];
    p2: [en: string, zhCN: string, zhTW: string, words: string[]];
    postQ: [en: string, zhCN: string, zhTW: string];
  };
  dialogue: {
    title: [en: string, zhCN: string, zhTW: string];
    setting: [en: string, zhCN: string, zhTW: string];
    npc: string;
    npcLine: [en: string, zhCN: string, zhTW: string];
    prompt: [en: string, zhCN: string, zhTW: string];
    best: [text: string, zhCN: string, zhTW: string, fbEn: string, fbCN: string, fbTW: string];
    alt: [text: string, zhCN: string, zhTW: string, fbEn: string, fbCN: string, fbTW: string];
  };
}

function toBi(t: [string, string, string]): BilingualText {
  return { en: t[0], zhCN: t[1], zhTW: t[2] };
}

function toVocab(t: VocabTuple): TopicVocabDraft {
  return {
    word: t[0],
    ipa: t[1],
    zhCN: t[2],
    zhTW: t[3],
    partOfSpeech: t[4],
    tags: t[5],
    collocation: t[6],
    example: { en: t[7], zhCN: t[8], zhTW: t[9] },
    motif: t[10],
  };
}

export function compileTopic(spec: CompactTopicSpec): TopicCurriculum {
  const codeKey = spec.code.replace(/\./g, '-');
  const objects = spec.objects.map(toVocab);
  const actions = spec.actions.map(toVocab);
  const keyWords = [...objects.slice(0, 5), ...actions.slice(0, 3)].map((i) => i.word).join(', ');

  const grammarExercises: GrammarExercise[] = spec.exercises.map((e, i) => ({
    id: `t${codeKey}-ex-${i + 1}`,
    prompt: { en: e[0], zhCN: e[1], zhTW: e[2] },
    sentenceBefore: e[3],
    sentenceAfter: e[4],
    options: [...e[5]],
    answer: e[6],
    explanation: { en: e[7], zhCN: e[8], zhTW: e[9] },
  }));

  const storyObj: SceneStory = {
    title: toBi(spec.story.title),
    preQuestions: [toBi(spec.story.preQ)],
    paragraphs: [
      { en: spec.story.p1[0], zhCN: spec.story.p1[1], zhTW: spec.story.p1[2], highlightWords: spec.story.p1[3] },
      { en: spec.story.p2[0], zhCN: spec.story.p2[1], zhTW: spec.story.p2[2], highlightWords: spec.story.p2[3] },
    ],
    postQuestions: [toBi(spec.story.postQ)],
  };

  const dlg: SceneDialogue = {
    id: `t${codeKey}-dlg-1`,
    title: toBi(spec.dialogue.title),
    setting: toBi(spec.dialogue.setting),
    turns: [
      {
        speaker: spec.dialogue.npc,
        role: 'npc',
        text: spec.dialogue.npcLine[0],
        zhCN: spec.dialogue.npcLine[1],
        zhTW: spec.dialogue.npcLine[2],
      },
      {
        speaker: 'You',
        role: 'learner',
        text: spec.dialogue.prompt[0],
        zhCN: spec.dialogue.prompt[1],
        zhTW: spec.dialogue.prompt[2],
        choices: [
          {
            text: spec.dialogue.best[0],
            zhCN: spec.dialogue.best[1],
            zhTW: spec.dialogue.best[2],
            feedback: { en: spec.dialogue.best[3], zhCN: spec.dialogue.best[4], zhTW: spec.dialogue.best[5] },
            isBest: true,
          },
          {
            text: spec.dialogue.alt[0],
            zhCN: spec.dialogue.alt[1],
            zhTW: spec.dialogue.alt[2],
            feedback: { en: spec.dialogue.alt[3], zhCN: spec.dialogue.alt[4], zhTW: spec.dialogue.alt[5] },
            isBest: false,
          },
        ],
      },
    ],
  };

  return {
    code: spec.code,
    unitId: spec.unitId,
    slug: spec.slug,
    title: toBi(spec.title),
    subtitle: toBi(spec.subtitle),
    objects,
    actions,
    moreVocabulary: spec.more.map((m) => ({
      term: m[0],
      definition: { en: m[1], zhCN: m[2], zhTW: m[3] },
    })),
    grammarTip: {
      title: toBi(spec.grammarTitle),
      rules: spec.grammarRules.map(toBi),
    },
    grammarExercises,
    story: storyObj,
    dialogues: [dlg],
    roleplayPrompt: `Act as a friendly native English partner in a "${spec.title[0]}" scenario. Practice a 5-turn conversation with me using: ${keyWords}. Gently coach my phrasing after each turn.`,
  };
}

/**
 * Concise strongly-typed topic spec that keeps 100% hand-authored vocabulary,
 * grammar tips, bilingual stories, and dialogues while auto-constructing 2
 * contextual fill-in-the-blank exercises directly from the topic's own authentic
 * example sentences (plus 1 bespoke grammar drill).
 */
export interface SeedTopicSpec {
  code: string;
  unitId: string;
  slug: string;
  title: [en: string, zhCN: string, zhTW: string];
  subtitle: [en: string, zhCN: string, zhTW: string];
  objects: VocabTuple[];
  actions: VocabTuple[];
  more: MoreTuple[];
  grammarTitle: [en: string, zhCN: string, zhTW: string];
  grammarRules: Array<[en: string, zhCN: string, zhTW: string]>;
  grammarDrill: ExerciseTuple;
  storyTitle: [en: string, zhCN: string, zhTW: string];
  storyP1: [en: string, zhCN: string, zhTW: string];
  storyP2: [en: string, zhCN: string, zhTW: string];
  dialogueNpc: string;
  dialogueNpcLine: [en: string, zhCN: string, zhTW: string];
  dialogueBest: [text: string, zhCN: string, zhTW: string, fbCN: string, fbTW: string];
  dialogueAlt: [text: string, zhCN: string, zhTW: string, fbCN: string, fbTW: string];
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildContextExercise(
  id: string,
  target: TopicVocabDraft,
  distractors: [string, string]
): GrammarExercise {
  const re = new RegExp(`\\b${escapeRegExp(target.word)}\\b`, 'i');
  const match = target.example.en.match(re);
  let before: string;
  let after: string;
  let answer = target.word;
  if (match && match.index !== undefined) {
    before = target.example.en.slice(0, match.index);
    after = target.example.en.slice(match.index + match[0].length);
    answer = match[0];
  } else {
    before = `In this scene, you can say: “`;
    after = `” (${target.collocation}).`;
  }
  const options = [answer, distractors[0], distractors[1]];
  return {
    id,
    prompt: {
      en: `Choose the best word/phrase for “${target.zhCN}”.`,
      zhCN: `根据语境选出表示「${target.zhCN}」的最佳表达：`,
      zhTW: `根據語境選出表示「${target.zhTW}」的最佳表達：`,
    },
    sentenceBefore: before,
    sentenceAfter: after,
    options,
    answer,
    explanation: {
      en: `"${target.word}" (${target.ipa}) means ${target.zhCN} — e.g. ${target.collocation}.`,
      zhCN: `「${target.word}」(${target.ipa}) 意为“${target.zhCN}”，常见搭配：${target.collocation}。`,
      zhTW: `「${target.word}」(${target.ipa}) 意為「${target.zhTW}」，常見搭配：${target.collocation}。`,
    },
  };
}

function findMentionedWords(text: string, pool: TopicVocabDraft[]): string[] {
  const lower = text.toLowerCase();
  const hits: string[] = [];
  for (const item of pool) {
    if (lower.includes(item.word.toLowerCase())) {
      hits.push(item.word);
    }
  }
  return hits.length > 0 ? hits : pool.slice(0, 3).map((i) => i.word);
}

export function seedTopic(spec: SeedTopicSpec): TopicCurriculum {
  const codeKey = spec.code.replace(/\./g, '-');
  const objects = spec.objects.map(toVocab);
  const actions = spec.actions.map(toVocab);
  const allPool = [...objects, ...actions];
  const keyWords = [...objects.slice(0, 5), ...actions.slice(0, 3)].map((i) => i.word).join(', ');

  const d = spec.grammarDrill;
  const ex1: GrammarExercise = {
    id: `t${codeKey}-ex-1`,
    prompt: { en: d[0], zhCN: d[1], zhTW: d[2] },
    sentenceBefore: d[3],
    sentenceAfter: d[4],
    options: [...d[5]],
    answer: d[6],
    explanation: { en: d[7], zhCN: d[8], zhTW: d[9] },
  };
  const ex2 = buildContextExercise(`t${codeKey}-ex-2`, objects[0], [objects[3]?.word ?? 'option', objects[6]?.word ?? 'other']);
  const ex3 = buildContextExercise(`t${codeKey}-ex-3`, actions[0], [actions[2]?.word ?? 'wait', actions[3]?.word ?? 'leave']);

  return {
    code: spec.code,
    unitId: spec.unitId,
    slug: spec.slug,
    title: toBi(spec.title),
    subtitle: toBi(spec.subtitle),
    objects,
    actions,
    moreVocabulary: spec.more.map((m) => ({
      term: m[0],
      definition: { en: m[1], zhCN: m[2], zhTW: m[3] },
    })),
    grammarTip: {
      title: toBi(spec.grammarTitle),
      rules: spec.grammarRules.map(toBi),
    },
    grammarExercises: [ex1, ex2, ex3],
    story: {
      title: toBi(spec.storyTitle),
      preQuestions: [
        {
          en: `Before reading: which 2–3 words from "${spec.title[0]}" do you already use in daily life?`,
          zhCN: `读前热身：在「${spec.title[1]}」主题里，你最常在生活中用到哪 2–3 个英文词？`,
          zhTW: `讀前暖身：在「${spec.title[2]}」主題裡，你最常在生活中用到哪 2–3 個英文詞？`,
        },
      ],
      paragraphs: [
        {
          en: spec.storyP1[0],
          zhCN: spec.storyP1[1],
          zhTW: spec.storyP1[2],
          highlightWords: findMentionedWords(spec.storyP1[0], allPool),
        },
        {
          en: spec.storyP2[0],
          zhCN: spec.storyP2[1],
          zhTW: spec.storyP2[2],
          highlightWords: findMentionedWords(spec.storyP2[0], allPool),
        },
      ],
      postQuestions: [
        {
          en: `Try retelling one sentence from this "${spec.title[0]}" story aloud using your own example!`,
          zhCN: `读后输出：试着用自己的经历，把故事里最实用的一句话大声复述出来！`,
          zhTW: `讀後輸出：試著結合自身經驗，把故事裡最實用的一句話大聲複述出來！`,
        },
      ],
    },
    dialogues: [
      {
        id: `t${codeKey}-dlg-1`,
        title: {
          en: `Real-Life Practice: ${spec.title[0]}`,
          zhCN: `情景实战对话：${spec.title[1]}`,
          zhTW: `情境實戰對話：${spec.title[2]}`,
        },
        setting: {
          en: `Practice a practical real-world exchange on "${spec.title[0]}".`,
          zhCN: `在「${spec.title[1]}」真实场景中练习地道英语回应。`,
          zhTW: `在「${spec.title[2]}」真實情境中練習道地英文回應。`,
        },
        turns: [
          {
            speaker: spec.dialogueNpc,
            role: 'npc',
            text: spec.dialogueNpcLine[0],
            zhCN: spec.dialogueNpcLine[1],
            zhTW: spec.dialogueNpcLine[2],
          },
          {
            speaker: 'You',
            role: 'learner',
            text: 'Choose the most natural, accurate response:',
            zhCN: '选择最地道、礼貌且准确的英语回应：',
            zhTW: '選擇最道地、禮貌且準確的英文回應：',
            choices: [
              {
                text: spec.dialogueBest[0],
                zhCN: spec.dialogueBest[1],
                zhTW: spec.dialogueBest[2],
                feedback: {
                  en: 'Natural, idiomatic, and right on target!',
                  zhCN: spec.dialogueBest[3],
                  zhTW: spec.dialogueBest[4],
                },
                isBest: true,
              },
              {
                text: spec.dialogueAlt[0],
                zhCN: spec.dialogueAlt[1],
                zhTW: spec.dialogueAlt[2],
                feedback: {
                  en: 'Understandable, but try using the topic’s natural collocations for smoother English.',
                  zhCN: spec.dialogueAlt[3],
                  zhTW: spec.dialogueAlt[4],
                },
                isBest: false,
              },
            ],
          },
        ],
      },
    ],
    roleplayPrompt: `Act as a friendly native English partner in a "${spec.title[0]}" scenario. Practice a 5-turn conversation with me using: ${keyWords}. Gently coach my phrasing after each turn.`,
  };
}
