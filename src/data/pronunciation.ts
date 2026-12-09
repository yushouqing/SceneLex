export interface MinimalPairItem {
  id: string;
  contrastLabel: string;
  categoryCN: string;
  categoryTW: string;
  left: { word: string; ipa: string; zhCN: string; zhTW: string };
  right: { word: string; ipa: string; zhCN: string; zhTW: string };
  mouthTipCN: string;
  mouthTipTW: string;
  sentence: string;
}

export const MINIMAL_PAIRS: MinimalPairItem[] = [
  {
    id: 'th-s',
    contrastLabel: '/θ/ vs /s/',
    categoryCN: '咬舌音 vs 平舌音',
    categoryTW: '咬舌音 vs 平舌音',
    left: { word: 'think', ipa: '/θɪŋk/', zhCN: '思考', zhTW: '思考' },
    right: { word: 'sink', ipa: '/sɪŋk/', zhCN: '水槽；下沉', zhTW: '水槽；下沉' },
    mouthTipCN: '发 /θ/ 时舌尖一定要轻轻伸到上下门牙之间送气，千万不要缩回去发成 /s/！',
    mouthTipTW: '發 /θ/ 時舌尖一定要輕輕伸到上下門牙之間送氣，千萬不要縮回去發成 /s/！',
    sentence: 'I think the dishes are still in the sink.',
  },
  {
    id: 'v-w',
    contrastLabel: '/v/ vs /w/',
    categoryCN: '唇齿震动 vs 圆唇滑音',
    categoryTW: '唇齒震動 vs 圓唇滑音',
    left: { word: 'vine', ipa: '/vaɪn/', zhCN: '葡萄藤', zhTW: '葡萄藤' },
    right: { word: 'wine', ipa: '/waɪn/', zhCN: '葡萄酒', zhTW: '葡萄酒' },
    mouthTipCN: '发 /v/ 时上门牙轻触下嘴唇内侧并让声带震动；发 /w/ 时双唇向前撮圆，牙齿完全不碰嘴唇。',
    mouthTipTW: '發 /v/ 時上門牙輕觸下嘴唇內側並讓聲帶震動；發 /w/ 時雙唇向前撮圓，牙齒完全不碰嘴唇。',
    sentence: 'This wine comes from an old mountain vine.',
  },
  {
    id: 'l-r',
    contrastLabel: '/l/ vs /r/',
    categoryCN: '清晰边音 vs 卷舌音',
    categoryTW: '清晰邊音 vs 捲舌音',
    left: { word: 'light', ipa: '/laɪt/', zhCN: '灯光；轻的', zhTW: '燈光；輕的' },
    right: { word: 'right', ipa: '/raɪt/', zhCN: '右边；正确的', zhTW: '右邊；正確的' },
    mouthTipCN: '发 /l/ 舌尖明确抵住上齿龈；发 /r/ 舌尖向后悬空微卷，绝不能碰到上颚，同时双唇微撅。',
    mouthTipTW: '發 /l/ 舌尖明確抵住上齒齦；發 /r/ 舌尖向後懸空微捲，絕不能碰到上顎，同時雙唇微撅。',
    sentence: 'Turn on the light on your right.',
  },
  {
    id: 'ee-ih',
    contrastLabel: '/iː/ vs /ɪ/',
    categoryCN: '紧绷长音 vs 放松短音',
    categoryTW: '緊繃長音 vs 放鬆短音',
    left: { word: 'sheep', ipa: '/ʃiːp/', zhCN: '绵羊', zhTW: '綿羊' },
    right: { word: 'ship', ipa: '/ʃɪp/', zhCN: '轮船', zhTW: '輪船' },
    mouthTipCN: '/iː/ 嘴角用力向两边微笑拉伸；/ɪ/ 不是把 /iː/ 缩短，而是口腔彻底放松、下巴微降发出的短音。',
    mouthTipTW: '/iː/ 嘴角用力向兩邊微笑拉伸；/ɪ/ 不是把 /iː/ 縮短，而是口腔徹底放鬆、下巴微降發出的短音。',
    sentence: 'They loaded twenty sheep onto the ship.',
  },
  {
    id: 'e-ae',
    contrastLabel: '/e/ vs /æ/',
    categoryCN: '小口 e vs 大口梅花音',
    categoryTW: '小口 e vs 大口梅花音',
    left: { word: 'bed', ipa: '/bed/', zhCN: '床', zhTW: '床' },
    right: { word: 'bad', ipa: '/bæd/', zhCN: '糟糕的', zhTW: '糟糕的' },
    mouthTipCN: '发 /e/ 上下齿约容一指；发美式梅花音 /æ/ 嘴角向两侧拉宽且下巴向下打开约两指半！',
    mouthTipTW: '發 /e/ 上下齒約容一指；發美式梅花音 /æ/ 嘴角向兩側拉寬且下巴向下打開約兩指半！',
    sentence: 'A bad mattress can ruin a good bed.',
  },
  {
    id: 'dh-z',
    contrastLabel: '/ð/ vs /z/',
    categoryCN: '浊咬舌音 vs 浊平舌音',
    categoryTW: '濁咬舌音 vs 濁平舌音',
    left: { word: 'breathe', ipa: '/briːð/', zhCN: '呼吸 (动词)', zhTW: '呼吸 (動詞)' },
    right: { word: 'breeze', ipa: '/briːz/', zhCN: '微风 (名词)', zhTW: '微風 (名詞)' },
    mouthTipCN: '发 /ð/ 舌尖夹在上下齿间并震动声带，感受舌尖发麻；发 /z/ 舌尖回到齿龈后方。',
    mouthTipTW: '發 /ð/ 舌尖夾在上下齒間並震動聲帶，感受舌尖發麻；發 /z/ 舌尖回到齒齦後方。',
    sentence: 'Stop and breathe in the cool ocean breeze.',
  },
  {
    id: 'n-ng',
    contrastLabel: '/n/ vs /ŋ/',
    categoryCN: '前鼻音 vs 后鼻音',
    categoryTW: '前鼻音 vs 後鼻音',
    left: { word: 'thin', ipa: '/θɪn/', zhCN: '薄的；瘦的', zhTW: '薄的；瘦的' },
    right: { word: 'thing', ipa: '/θɪŋ/', zhCN: '东西；事情', zhTW: '東西；事情' },
    mouthTipCN: '发 /n/ 舌尖顶住上牙龈；发 /ŋ/ 舌尖平放不动，舌根抬起贴住软腭从鼻腔共鸣。',
    mouthTipTW: '發 /n/ 舌尖頂住上牙齦；發 /ŋ/ 舌尖平放不動，舌根抬起貼住軟腭從鼻腔共鳴。',
    sentence: 'That thin metal thing is a bookmarks clip.',
  },
  {
    id: 'sh-s',
    contrastLabel: '/ʃ/ vs /s/',
    categoryCN: '卷唇嘘音 vs 嘶嘶音',
    categoryTW: '捲唇噓音 vs 嘶嘶音',
    left: { word: 'sheet', ipa: '/ʃiːt/', zhCN: '床单；纸张', zhTW: '床單；紙張' },
    right: { word: 'seat', ipa: '/siːt/', zhCN: '座位', zhTW: '座位' },
    mouthTipCN: '发 /ʃ/ 时双唇略向前突出呈圆形（像让人安静的「嘘」）；发 /s/ 时嘴角扁平拉平。',
    mouthTipTW: '發 /ʃ/ 時雙唇略向前突出呈圓形（像讓人安靜的「噓」）；發 /s/ 時嘴角扁平拉平。',
    sentence: 'Please put the answer sheet on your seat.',
  },
  {
    id: 'oo-uh',
    contrastLabel: '/uː/ vs /ʊ/',
    categoryCN: '紧圆长 u vs 松短 u',
    categoryTW: '緊圓長 u vs 鬆短 u',
    left: { word: 'fool', ipa: '/fuːl/', zhCN: '傻瓜；愚弄', zhTW: '傻瓜；愚弄' },
    right: { word: 'full', ipa: '/fʊl/', zhCN: '满的；饱的', zhTW: '滿的；飽的' },
    mouthTipCN: '/uː/ 双唇用力撮成极小圆孔；/ʊ/ 双唇自然微圆且肌肉完全放松，切忌发成中文「乌」。',
    mouthTipTW: '/uː/ 雙唇用力撮成極小圓孔；/ʊ/ 雙唇自然微圓且肌肉完全放鬆，切忌發成中文「烏」。',
    sentence: 'My coffee mug is completely full.',
  },
  {
    id: 'uh-aa',
    contrastLabel: '/ʌ/ vs /ɑː/',
    categoryCN: '短促央元音 vs 饱满长 a',
    categoryTW: '短促央元音 vs 飽滿長 a',
    left: { word: 'cup', ipa: '/kʌp/', zhCN: '杯子', zhTW: '杯子' },
    right: { word: 'cop', ipa: '/kɑːp/', zhCN: '警察', zhTW: '警察' },
    mouthTipCN: '/ʌ/ 嘴巴自然半开短促发力；美式 /ɑː/ 嘴巴张大放松、喉部打开，类似看牙医时说「啊」。',
    mouthTipTW: '/ʌ/ 嘴巴自然半開短促發力；美式 /ɑː/ 嘴巴張大放鬆、喉部打開，類似看牙醫時說「啊」。',
    sentence: 'The friendly cop ordered a hot cup of coffee.',
  },
];
