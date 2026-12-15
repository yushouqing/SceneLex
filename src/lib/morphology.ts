/**
 * English word morphology analyzer (prefix / root / suffix) and high-frequency
 * Chinese-learner confusable / antonym alert bank for /words/[slug] anatomy cards.
 */

export interface MorphemePart {
  part: string;
  role: 'prefix' | 'root' | 'suffix';
  meaningZhCN: string;
  meaningZhTW: string;
}

export interface ConfusablePair {
  word: string;
  twin: string;
  tipZhCN: string;
  tipZhTW: string;
}

const PREFIXES: Array<[string, string, string]> = [
  ['inter', '在…之间 / 相互', '在…之間 / 相互'],
  ['trans', '跨越 / 转移', '跨越 / 轉移'],
  ['micro', '微小的', '微小的'],
  ['multi', '多重的', '多重的'],
  ['super', '超级 / 在上', '超級 / 在上'],
  ['under', '在…下 / 不足', '在…下 / 不足'],
  ['over', '过度 / 超过', '過度 / 超過'],
  ['auto', '自动 / 自身', '自動 / 自身'],
  ['tele', '远距离', '遠距離'],
  ['anti', '反对 / 抗', '反對 / 抗'],
  ['semi', '半 / 部分', '半 / 部分'],
  ['sub', '在下面 / 次级', '在下面 / 次級'],
  ['pre', '预先 / 在…前', '預先 / 在…前'],
  ['mis', '错误 / 误', '錯誤 / 誤'],
  ['dis', '否定 / 分离', '否定 / 分離'],
  ['non', '非 / 不', '非 / 不'],
  ['out', '向外 / 超过', '向外 / 超過'],
  ['bio', '生命 / 生物', '生命 / 生物'],
  ['eco', '生态 / 环境', '生態 / 環境'],
  ['re', '再次 / 回到', '再次 / 回到'],
  ['un', '否定 / 相反', '否定 / 相反'],
  ['co', '共同 / 一起', '共同 / 一起'],
];

const SUFFIXES: Array<[string, string, string]> = [
  ['ation', '名词：行为或过程', '名詞：行為或過程'],
  ['ition', '名词：状态或结果', '名詞：狀態或結果'],
  ['ology', '名词：…学科/研究', '名詞：…學科/研究'],
  ['graph', '名词：书写/图像', '名詞：書寫/圖像'],
  ['scope', '名词：观察仪器', '名詞：觀察儀器'],
  ['phone', '名词：声音/通话器', '名詞：聲音/通話器'],
  ['meter', '名词：测量仪表', '名詞：測量儀表'],
  ['ment', '名词：结果/装置', '名詞：結果/裝置'],
  ['ness', '名词：性质/状态', '名詞：性質/狀態'],
  ['tion', '名词：动作或状态', '名詞：動作或狀態'],
  ['sion', '名词：状态或结果', '名詞：狀態或結果'],
  ['able', '形容词：能够…的', '形容詞：能夠…的'],
  ['ible', '形容词：可被…的', '形容詞：可被…的'],
  ['less', '形容词：无…的/缺少', '形容詞：無…的/缺少'],
  ['ship', '名词：关系/身份', '名詞：關係/身份'],
  ['hood', '名词：时期/身份', '名詞：時期/身分'],
  ['ward', '副词/形容词：朝向…', '副詞/形容詞：朝向…'],
  ['ful', '形容词：充满…的', '形容詞：充滿…的'],
  ['ist', '名词：从事…的人', '名詞：從事…的人'],
  ['ity', '名词：抽象性质', '名詞：抽象性質'],
  ['ive', '形容词：具有…倾向的', '形容詞：具有…傾向的'],
  ['ous', '形容词：富有…的', '形容詞：富有…的'],
  ['ize', '动词：使…化', '動詞：使…化'],
  ['ify', '动词：使成为…', '動詞：使成為…'],
  ['ing', '动词/名词：正在进行或用途', '動詞/名詞：正在進行或用途'],
  ['er', '名词：执行动作的人或器具', '名詞：執行動作的人或器具'],
  ['or', '名词：人或机械装置', '名詞：人或機械裝置'],
  ['al', '形容词：属于…的', '形容詞：屬於…的'],
];

