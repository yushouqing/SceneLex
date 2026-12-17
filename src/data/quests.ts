import type { SceneData } from '@/types/scenelex';

export interface QuestStep {
  targetHotspotId: string;
  cueEn: string;
  cueZhCN: string;
  cueZhTW: string;
}

export interface ClayQuest {
  id: string;
  emoji: string;
  titleEn: string;
  titleZhCN: string;
  titleZhTW: string;
  introZhCN: string;
  introZhTW: string;
  steps: QuestStep[];
}

const BESPOKE_FLAGSHIP_QUESTS: Record<string, ClayQuest> = {
  'unit-01-classroom': {
    id: 'quest-classroom',
    emoji: '🎓',
    titleEn: 'First-Day Class Survival',
    titleZhCN: '开学第一堂课极速闯关',
    titleZhTW: '開學第一堂課極速闖關',
    introZhCN: '听懂外教的课堂口令，在 3D 粘土教室里按顺序点出对应物品与动作！',
    introZhTW: '聽懂外師的課堂口令，在 3D 粘土教室裡依序點出對應物品與動作！',
    steps: [
      { targetHotspotId: 'cls-textbook', cueEn: 'First, open your textbook to chapter one.', cueZhCN: '第一步：先找到课本翻开第一章。', cueZhTW: '第一步：先找到課本翻開第一章。' },
      { targetHotspotId: 'cls-highlighter', cueEn: 'Grab a highlighter to mark the key terms.', cueZhCN: '第二步：拿起荧光笔划出重点词。', cueZhTW: '第二步：拿起螢光筆劃出重點詞。' },
      { targetHotspotId: 'cls-act-raise', cueEn: 'Have a question? Raise your hand politely!', cueZhCN: '第三步：有疑问时礼貌举手提问！', cueZhTW: '第三步：有疑問時禮貌舉手發問！' },
      { targetHotspotId: 'cls-act-notes', cueEn: 'Finally, take notes before the bell rings.', cueZhCN: '最后一步：下课铃响前做好课堂笔记。', cueZhTW: '最後一步：下課鈴響前做好課堂筆記。' },
    ],
  },
  'unit-02-people': {
    id: 'quest-people',
    emoji: '⏰',
    titleEn: 'Morning Rush & Flight Prep',
    titleZhCN: '早八通勤与出发准备任务',
    titleZhTW: '早晨通勤與出發準備任務',
    introZhCN: '7 点闹钟响了！跟着英文指令按顺序完成晨间准备并约见老友。',
    introZhTW: '7 點鬧鐘響了！跟著英文指令依序完成晨間準備並約見老友。',
    steps: [
      { targetHotspotId: 'ppl-alarm-clock', cueEn: 'Turn off the alarm clock right away!', cueZhCN: '先关掉正在响的闹钟！', cueZhTW: '先關掉正在響的鬧鐘！' },
      { targetHotspotId: 'ppl-passport', cueEn: 'Double-check your passport before leaving.', cueZhCN: '出门前确认带好护照。', cueZhTW: '出門前確認帶好護照。' },
      { targetHotspotId: 'ppl-commuter-bag', cueEn: 'Pack everything into your commuter bag.', cueZhCN: '把物品装进你的通勤背包。', cueZhTW: '把物品裝進你的通勤背包。' },
      { targetHotspotId: 'ppl-act-catchup', cueEn: 'Meet your friend and catch up over coffee!', cueZhCN: '和老朋友碰面叙旧聊天！', cueZhTW: '和老朋友碰面敘舊聊天！' },
    ],
  },
  'unit-03-kitchen': {
    id: 'quest-kitchen',
    emoji: '🍳',
    titleEn: 'Dinner Party Countdown',
    titleZhCN: '好友晚餐 60 秒厨房实战',
    titleZhTW: '好友晚餐 60 秒廚房實戰',
    introZhCN: '朋友 20 分钟后就到！听英文大厨指令在 3D 粘土厨房按序备餐与收尾。',
    introZhTW: '朋友 20 分鐘後就到！聽英文大廚指令在 3D 粘土廚房依序備餐與收尾。',
    steps: [
      { targetHotspotId: 'kitchen-sink', cueEn: 'First, rinse the fresh veggies in the sink.', cueZhCN: '第一步：先在水槽把新鲜蔬菜冲干净。', cueZhTW: '第一步：先在水槽把新鮮蔬菜沖乾淨。' },
      { targetHotspotId: 'kitchen-cutting-board', cueEn: 'Now chop them cleanly on the cutting board.', cueZhCN: '第二步：在砧板上把蔬菜切好。', cueZhTW: '第二步：在砧板上把蔬菜切好。' },
      { targetHotspotId: 'kitchen-oven', cueEn: 'Next, slide the tray into the hot oven.', cueZhCN: '第三步：把烤盘放进预热好的烤箱。', cueZhTW: '第三步：把烤盤放進預熱好的烤箱。' },
      { targetHotspotId: 'kitchen-action-wipe', cueEn: 'Finally, wipe the counter before guests arrive!', cueZhCN: '最后一步：客人进门前把台面擦干净！', cueZhTW: '最後一步：客人進門前把料理臺擦乾淨！' },
    ],
  },
  'unit-04-coffee-shop': {
    id: 'quest-cafe',
    emoji: '☕',
    titleEn: 'Morning Cafe Order Rush',
    titleZhCN: '早高峰咖啡馆帮点单挑战',
    titleZhTW: '早高峰咖啡館幫點單挑戰',
    introZhCN: '听懂同事发来的英文点单语音，在吧台依次选对饮品、早餐并结账！',
    introZhTW: '聽懂同事發來的英文點單語音，在吧檯依序選對飲品、早餐並結帳！',
    steps: [
      { targetHotspotId: 'cafe-iced-latte', cueEn: 'Could you grab me an iced latte first?', cueZhCN: '先帮我点一杯冰拿铁！', cueZhTW: '先幫我點一杯冰拿鐵！' },
      { targetHotspotId: 'cafe-sunny-side-up', cueEn: 'Add sunny-side-up eggs for breakfast.', cueZhCN: '再加一份单面煎太阳蛋当早餐。', cueZhTW: '再加一份單面煎太陽蛋當早餐。' },
      { targetHotspotId: 'cafe-bagel', cueEn: 'And grab a toasted bagel on the side.', cueZhCN: '旁边再配一个烤贝果。', cueZhTW: '旁邊再配一個烤貝果。' },
      { targetHotspotId: 'cafe-action-tap', cueEn: 'Tap to pay at the counter and you are all set!', cueZhCN: '在柜台感应刷卡结账，大功告成！', cueZhTW: '在櫃檯感應刷卡結帳，大功告成！' },
    ],
  },
  'unit-05-clothing': {
    id: 'quest-clothing',
    emoji: '🧥',
    titleEn: 'Stylist Outfit Challenge',
    titleZhCN: '穿搭顾问 60 秒造型任务',
    titleZhTW: '穿搭顧問 60 秒造型任務',
    introZhCN: '重要晚宴临近，听英文造型师指令配齐得体穿搭并熨平出发！',
    introZhTW: '重要晚宴臨近，聽英文造型師指令配齊得體穿搭並熨平出發！',
    steps: [
      { targetHotspotId: 'cl-blazer', cueEn: 'Start with a sharp tailored blazer.', cueZhCN: '先挑一件剪裁利落的休闲西装外套。', cueZhTW: '先挑一件剪裁俐落的休閒西裝外套。' },
      { targetHotspotId: 'cl-silk-scarf', cueEn: 'Pair it with a soft silk scarf.', cueZhCN: '搭一条柔和质感的丝巾。', cueZhTW: '搭一條柔和質感的絲巾。' },
      { targetHotspotId: 'cl-act-tryon', cueEn: 'Step over to the mirror and try it on.', cueZhCN: '走到镜子前试穿看看合不合身。', cueZhTW: '走到鏡子前試穿看看合不合身。' },
      { targetHotspotId: 'cl-iron', cueEn: 'Use the steam iron to smooth out wrinkles!', cueZhCN: '最后用蒸汽熨斗把褶皱熨平！', cueZhTW: '最後用蒸氣熨斗把皺摺熨平！' },
    ],
  },
  'unit-06-health-insurance': {
    id: 'quest-health',
    emoji: '🏥',
    titleEn: 'Smooth Clinic Check-In',
    titleZhCN: '海外诊所丝滑看诊流程',
    titleZhTW: '海外診所順暢看診流程',
    introZhCN: '首次在北美诊所看病不慌张！按医护语音提示依次完成登记与取药。',
    introZhTW: '首次在北美診所看病不慌張！按醫護語音提示依序完成報到與領藥。',
    steps: [
      { targetHotspotId: 'health-insurance-card', cueEn: 'First, hand over your health insurance card.', cueZhCN: '第一步：出示你的医保卡。', cueZhTW: '第一步：出示你的保險卡。' },
      { targetHotspotId: 'health-action-checkin', cueEn: 'Complete check-in at the front reception.', cueZhCN: '第二步：在前台完成看诊签到登记。', cueZhTW: '第二步：在前台完成看診報到登記。' },
      { targetHotspotId: 'health-copay', cueEn: 'Settle your fixed copay for today’s visit.', cueZhCN: '第三步：支付本次看诊的固定挂号自付额。', cueZhTW: '第三步：支付本次看診的固定掛號自付額。' },
      { targetHotspotId: 'health-prescription', cueEn: 'Pick up your prescription at the pharmacy counter!', cueZhCN: '最后一步：去药房拿医生开的处方药！', cueZhTW: '最後一步：去藥局領醫生開的處方藥！' },
    ],
  },
  'unit-07-community': {
    id: 'quest-community',
    emoji: '🛡️',
    titleEn: 'Cyber Safety Rescue',
    titleZhCN: '反诈网络安全守护任务',
    titleZhTW: '防詐網路安全守護任務',
    introZhCN: '收到一封可疑快递邮件！听懂安全专家语音，4 步识破钓鱼并加固账号。',
    introZhTW: '收到一封可疑包裹郵件！聽懂安全專家語音，4 步識破釣魚並加固帳號。',
    steps: [
      { targetHotspotId: 'com-phishing', cueEn: 'Spot the suspicious phishing email first.', cueZhCN: '先识别出那封可疑的钓鱼诈骗邮件。', cueZhTW: '先辨識出那封可疑的釣魚詐騙郵件。' },
      { targetHotspotId: 'com-act-verify', cueEn: 'Always verify the sender before clicking any link!', cueZhCN: '点击链接前务必核实发件人身份！', cueZhTW: '點擊連結前務必核實寄件人身分！' },
      { targetHotspotId: 'com-password', cueEn: 'Update your account with a strong password.', cueZhCN: '立刻为账号更换高强度密码。', cueZhTW: '立刻為帳號更換高強度密碼。' },
      { targetHotspotId: 'com-2fa', cueEn: 'Lock it down with a two-factor code!', cueZhCN: '开启两步验证码，彻底锁死安全防线！', cueZhTW: '開啟兩步驟驗證碼，徹底鎖死安全防線！' },
    ],
  },
  'unit-08-transportation': {
    id: 'quest-airport',
    emoji: '✈️',
    titleEn: '45-Minute Boarding Sprint',
    titleZhCN: '45 分钟国际机场极速登机',
    titleZhTW: '45 分鐘國際機場極速登機',
    introZhCN: '航班即将截止登机！听懂机场广播，按正确动线一路通关上飞机。',
    introZhTW: '航班即將截止登機！聽懂機場廣播，按正確動線一路通關上飛機。',
    steps: [
      { targetHotspotId: 'tr-boarding-pass', cueEn: 'Grab your boarding pass at the check-in desk.', cueZhCN: '第一步：先拿到你的登机牌。', cueZhTW: '第一步：先拿到你的登機證。' },
      { targetHotspotId: 'tr-carryon', cueEn: 'Make sure your carry-on bag meets the size limit.', cueZhCN: '第二步：提好你的随身登机箱。', cueZhTW: '第二步：提好你的隨身登機箱。' },
      { targetHotspotId: 'tr-security', cueEn: 'Head smoothly through the security checkpoint.', cueZhCN: '第三步：快速通过机场安检通道。', cueZhTW: '第三步：快速通過機場安檢通道。' },
      { targetHotspotId: 'tr-gate', cueEn: 'Walk briskly to your boarding gate!', cueZhCN: '第四步：快步赶往对应登机口！', cueZhTW: '第四步：快步趕往對應登機門！' },
    ],
  },
  'unit-09-job-search': {
    id: 'quest-interview',
    emoji: '💼',
    titleEn: 'Land the Dream Offer',
    titleZhCN: '拿下外企 Dream Offer 实战',
    titleZhTW: '拿下外商 Dream Offer 實戰',
    introZhCN: '终面开始！按英文面试官节奏展示材料、用 STAR 答题并拿到 Offer。',
    introZhTW: '終面開始！按英文面試官節奏展示材料、用 STAR 答題並拿到 Offer。',
    steps: [
      { targetHotspotId: 'js-resume', cueEn: 'Hand the hiring manager your tailored resume.', cueZhCN: '第一步：递上精炼定制的英文简历。', cueZhTW: '第一步：遞上精煉客製的英文履歷。' },
      { targetHotspotId: 'js-portfolio', cueEn: 'Walk them through your best portfolio project.', cueZhCN: '第二步：打开你的精选作品集案例。', cueZhTW: '第二步：打開你的精選作品集案例。' },
      { targetHotspotId: 'js-act-star', cueEn: 'Answer behavioral questions using the STAR method!', cueZhCN: '第三步：用 STAR 法则结构化回答行为面试题！', cueZhTW: '第三步：用 STAR 法則結構化回答行為面試題！' },
      { targetHotspotId: 'js-offer-letter', cueEn: 'Congratulations — review your official offer letter!', cueZhCN: '恭喜通关！查收你的正式录用通知书！', cueZhTW: '恭喜通關！查收你的正式錄取通知書！' },
    ],
  },
  'unit-10-workplace': {
    id: 'quest-workplace',
    emoji: '💻',
    titleEn: 'Remote Standup & Backup',
    titleZhCN: '远程站会与上线护航任务',
    titleZhTW: '遠距站會與上線護航任務',
    introZhCN: '早会马上开始！听懂团队 Lead 的英文协同指令完成演示与备份。',
    introZhTW: '早會馬上開始！聽懂團隊 Lead 的英文協同指令完成簡報與備份。',
    steps: [
      { targetHotspotId: 'wp-headset', cueEn: 'Put on your noise-canceling headset for the call.', cueZhCN: '第一步：戴上降噪耳麦加入会议。', cueZhTW: '第一步：戴上降噪耳麥加入會議。' },
      { targetHotspotId: 'wp-act-share-screen', cueEn: 'Share your screen with the engineering team.', cueZhCN: '第二步：向团队共享你的屏幕。', cueZhTW: '第二步：向團隊共享你的螢幕。' },
      { targetHotspotId: 'wp-kanban', cueEn: 'Review today’s priorities on the Kanban board.', cueZhCN: '第三步：核对看板上的今日高优任务。', cueZhTW: '第三步：核對看板上的今日高優任務。' },
      { targetHotspotId: 'wp-act-backup', cueEn: 'Before signing off, back up your files safely!', cueZhCN: '最后一步：下线前把重要文件安全备份！', cueZhTW: '最後一步：下線前把重要檔案安全備份！' },
    ],
  },
  'unit-11-academic': {
    id: 'quest-academic',
    emoji: '🔬',
    titleEn: 'Research Paper Defense',
    titleZhCN: '学术论文答辩冲刺任务',
    titleZhTW: '學術論文答辯衝刺任務',
    introZhCN: '导师正在验收论文进度！按英文学术指导顺序完成结构、实验与引注。',
    introZhTW: '教授正在驗收論文進度！按英文學術指導順序完成大綱、實驗與引註。',
    steps: [
      { targetHotspotId: 'ac-outline', cueEn: 'First, review your structured paper outline.', cueZhCN: '第一步：先核对论文核心提纲。', cueZhTW: '第一步：先核對論文核心大綱。' },
      { targetHotspotId: 'ac-microscope', cueEn: 'Verify the lab samples under the microscope.', cueZhCN: '第二步：在显微镜下复核实验样本。', cueZhTW: '第二步：在顯微鏡下覆核實驗樣本。' },
      { targetHotspotId: 'ac-bar-chart', cueEn: 'Present the key findings on the bar chart.', cueZhCN: '第三步：用柱状图展示关键数据结论。', cueZhTW: '第三步：用長條圖展示關鍵數據結論。' },
      { targetHotspotId: 'ac-act-cite', cueEn: 'Finally, cite your sources properly to avoid plagiarism!', cueZhCN: '最后一步：规范标注参考文献引用！', cueZhTW: '最後一步：規範標註參考文獻引用！' },
    ],
  },
  'unit-12-recreation': {
    id: 'quest-recreation',
    emoji: '⛺',
    titleEn: 'Weekend Nature Escape',
    titleZhCN: '周末山野露营探险任务',
    titleZhTW: '週末山野露營探險任務',
    introZhCN: '阳光明媚的周末！听懂户外向导的英文安排，依次打卡营地与湖畔。',
    introZhTW: '陽光普照的週末！聽懂戶外嚮導的英文安排，依序打卡營地與湖畔。',
    steps: [
      { targetHotspotId: 'rc-tent', cueEn: 'First, pitch your tent in the sunny clearing.', cueZhCN: '第一步：先在营地搭好露营帐篷。', cueZhTW: '第一步：先在營地搭好露營帳篷。' },
      { targetHotspotId: 'rc-trail', cueEn: 'Head up the scenic hiking trail.', cueZhCN: '第二步：沿着风景徒步步道出发。', cueZhTW: '第二步：沿著風景健行步道出發。' },
      { targetHotspotId: 'rc-kayak', cueEn: 'Paddle a kayak across the calm lake.', cueZhCN: '第三步：划上皮划艇畅游静谧湖面。', cueZhTW: '第三步：划上獨木舟暢遊靜謐湖面。' },
      { targetHotspotId: 'rc-camera', cueEn: 'Capture the sunset with your camera!', cueZhCN: '最后一步：举起相机定格绝美日落！', cueZhTW: '最後一步：舉起相機定格絕美日落！' },
    ],
  },
};

