'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Compass, Volume2 } from 'lucide-react';
import { useAppState } from '@/context/AppStateProvider';
import { speakText } from '@/lib/speech';
import { playCelebrationFanfare, playCorrectChime, playWrongBuzz } from '@/lib/sound-fx';
import type { StudyTrack } from '@/types/scenelex';

interface PlacementQuestion {
  id: string;
  cefr: 'A1' | 'A2' | 'B1' | 'B2';
  promptCN: string;
  promptTW: string;
  audioWord?: string;
  options: string[];
  answerIndex: number;
}

const QUESTIONS: PlacementQuestion[] = [
  {
    id: 'p1',
    cefr: 'A1',
    promptCN: '在厨房想把灯打开，最地道的英文表达是？',
    promptTW: '在廚房想把燈打開，最道地的英文表達是？',
    options: ['open the light', 'turn on the light', 'start the light', 'play the light'],
    answerIndex: 1,
  },
  {
    id: 'p2',
    cefr: 'A1',
    promptCN: '点喇叭听发音，选出对应含义：',
    promptTW: '點喇叭聽發音，選出對應含義：',
    audioWord: 'blender',
    options: ['搅拌机 / 破壁机', '烤面包机', '洗碗机', '咖啡滤杯'],
    answerIndex: 0,
  },
  {
    id: 'p3',
    cefr: 'A2',
    promptCN: '在北美咖啡馆礼貌点一杯冰燕麦拿铁，母语者通常说？',
    promptTW: '在北美咖啡館禮貌點一杯冰燕麥拿鐵，母語者通常說？',
    options: [
      'Give me an iced oat latte.',
      'I want to buy iced oat latte.',
      'Could I get an iced oat latte, please?',
      'Bring me an iced oat latte now.',
    ],
    answerIndex: 2,
  },
  {
    id: 'p4',
    cefr: 'A2',
    promptCN: '周末去练瑜伽和打网球，正确的动词搭配是？',
    promptTW: '週末去練瑜伽和打網球，正確的動詞搭配是？',
    options: [
      'play yoga and do tennis',
      'do yoga and play tennis',
      'make yoga and play tennis',
      'go yoga and do tennis',
    ],
    answerIndex: 1,
  },
  {
    id: 'p5',
    cefr: 'B1',
    promptCN: '在医院看病时，每次挂号当场支付的固定小额费用叫什么？',
    promptTW: '在醫院看病時，每次掛號當場支付的固定小額費用叫什麼？',
    options: ['co-pay', 'deductible', 'monthly premium', 'prescription'],
    answerIndex: 0,
  },
  {
    id: 'p6',
    cefr: 'B1',
    promptCN: '“记得把这份文件备份一下”，代词 it 放在哪里才地道？',
    promptTW: '「記得把這份檔案備份一下」，代名詞 it 放在哪裡才道地？',
    options: [
      'Remember to back up it.',
      'Remember to back it up.',
      'Remember to it back up.',
      'Remember back it up.',
    ],
    answerIndex: 1,
  },
  {
    id: 'p7',
    cefr: 'B2',
    promptCN: '收到可疑中奖邮件诱导点击链接盗号，这类邮件在职场安全中叫？',
    promptTW: '收到可疑中獎郵件誘導點擊連結盜號，這類郵件在職場安全中叫？',
    options: ['phishing email', 'tracking number', 'two-factor code', 'cover letter'],
    answerIndex: 0,
  },
  {
    id: 'p8',
    cefr: 'B2',
    promptCN: '写英文学术论文时，用自己的话改写他人观点并注明出处叫？',
    promptTW: '寫英文學術論文時，用自己的話改寫他人觀點並註明出處叫？',
    options: ['proofread', 'paraphrase and cite', 'outline a rubric', 'submit a claim'],
    answerIndex: 1,
  },
];

interface LevelPlan {
  cefr: string;
  titleCN: string;
  titleTW: string;
  summaryCN: string;
  summaryTW: string;
  track: StudyTrack;
  planScenes: Array<{ day: string; slug: string; titleCN: string; titleTW: string }>;
}

