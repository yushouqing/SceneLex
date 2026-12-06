export interface ChinglishVsNativeCard {
  id: string;
  sceneSlug: string;
  topicCode: string;
  wrong: string;
  native: string;
  zhCN: string;
  zhTW: string;
  whyCN: string;
  whyTW: string;
}

/**
 * Curated high-impact "Chinglish vs. Native English" comparison cards
 * distilled from all 12 life domains — engineered for instant "Aha!" moments
 * and high organic sharing.
 */
export const CHINGLISH_VS_NATIVE: ChinglishVsNativeCard[] = [
  {
    id: 'open-light',
    sceneSlug: 'a-living-room',
    topicCode: '3.8',
    wrong: 'open the light',
    native: 'turn on the light',
    zhCN: '把灯打开',
    zhTW: '把燈打開',
    whyCN: '电器开关一律用 turn on / switch on，open 只用于门窗书本！',
    whyTW: '電器開關一律用 turn on / switch on，open 只用於門窗書本！',
  },
  {
    id: 'play-yoga',
    sceneSlug: 'individual-sports-fitness',
    topicCode: '12.6',
    wrong: 'play yoga',
    native: 'do yoga',
    zhCN: '练瑜伽',
    zhTW: '做瑜伽',
    whyCN: '球类配 play，瑜伽/体操/武术配 do，-ing 户外运动配 go！',
    whyTW: '球類配 play，瑜伽/體操/武術配 do，-ing 戶外運動配 go！',
  },
  {
    id: 'win-team',
    sceneSlug: 'team-sports-league',
    topicCode: '12.7',
    wrong: 'win the other team',
    native: 'beat the other team',
    zhCN: '击败对手球队',
    zhTW: '擊敗對手球隊',
    whyCN: 'win 后接比赛/奖杯（win the match），击败对手必须用 beat！',
    whyTW: 'win 後接比賽/獎盃（win the match），擊敗對手必須用 beat！',
  },
  {
    id: 'make-photo',
    sceneSlug: 'electronics-and-photography',
    topicCode: '12.11',
    wrong: 'make a photo',
    native: 'take a photo',
    zhCN: '拍张照片',
    zhTW: '拍張照片',
    whyCN: '拍照固定用 take a photo / snap a shot，绝不说 make a photo！',
    whyTW: '拍照固定用 take a photo / snap a shot，絕不說 make a photo！',
  },
  {
    id: 'eat-medicine',
    sceneSlug: 'a-pharmacy',
    topicCode: '6.7',
    wrong: 'eat medicine',
    native: 'take medicine',
    zhCN: '按时吃药',
    zhTW: '按時吃藥',
    whyCN: '英文里吃药不是 eat，永远用 take medicine / take pills！',
    whyTW: '英文裡吃藥不是 eat，永遠用 take medicine / take pills！',
  },
  {
    id: 'back-up-it',
    sceneSlug: 'digital-literacy-skills',
    topicCode: '11.7',
    wrong: 'back up it',
    native: 'back it up',
    zhCN: '把它备份一下',
    zhTW: '把它備份一下',
    whyCN: '可拆短语遇代词 it/them 必须夹在中间：back it up / plug it in！',
    whyTW: '可拆片語遇代名詞 it/them 必須夾在中間：back it up！',
  },
  {
    id: 'coffee-please',
    sceneSlug: 'coffee-shop-menu',
    topicCode: '4.12',
    wrong: 'Give me an iced latte.',
    native: 'Could I get an iced latte, please?',
    zhCN: '咖啡店礼貌点单',
    zhTW: '咖啡店禮貌點餐',
    whyCN: 'Give me 语气生硬，北美咖啡店最地道自然的是 Could I get / Can I have…',
    whyTW: 'Give me 語氣生硬，北美咖啡店最自然的是 Could I get / Can I have…',
  },
  {
    id: 'play-piano',
    sceneSlug: 'music-instruments-concerts',
    topicCode: '12.13',
    wrong: 'play piano',
    native: 'play the piano',
    zhCN: '弹钢琴',
    zhTW: '彈鋼琴',
    whyCN: '打球不加 the（play tennis），演奏乐器前面必须加定冠词 the！',
    whyTW: '打球不加 the（play tennis），演奏樂器前面必須加定冠詞 the！',
  },
];
