import type { DailyChallengeData, Locale, SceneData } from '@/types/scenelex';

const EPOCH_MS = Date.UTC(2026, 0, 1);

export function getTodayDateString(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDailyChallenge(
  dateStr: string,
  scenes: SceneData[],
  count: number = 10
): DailyChallengeData {
  if (scenes.length === 0) {
    throw new Error('At least one scene is required for daily challenge');
  }

  const parsedMs = Date.parse(`${dateStr}T00:00:00Z`);
  const dayOffset = Number.isFinite(parsedMs)
    ? Math.max(1, Math.floor((parsedMs - EPOCH_MS) / (24 * 60 * 60 * 1000)) + 1)
    : 1;

  const seed = hashString(`scenelex-daily-${dateStr}`);
  const rng = mulberry32(seed);
  const sceneIndex = (dayOffset - 1) % scenes.length;
  const scene = scenes[sceneIndex];

  const pool = [...scene.hotspots];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const clampedCount = Math.max(0, Math.min(count, pool.length));
  return {
    date: dateStr,
    challengeNumber: dayOffset,
    scene,
    items: pool.slice(0, clampedCount),
  };
}

export function formatDailyShareCard(
  challenge: DailyChallengeData,
  results: boolean[],
  locale: Locale
): string {
  const squares = results.map((ok) => (ok ? '🟩' : '🟥')).join('');
  const score = results.filter(Boolean).length;
  const total = results.length;
  const sceneTitle = locale === 'zh-TW' ? challenge.scene.title.zhTW : challenge.scene.title.zhCN;

  if (locale === 'zh-TW') {
    return [
      `🗺️ SceneLex 每日一圖挑戰 #${challenge.challengeNumber} · ${sceneTitle}`,
      `${squares}  ${score}/${total}`,
      score === total
        ? '全圖無盲區！這張場景裡的英文詞彙我全拿下 ✨'
        : '原來每天身邊的英文單字，竟然還有這麼多盲區！來測測你能答對幾個？',
      '#SceneLex #圖解英語',
    ].join('\n');
  }

  return [
    `🗺️ SceneLex 每日一图挑战 #${challenge.challengeNumber} · ${sceneTitle}`,
    `${squares}  ${score}/${total}`,
    score === total
      ? '全图无盲区！这张场景里的英语词汇我全拿下 ✨'
      : '原来每天身边的英语单词，竟然还有这么多盲区！来测测你能答对几个？',
    '#SceneLex #图解英语',
  ].join('\n');
}