function getLevelPlan(score: number): LevelPlan {
  if (score <= 3) {
    return {
      cefr: 'A1–A2 场景启蒙期',
      titleCN: '日常核心高频起步路线',
      titleTW: '日常核心高頻起步路線',
      summaryCN: '你正处于建立「画面 → 声音」直觉的黄金阶段！每天只需 3 分钟，从生活最高频的厨房、问候、水果与教室场景建立开口自信。',
      summaryTW: '你正處於建立「畫面 → 聲音」直覺的黃金階段！每天只需 3 分鐘，從生活最高頻的廚房、問候、水果與教室場景建立開口自信。',
      track: 'k12',
      planScenes: [
        { day: 'Day 1–3', slug: 'kitchen-vocabulary', titleCN: '3.6 3D 粘土厨房全景', titleTW: '3.6 3D 黏土廚房全景' },
        { day: 'Day 4–6', slug: 'meeting-and-greeting', titleCN: '1.1 见面问候与寒暄', titleTW: '1.1 見面問候與寒暄' },
        { day: 'Day 7–10', slug: 'fruit-market', titleCN: '4.2 缤纷水果与挑选', titleTW: '4.2 繽紛水果與挑選' },
        { day: 'Day 11–14', slug: 'classroom-everyday', titleCN: '1.4 3D 粘土现代教室', titleTW: '1.4 3D 黏土現代教室' },
      ],
    };
  }
  if (score <= 6) {
    return {
      cefr: 'A2–B1 实用流利进阶期',
      titleCN: '地道口语 & 核心 3000 提速路线',
      titleTW: '道地口語 & 核心 3000 提速路線',
      summaryCN: '你已有扎实基础，下一步重点是消灭中式搭配、攻克美式点单、洗护、机场通关与家庭情绪表达，向流利沟通冲刺！',
      summaryTW: '你已有紮實基礎，下一步重點是消滅中式搭配、攻克美式點餐、洗護、機場通關與家庭情緒表達，向流利溝通衝刺！',
      track: 'exam',
      planScenes: [
        { day: 'Day 1–3', slug: 'coffee-shop-menu', titleCN: '4.12 3D 咖啡馆点单', titleTW: '4.12 3D 咖啡館點餐' },
        { day: 'Day 4–6', slug: 'wardrobe-clothing-care', titleCN: '5.2 3D 衣橱与洗护', titleTW: '5.2 3D 衣櫥與洗護' },
        { day: 'Day 7–10', slug: 'airport-travel-hub', titleCN: '8.9 3D 国际机场通关', titleTW: '8.9 3D 國際機場通關' },
        { day: 'Day 11–14', slug: 'recreation-sports-hobbies', titleCN: '12.15 3D 户外与运动', titleTW: '12.15 3D 戶外與運動' },
      ],
    };
  }
  return {
    cefr: 'B1–B2 职场与海外实战期',
    titleCN: '留学 / 外企职场 / AWL 学术高阶路线',
    titleTW: '留學 / 外商職場 / AWL 學術高階路線',
    summaryCN: '你的英语感知非常出色！直接锁定海外医疗保险、网络安全、外企面试谈判、IT 协作与学术研究，精准突破高级盲区。',
    summaryTW: '你的英語感知非常出色！直接鎖定海外醫療保險、網路安全、外商面試談判、IT 協作與學術研究，精準突破高級盲區。',
    track: 'abroad',
    planScenes: [
      { day: 'Day 1–3', slug: 'health-insurance-clinic', titleCN: '6.12 3D 医保与诊所', titleTW: '6.12 3D 醫保與診所' },
      { day: 'Day 4–6', slug: 'community-cyber-safety', titleCN: '7.10 3D 社区与网络安全', titleTW: '7.10 3D 社區與網路安全' },
      { day: 'Day 7–10', slug: 'job-interview-soft-skills', titleCN: '9.9 3D 英文求职面试', titleTW: '9.9 3D 英文求職面試' },
      { day: 'Day 11–14', slug: 'academic-writing-research', titleCN: '11.2 3D 学术写作与科研', titleTW: '11.2 3D 學術寫作與科研' },
    ],
  };
}

