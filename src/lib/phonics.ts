/**
 * Natural Phonics & Syllable-Stress helper for Chinese learners of English.
 * Breaks multi-syllable words into clean readable syllable chunks and detects
 * the primary stressed syllable from IPA (`ˈ`) when available.
 */

export interface SyllableChunk {
  text: string;
  stressed: boolean;
}

export interface PhonicsBreakdown {
  /** Clean syllable segments for the primary English word */
  chunks: SyllableChunk[];
  /** Number of syllables */
  syllableCount: number;
  /** Optional concise mnemonic/spelling hook */
  tip?: { zhCN: string; zhTW: string };
}

const SPECIAL_TIPS: Array<[RegExp, { zhCN: string; zhTW: string }]> = [
  [/\bdesert\b/i, { zhCN: '助记：desert 1 个 s 像干渴沙漠，dessert 2 个 s 像甜点想再来一份', zhTW: '助記：desert 1 個 s 像乾渴沙漠，dessert 2 個 s 像甜點想再來一份' }],
  [/\bbouquet\b/i, { zhCN: '发音秘诀：法语借词，末尾 t 完全静音，读 /buˈkeɪ/', zhTW: '發音秘訣：法語借詞，末尾 t 完全靜音，讀 /buˈkeɪ/' }],
  [/\bgenre\b/i, { zhCN: '发音秘诀：法语借词，读 /ˈʒɑːnrə/，重音在首音节', zhTW: '發音秘訣：法語借詞，讀 /ˈʒɑːnrə/，重音在首音節' }],
  [/\bphotosynthesis\b/i, { zhCN: '词根记忆：photo(光) + syn(合) + thesis(放) = 光合作用', zhTW: '詞根記憶：photo(光) + syn(合) + thesis(放) = 光合作用' }],
  [/\bthermometer\b/i, { zhCN: '词根记忆：thermo(热/温) + meter(测量仪) = 体温计', zhTW: '詞根記憶：thermo(熱/溫) + meter(測量儀) = 體溫計' }],
  [/\bmicroscope\b/i, { zhCN: '词根记忆：micro(微) + scope(看) = 显微镜', zhTW: '詞根記憶：micro(微) + scope(看) = 顯微鏡' }],
  [/\btelescope\b/i, { zhCN: '词根记忆：tele(远) + scope(看) = 望远镜', zhTW: '詞根記憶：tele(遠) + scope(看) = 望遠鏡' }],
  [/\bdeductible\b/i, { zhCN: '词根记忆：de(向下) + duct(引导) = 医保起付免赔额', zhTW: '詞根記憶：de(向下) + duct(引導) = 醫保自付額' }],
  [/\bprerequisite\b/i, { zhCN: '词根记忆：pre(预先) + requisite(必需) = 先修课程', zhTW: '詞根記憶：pre(預先) + requisite(必需) = 先修課程' }],
  [/\breceipt\b/i, { zhCN: '拼读陷阱：字母 p 完全不发音，读 /rɪˈsiːt/', zhTW: '拼讀陷阱：字母 p 完全不發音，讀 /rɪˈsiːt/' }],
  [/\baisle\b/i, { zhCN: '拼读陷阱：s 不发音，与 isle 同音 /aɪl/（超市过道）', zhTW: '拼讀陷阱：s 不發音，與 isle 同音 /aɪl/（走道）' }],
  [/\bplumber\b/i, { zhCN: '拼读陷阱：末尾 b 不发音，读 /ˈplʌmər/（水管工）', zhTW: '拼讀陷阱：末尾 b 不發音，讀 /ˈplʌmər/（水電工）' }],
  [/\bcolleague\b/i, { zhCN: '词根记忆：col(共同) + league(联盟) = 同事', zhTW: '詞根記憶：col(共同) + league(聯盟) = 同事' }],
  [/\bbiodegradable|renewable|sustainability\b/i, { zhCN: '高频学术后缀：-able/-ity 表“能力/性质”，重音常在其前一音节', zhTW: '高頻學術後綴：-able/-ity 表「能力/性質」，重音常在前一音節' }],
  [/tion$|sion$/i, { zhCN: '重音规律：-tion / -sion 结尾单词，主重音稳稳落在它前一个音节！', zhTW: '重音規律：-tion / -sion 結尾單字，主重音穩穩落在前一個音節！' }],
];

function splitWordIntoSyllables(rawWord: string): string[] {
  const clean = rawWord.replace(/[^a-zA-Z]/g, '');
  if (clean.length <= 4) return [clean];

  // Lightweight vowel-group heuristic splitter tuned for English phonics
  const matches = clean.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/gi);
  if (!matches || matches.length <= 1) return [clean];

  // Reattach any trailing consonant cluster cleanly to the last syllable
  const joinedLen = matches.join('').length;
  if (joinedLen < clean.length) {
    matches[matches.length - 1] += clean.slice(joinedLen);
  }
  // Avoid orphaned silent-e syllable at the end (e.g. "ta-ble" ok, "ma-ke" -> "make")
  if (matches.length > 1 && /^[^aeiouy]?e$/i.test(matches[matches.length - 1]) && !/le$/i.test(matches[matches.length - 1])) {
    const tail = matches.pop()!;
    matches[matches.length - 1] += tail;
  }
  return matches.filter(Boolean);
}

function estimateStressedIndex(syllables: string[], ipa: string): number {
  if (syllables.length <= 1) return 0;
  // Detect primary stress marker `ˈ` position proportionally in IPA
  const stressPos = ipa.indexOf('ˈ');
  if (stressPos >= 0) {
    const body = ipa.replace(/[/[\]]/g, '');
    const ratio = stressPos / Math.max(1, body.length);
    const idx = Math.min(syllables.length - 1, Math.floor(ratio * syllables.length));
    return Math.max(0, idx);
  }
  // English rule: -tion/-sion stresses penultimate syllable
  if (/^(tion|sion|ic|ics)$/i.test(syllables[syllables.length - 1])) {
    return Math.max(0, syllables.length - 2);
  }
  return 0;
}

export function getPhonicsBreakdown(word: string, ipa: string): PhonicsBreakdown {
  // Pick the primary content word for phrases (e.g. "solar panel" -> "solar", or longest word)
  const tokens = word
    .replace(/\(.*?\)/g, '')
    .split(/[\s/&,]+/)
    .map((t) => t.replace(/[^a-zA-Z-]/g, ''))
    .filter((t) => t.length >= 2);
  const focusToken =
    tokens.reduce((best, cur) => (cur.length > best.length ? cur : best), tokens[0] ?? word) || word;

  const syllables = splitWordIntoSyllables(focusToken);
  const stressedIdx = estimateStressedIndex(syllables, ipa);
  const chunks: SyllableChunk[] = syllables.map((text, idx) => ({
    text,
    stressed: syllables.length > 1 && idx === stressedIdx,
  }));

  let tip: { zhCN: string; zhTW: string } | undefined;
  for (const [pattern, t] of SPECIAL_TIPS) {
    if (pattern.test(word)) {
      tip = t;
      break;
    }
  }

  return {
    chunks,
    syllableCount: chunks.length,
    tip,
  };
}
