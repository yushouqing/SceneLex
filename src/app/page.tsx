import Link from 'next/link';
import { ArrowRight, CalendarCheck, Sparkles, Volume2, BookMarked, Layers } from 'lucide-react';
import { SCENES, getAllVocab } from '@/data/scenes';
import { TOTAL_TOPICS, UNITS } from '@/data/units';
import { GlobalSearchBar } from '@/components/atlas/GlobalSearchBar';
import { MasteryAtlasGrid } from '@/components/atlas/MasteryAtlasGrid';
import { SceneArtwork } from '@/components/illustrations/SceneArtworkRegistry';

export default function HomePage() {
  const liveVocabCount = getAllVocab().length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              100% 免费公益 · 免登录 · 零广告 · 本地 FSRS 记忆引擎
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl">
              把整座英语世界，
              <span className="text-[var(--color-primary)]">画成可点击的活体场景</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              告别枯燥字母表与死记硬背。源自牛津图解教学法，覆盖{' '}
              <strong className="text-[var(--text-primary)]">{UNITS.length} 大人生领域 × {TOTAL_TOPICS} 个实景主题</strong>
              ——用「圆圈名词 ①②③ + 方框动词 A B C」双轨交互画面，实现<strong className="text-[var(--text-primary)]">看图点读 → 盲测找物 → 动静拼句 → 情景实战</strong>四步极速掌握。
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/scenes/kitchen-vocabulary"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--color-primary-hover)]"
              >
                立即体验「美式厨房」交互场景
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/daily"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[var(--color-accent)] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--color-accent-hover)]"
              >
                <CalendarCheck className="h-4 w-4" />
                玩今日 60 秒盲测挑战
              </Link>
            </div>

            {/* Key Value Pillars */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs">
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-primary)]">4 模式</div>
                <div className="text-[var(--text-muted)]">点读 / 盲测 / 拼句 / 故事</div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-accent)]">{liveVocabCount}+</div>
                <div className="text-[var(--text-muted)]">首批精制互动词条</div>
              </div>
              <div>
                <div className="font-mono-code text-lg font-bold text-[var(--text-primary)]">¥0</div>
                <div className="text-[var(--text-muted)]">永久免费 · Anki 导出</div>
              </div>
            </div>
          </div>

          {/* Interactive Preview Card */}
          <div className="lg:col-span-6">
            <Link
              href="/scenes/kitchen-vocabulary"
              className="group block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] shadow-md transition hover:border-[var(--color-primary)] hover:shadow-lg"
            >
              <div className="relative aspect-[1200/760] w-full">
                <svg viewBox="0 0 1200 760" className="h-full w-full" aria-label="Interactive Kitchen Preview">
                  <SceneArtwork sceneId="unit-03-kitchen" />
                </svg>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-[var(--bg-card)]/95 px-4 py-2.5 text-xs shadow-lg backdrop-blur">
                  <span className="font-semibold text-[var(--text-primary)]">
                    🍳 3.6 A Kitchen · 16 物品 + 4 动作可点击发声
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[var(--color-primary)] group-hover:translate-x-0.5 transition">
                    点击进入 <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Instant Bilingual Search */}
      <section className="mt-8" aria-label="Bilingual search">
        <GlobalSearchBar />
      </section>

      {/* 3 Flagship Interactive Scenes Showcase */}
      <section className="mt-10" aria-labelledby="flagship-heading">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              Flagship Interactive Living Scenes
            </span>
            <h2 id="flagship-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              首批王牌全功能交互场景（即点即学）
            </h2>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SCENES.map((scene) => {
            const objCount = scene.hotspots.filter((h) => h.kind === 'object').length;
            const actCount = scene.hotspots.filter((h) => h.kind === 'action').length;
            return (
              <Link
                key={scene.slug}
                href={`/scenes/${scene.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
              >
                <div className="relative aspect-[1200/760] w-full bg-[var(--bg-muted)]">
                  <svg viewBox="0 0 1200 760" className="h-full w-full" aria-hidden="true">
                    <SceneArtwork sceneId={scene.id} />
                  </svg>
                  <span
                    className="absolute left-3 top-3 rounded-lg px-2.5 py-1 font-mono-code text-xs font-bold text-white shadow"
                    style={{ backgroundColor: scene.accentColor }}
                  >
                    {scene.topicCode}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)]">
                    {scene.title.en} · {scene.title.zhCN}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {scene.subtitle.zhCN}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <span className="font-mono-code text-[var(--text-muted)]">
                      ① {objCount} 物品 · A {actCount} 动作
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[var(--color-primary)]">
                      开始学习 <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Feature Highlights Strip */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <Volume2 className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">美/英双音 + 0.75x 慢速跟读</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            每个词与例句均支持浏览器即时发声与 IPA 音标对照，按 Space 键随时复读，真正做到听视觉同步锚定。
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <BookMarked className="h-6 w-6 text-[var(--color-accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">新一代 FSRS 间隔重复记忆</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            盲测答错的词自动进入本地复习队列，支持一键导出 Anki CSV 词卡与 JSON 备份，不绑定任何账号。
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <Layers className="h-6 w-6 text-[var(--color-primary)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">Core 3000 & AWL 学术双标</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            高频生活核心词与学术词族一目了然，搭配互动动词变形实验室，打通日常、职场与学术英语断层。
          </p>
        </div>
      </section>

      {/* Full 12-Unit × 168-Topic Mastery Atlas */}
      <MasteryAtlasGrid />
    </div>
  );
}