const ROOTS: Array<[string, string, string]> = [
  ['friger', '寒冷（拉丁词根 frig-）', '寒冷（拉丁詞根 frig-）'],
  ['port', '搬运 / 港口', '搬運 / 港口'],
  ['spect', '观看 / 检查', '觀看 / 檢查'],
  ['struct', '建造 / 结构', '建造 / 結構'],
  ['script', '书写 / 文本', '書寫 / 文本'],
  ['scrib', '写 / 记录', '寫 / 記錄'],
  ['dict', '说 / 断言', '說 / 斷言'],
  ['vis', '看见 / 视觉', '看見 / 視覺'],
  ['aud', '听觉 / 声音', '聽覺 / 聲音'],
  ['therm', '热量 / 温度', '熱量 / 溫度'],
  ['chron', '时间', '時間'],
  ['cycl', '圆圈 / 循环', '圓圈 / 循環'],
  ['ject', '投掷 / 发射', '投擲 / 發射'],
  ['tract', '拉 / 牵引', '拉 / 牽引'],
  ['press', '按压', '按壓'],
  ['form', '形状 / 构成', '形狀 / 構成'],
  ['cred', '相信 / 信用', '相信 / 信用'],
  ['medic', '治疗 / 医学', '治療 / 醫學'],
  ['nav', '航行 / 船只', '航行 / 船隻'],
  ['vac', '空的 / 假期', '空的 / 假期'],
  ['serv', '服务 / 保存', '服務 / 保存'],
  ['sign', '记号 / 签署', '記號 / 簽署'],
  ['fin', '界限 / 结束', '界限 / 結束'],
  ['cert', '确定 / 证明', '確定 / 證明'],
  ['flex', '弯曲 / 灵活', '彎曲 / 靈活'],
];

export function analyzeMorphology(rawWord: string): MorphemePart[] {
  const clean = rawWord.toLowerCase().replace(/\(.*?\)/g, '').trim();
  // Analyze primary word if phrase
  const head = clean.split(/[\s/-]+/)[0] ?? '';
  if (head.length < 5) return [];

  const parts: MorphemePart[] = [];
  let stem = head;

  // Match prefix (ensure remaining stem >= 3 chars)
  for (const [pre, zhCN, zhTW] of PREFIXES) {
    if (stem.startsWith(pre) && stem.length - pre.length >= 3) {
      parts.push({ part: `${pre}-`, role: 'prefix', meaningZhCN: zhCN, meaningZhTW: zhTW });
      stem = stem.slice(pre.length);
      break;
    }
  }

  // Match suffix (ensure remaining stem >= 3 chars)
  let suffixPart: MorphemePart | null = null;
  for (const [suf, zhCN, zhTW] of SUFFIXES) {
    if (stem.endsWith(suf) && stem.length - suf.length >= 3) {
      suffixPart = { part: `-${suf}`, role: 'suffix', meaningZhCN: zhCN, meaningZhTW: zhTW };
      stem = stem.slice(0, stem.length - suf.length);
      break;
    }
  }

  // Identify known root inside remaining stem
  const matchedRoot = ROOTS.find(([r]) => stem.includes(r));
  if (matchedRoot) {
    parts.push({
      part: stem,
      role: 'root',
      meaningZhCN: matchedRoot[1],
      meaningZhTW: matchedRoot[2],
    });
  } else if (parts.length > 0 || suffixPart) {
    parts.push({
      part: stem,
      role: 'root',
      meaningZhCN: '核心词干',
      meaningZhTW: '核心詞幹',
    });
  }

  if (suffixPart) parts.push(suffixPart);

  // Only return when we found a genuinely informative breakdown (2+ parts or known root)
  return parts.length >= 2 || Boolean(matchedRoot) ? parts : [];
}