/**
 * Returns the handcrafted Pixar Adventure Quest for any of the 12 Flagships,
 * OR automatically synthesizes a lively 4-step spatial mission for ALL 156 topic scenes!
 */
export function getQuestForScene(scene: SceneData): ClayQuest {
  const bespoke = BESPOKE_FLAGSHIP_QUESTS[scene.id];
  if (bespoke) return bespoke;

  const picked = scene.hotspots.slice(0, 4);
  const templatesEn = [
    (w: string) => `Step 1: First, spot "${w}" in the scene!`,
    (w: string) => `Step 2: Great! Now tap "${w}" next.`,
    (w: string) => `Step 3: Keep going — find "${w}" now.`,
    (w: string) => `Final step: Finish strong by selecting "${w}"!`,
  ];

  return {
    id: `quest-${scene.id}`,
    emoji: '🎯',
    titleEn: `${scene.title.en} Mission`,
    titleZhCN: `${scene.title.zhCN} · 60s 实景寻宝任务`,
    titleZhTW: `${scene.title.zhTW} · 60s 實景尋寶任務`,
    introZhCN: '听懂语音指令，在 3D 粘土实景中按顺序点出全部 4 个目标词即可通关！',
    introZhTW: '聽懂語音指令，在 3D 粘土實景中依序點出全部 4 個目標詞即可通關！',
    steps: picked.map((h, idx) => ({
      targetHotspotId: h.id,
      cueEn: templatesEn[idx % templatesEn.length](h.vocab.word),
      cueZhCN: `第 ${idx + 1} 步：在图中找到「${h.vocab.zhCN}」`,
      cueZhTW: `第 ${idx + 1} 步：在圖中找到「${h.vocab.zhTW}」`,
    })),
  };
}