export function PlacementQuizClient() {
  const { locale, setStudyTrack } = useAppState();
  const isTW = locale === 'zh-TW';
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [trackApplied, setTrackApplied] = useState(false);

  const currentQ = QUESTIONS[step];
  const progressPct = finished ? 100 : Math.round((step / QUESTIONS.length) * 100);

  const handleSelect = (idx: number) => {
    const ok = idx === currentQ.answerIndex;
    const nextScore = ok ? score + 1 : score;
    if (ok) {
      playCorrectChime(2);
    } else {
      playWrongBuzz();
    }
    setScore(nextScore);

    if (step + 1 >= QUESTIONS.length) {
      setFinished(true);
      playCelebrationFanfare();
    } else {
      setStep((s) => s + 1);
    }
  };

  const plan = getLevelPlan(score);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 font-mono-code text-xs font-bold text-[var(--color-primary)]">
          <Sparkles className="h-3.5 w-3.5" />
          60-Second CEFR Scene Placement · Zero Login
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {isTW ? '60 秒英語實景定級 & 14 天通關計畫' : '60 秒英语实景定级 & 14 天通关计划'}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          {isTW
            ? '8 道真實生活與職場情境題，免註冊即刻測出 CEFR 等級並配對最適合你的 3D 粘土學習路徑。'
            : '8 道真实生活与职场情境题，免注册即刻测出 CEFR 等级并匹配最适合你的 3D 粘土学习路径。'}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
        <div
          className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-300"
          style={{ width: `${Math.max(8, progressPct)}%` }}
        />
      </div>

      {!finished ? (
        <div
          data-testid="placement-question-card"
          className="mt-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-md sm:p-8"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
            <span>
              {isTW ? `第 ${step + 1} / ${QUESTIONS.length} 題` : `第 ${step + 1} / ${QUESTIONS.length} 题`}
            </span>
            <span className="rounded-md bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono-code text-[var(--color-accent)]">
              CEFR {currentQ.cefr}
            </span>
          </div>

          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            {isTW ? currentQ.promptTW : currentQ.promptCN}
          </h2>

          {currentQ.audioWord && (
            <button
              type="button"
              onClick={() => speakText(currentQ.audioWord!)}
              className="btn-tactile mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-b-[#0A4F4A] bg-[var(--color-primary)] px-5 text-sm font-bold text-white cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {isTW ? '點擊收聽真人發音' : '点击收听真人发音'}
            </button>
          )}

          <div className="mt-5 space-y-2.5">
            {currentQ.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(idx)}
                className="flex min-h-[50px] w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-left text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/40 cursor-pointer"
              >
                <span>{opt}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          data-testid="placement-result-card"
          className="mt-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-md sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-full bg-[var(--color-primary-soft)] px-3 py-1 font-mono-code text-xs font-extrabold text-[var(--color-primary)]">
                {plan.cefr}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {isTW ? plan.titleTW : plan.titleCN}
              </h2>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)] px-5 py-3 text-center">
              <div className="font-mono-code text-2xl font-extrabold text-[var(--color-primary)]">
                {score} / {QUESTIONS.length}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">{isTW ? '診斷得分' : '诊断得分'}</div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {isTW ? plan.summaryTW : plan.summaryCN}
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setStudyTrack(plan.track);
                setTrackApplied(true);
              }}
              className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-b-[#9A3412] bg-[var(--color-accent)] px-5 text-xs font-bold text-white cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {trackApplied
                ? isTW
                  ? '已將首頁學習軌道切換為此推薦方案 ✓'
                  : '已将首页学习轨道切换为此推荐方案 ✓'
                : isTW
                  ? '一鍵套用為我的首頁專屬學習軌道'
                  : '一键设为我的首页专属学习轨道'}
            </button>
          </div>

          {/* 14-Day Guided 3D Clay Scene Roadmap */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {isTW ? '為你訂製的 14 天 3 分鐘速通路線（點擊直接開練）' : '为你定制的 14 天 3 分钟速通路线（点击直接开练）'}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {plan.planScenes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/scenes/${item.slug}?mode=focus`}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition hover:border-[var(--color-primary)] hover:shadow-sm"
                >
                  <div>
                    <div className="font-mono-code text-[11px] font-bold text-[var(--color-primary)]">
                      {item.day}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                      {isTW ? item.titleTW : item.titleCN}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setScore(0);
                setFinished(false);
                setTrackApplied(false);
              }}
              className="inline-flex items-center gap-1 font-semibold text-[var(--text-muted)] hover:text-[var(--color-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isTW ? '重新測評' : '重新测评'}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-bold text-[var(--color-primary)] hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              {isTW ? '返回 12 大領域全景地圖' : '返回 12 大领域全景地图'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