const CONFUSABLE_PAIRS: ConfusablePair[] = [
  {
    word: 'receipt',
    twin: 'recipe',
    tipZhCN: 'receipt（收据，p 不发音 /rɪˈsiːt/）vs recipe（食谱 /ˈresəpi/）',
    tipZhTW: 'receipt（收據，p 不發音 /rɪˈsiːt/）vs recipe（食譜 /ˈresəpi/）',
  },
  {
    word: 'borrow',
    twin: 'lend',
    tipZhCN: 'borrow = 借进来（borrow from）；lend = 借出去（lend to）',
    tipZhTW: 'borrow = 借進來（borrow from）；lend = 借出去（lend to）',
  },
  {
    word: 'dessert',
    twin: 'desert',
    tipZhCN: 'dessert（甜点，双 s 想吃两份！）vs desert（沙漠，单 s 很荒凉）',
    tipZhTW: 'dessert（甜點，雙 s 想吃兩份！）vs desert（沙漠，單 s 很荒涼）',
  },
  {
    word: 'prescription',
    twin: 'subscription',
    tipZhCN: 'prescription（医生开的处方）vs subscription（会员/杂志订阅）',
    tipZhTW: 'prescription（醫生開的處方）vs subscription（會員/雜誌訂閱）',
  },
  {
    word: 'deductible',
    twin: 'copay',
    tipZhCN: 'deductible（医保年度自付起付线）vs copay（每次看诊固定挂号自付额）',
    tipZhTW: 'deductible（保險年度自負額門檻）vs copay（每次看診固定掛號自付額）',
  },
  {
    word: 'refrigerator',
    twin: 'freezer',
    tipZhCN: 'refrigerator / fridge = 冷藏室（0–4°C）；freezer = 冷冻室（-18°C 结冰）',
    tipZhTW: 'refrigerator / fridge = 冷藏室（0–4°C）；freezer = 冷凍室（-18°C 結冰）',
  },
  {
    word: 'stove',
    twin: 'oven',
    tipZhCN: 'stove = 上面的明火/电磁炉灶；oven = 下方的封闭式烤箱',
    tipZhTW: 'stove = 上面的爐灶；oven = 下方的封閉式烤箱',
  },
  {
    word: 'resume',
    twin: 'cv',
    tipZhCN: 'résumé（北美求职 1–2 页精炼简历）vs CV（学术界完整履历）',
    tipZhTW: 'résumé（北美求職 1–2 頁精煉履歷）vs CV（學術界完整履歷）',
  },
  {
    word: 'aisle',
    twin: 'alley',
    tipZhCN: 'aisle（飞机/超市过道，s 不发音 /aɪl/）vs alley（室外小巷）',
    tipZhTW: 'aisle（飛機/超市走道，s 不發音 /aɪl/）vs alley（室外小巷）',
  },
  {
    word: 'customs',
    twin: 'customer',
    tipZhCN: 'customs（复数：机场海关）vs customer（顾客）vs custom（习俗）',
    tipZhTW: 'customs（複數：機場海關）vs customer（顧客）vs custom（習俗）',
  },
  {
    word: 'affect',
    twin: 'effect',
    tipZhCN: 'affect 通常是动词（影响）；effect 通常是名词（效果/结果）',
    tipZhTW: 'affect 通常是動詞（影響）；effect 通常是名詞（效果/結果）',
  },
  {
    word: 'quiet',
    twin: 'quite',
    tipZhCN: 'quiet（安静的 /ˈkwaɪət/）vs quite（相当/非常 /kwaɪt/）',
    tipZhTW: 'quiet（安靜的 /ˈkwaɪət/）vs quite（相當/非常 /kwaɪt/）',
  },
  {
    word: 'advice',
    twin: 'advise',
    tipZhCN: 'advice 是不可数名词（a piece of advice）；advise 是动词（建议）',
    tipZhTW: 'advice 是不可數名詞（a piece of advice）；advise 是動詞（建議）',
  },
  {
    word: 'loose',
    twin: 'lose',
    tipZhCN: 'loose（宽松的，双 o 很松 /luːs/）vs lose（丢失/输掉 /luːz/）',
    tipZhTW: 'loose（寬鬆的，雙 o 很鬆 /luːs/）vs lose（丟失/輸掉 /luːz/）',
  },
  {
    word: 'thesis',
    twin: 'hypothesis',
    tipZhCN: 'thesis（论文核心论点/学位论文）vs hypothesis（实验前待验证的假设）',
    tipZhTW: 'thesis（論文核心論點/學位論文）vs hypothesis（實驗前待驗證的假設）',
  },
  {
    word: 'salary',
    twin: 'wage',
    tipZhCN: 'salary（按月/年发的固定薪水）vs wage（按小时/周算的工薪）',
    tipZhTW: 'salary（按月/年發的固定薪水）vs wage（按小時/週算的工薪）',
  },
  {
    word: 'blazer',
    twin: 'suit',
    tipZhCN: 'blazer（可单穿混搭的休闲西装外套）vs suit（成套同色正装西服）',
    tipZhTW: 'blazer（可單穿混搭的休閒西裝外套）vs suit（成套同色正裝西服）',
  },
  {
    word: 'weather',
    twin: 'whether',
    tipZhCN: 'weather（天气）vs whether（是否，常与 or not 连用）',
    tipZhTW: 'weather（天氣）vs whether（是否，常與 or not 連用）',
  },
  {
    word: 'deadline',
    twin: 'schedule',
    tipZhCN: 'deadline（最终截止期限，meet a deadline）vs schedule（日程安排表）',
    tipZhTW: 'deadline（最終截止期限，meet a deadline）vs schedule（日程安排表）',
  },
  {
    word: 'phishing',
    twin: 'fishing',
    tipZhCN: 'phishing（网络钓鱼诈骗邮件）vs fishing（户外钓鱼），读音完全相同！',
    tipZhTW: 'phishing（網路釣魚詐騙郵件）vs fishing（戶外釣魚），讀音完全相同！',
  },
];

export function getConfusableTip(word: string): ConfusablePair | null {
  const norm = word.toLowerCase().trim();
  return (
    CONFUSABLE_PAIRS.find(
      (p) => norm === p.word || norm === p.twin || norm.includes(p.word)
    ) ?? null
  );
}
