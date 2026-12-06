# SceneLex MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build SceneLex Phase 1 MVP — a 100% free, zero-login, static-first interactive visual-scene English learning web application inspired by the 12-unit / 168-topic / dual-track (noun + action) pedagogy of *Oxford Picture Dictionary 3rd Edition*, featuring original layered interactive SVG scenes, 4 learning modes, local-first FSRS spaced repetition, Verb Lab, Programmatic SEO word pages, and a deterministic Wordle-style Daily Scene Challenge.

**Architecture:** Next.js 15 App Router configured with `output: 'export'` for zero-OpEx static hosting (Cloudflare Pages / Vercel / GitHub Pages). All curriculum, 12-unit × 168-topic catalog metadata, 3 flagship fully-simulated original SVG scenes (`kitchen-vocabulary`, `coffee-shop-menu`, `health-insurance-clinic`), and Verb Guide datasets live as strongly-typed static TypeScript modules driving pre-rendered HTML pages with `DefinedTerm` / `LearningResource` JSON-LD. User mastery, streaks, and FSRS review schedules run 100% client-side in `localStorage` via `ts-fsrs` with JSON backup/restore and Anki CSV export.

**Tech Stack:** Next.js 15 (App Router, `output: 'export'`), React 19, TypeScript 5, Tailwind CSS v4, `ts-fsrs`, `lucide-react`, Vitest, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.

**Spec:** [visual_english_platform_design.md](file:///C:/Users/yusho/.gemini/antigravity/brain/45ce19dc-533a-43d0-8fe6-3fc7d6e53477/visual_english_platform_design.md)

## Global Constraints

- **100% Free & Zero-OpEx:** Static export (`output: 'export'`), zero mandatory backend/database, zero login wall, zero ads, zero paywalls, zero paid runtime AI API calls.
- **Copyright Safety:** 100% original inline SVG scene artwork, original example sentences, original dialogues, and original story text (no OUP scanned images or copied prose).
- **Editorial Playful Visual System:**
  - Light canvas `#F8FAFC`, card `#FFFFFF`, primary teal `#0D9488`, accent amber `#D97706`, positive `#16A34A`, error `#DC2626`, foreground `#0F172A`, muted `#475569`.
  - Dark mode canvas `#0B1120`, card `#1E293B`, primary `#2DD4BF`, accent `#F59E0B`, foreground `#F8FAFC`, muted `#94A3B8`.
  - 12 distinct unit theme accents corresponding to Units 1–12.
  - Fonts: `Newsreader` (display/story serif), `Plus Jakarta Sans` + `Noto Sans SC` / `Noto Sans TC` (bilingual UI), `JetBrains Mono` (IPA phonetics/shortcuts/stats).
- **Bilingual Support:** Instant Simplified Chinese (`zh-CN`) / Traditional Chinese (`zh-TW`) toggle persisted locally.
- **Accessibility & UX:** WCAG AA ≥ 4.5:1 contrast, ≥ 44×44px interactive touch targets, visible focus rings, `prefers-reduced-motion` respected, keyboard shortcuts on scene page (`Space` replay audio, `ArrowLeft`/`ArrowRight` cycle items, `H` toggle Chinese, `B` toggle Blind Recall).
- **Dual-Track Visual Coding:** Circular teal badges (`1, 2, 3...`) for objects/nouns/adjectives (`kind: 'object'`); square amber badges (`A, B, C...`) for verbs/actions/phrases (`kind: 'action'`).
- **Node Toolchain:** Use `npm` (`node v25.2.1`, `npm 11.6.2`).

## Review Focus

1. **Corrupted or schema-drifted `localStorage` state:** Malformed JSON or missing keys in `scenelex_state_v1` must never throw during hydration or review; storage must safely fall back to a clean default state and validate imported JSON backups before overwriting (tested in Task 3).
2. **Missing or asynchronous `window.speechSynthesis`:** Headless browsers or Safari before `voiceschanged` fires may have undefined `speechSynthesis` or an empty voice list; speech playback must resolve cleanly without throwing and report unavailable status for UI fallback (tested in Task 4).
3. **Daily Challenge date determinism & small-pool safety:** `getDailyChallenge(dateStr, scenes)` must deterministically generate the exact same ordered challenge for any `YYYY-MM-DD` date string globally, and must clamp cleanly when available vocab items are fewer than the requested count without infinite loops (tested in Task 4).
4. **Rapid double-click / key-spam race conditions in Blind Recall & Sentence Lab:** Clicking an already-solved hotspot or rapidly triggering answers during transition feedback must not double-increment scores, streak counts, or skip questions (tested in Task 6).
5. **Static export completeness & safe bilingual search:** All `/scenes/[slug]` and `/words/[slug]` routes must be returned by `generateStaticParams()` with zero dynamic server fallbacks, and bilingual search must safely handle regex metacharacters (`(`, `[`, `*`, `?`) while matching English, Simplified Chinese, and Traditional Chinese case-insensitively (tested in Task 2 & Task 8).

---

## File Structure

```text
├── next.config.ts                                   # Static export (output: 'export'), unoptimized images
├── package.json                                     # Dependencies + npm scripts (dev, build, test)
├── tsconfig.json                                    # Strict TypeScript + @/* path alias
├── vitest.config.ts                                 # Vitest + jsdom + React plugin setup
├── src/
│   ├── types/scenelex.ts                            # Core domain types
│   ├── data/
│   │   ├── units.ts                                 # All 12 Units + complete 168-topic catalog + 12 unit theme colors
│   │   ├── scenes/
│   │   │   ├── kitchen.ts                           # Flagship Scene 1: Unit 3.6 A Kitchen (16 objects + 4 actions)
│   │   │   ├── coffee-shop.ts                       # Flagship Scene 2: Unit 4.12 A Coffee Shop (12 objects + 4 actions)
│   │   │   ├── health-insurance.ts                  # Flagship Scene 3: Unit 6.12 Health Clinic & Insurance (10 objects + 4 actions)
│   │   │   └── index.ts                             # Scene registry, slug lookup, all-words index
│   │   └── verbs.ts                                 # Verb Guide (4 regular spelling patterns + US irregular verb triples)
│   ├── lib/
│   │   ├── search.ts                                # Safe bilingual search (EN / zh-CN / zh-TW + tag/unit/kind filters)
│   │   ├── fsrs-store.ts                            # Local-first state, ts-fsrs scheduling, streak logic, JSON backup, Anki CSV
│   │   ├── speech.ts                                # Zero-cost Web Speech API wrapper (en-US / en-GB, 0.75x / 1.0x, safe fallback)
│   │   └── daily-challenge.ts                       # Deterministic date-seeded Daily Scene Challenge + Wordle share card
│   ├── context/AppStateProvider.tsx                 # React Context wiring fsrs-store, zh-CN/zh-TW locale, dark/light theme
│   ├── components/
│   │   ├── layout/Navbar.tsx & Footer.tsx           # Sticky nav (Atlas, Daily, Review badge, Verb Lab, locale, theme)
│   │   ├── illustrations/                           # Original layered SVG artworks (Kitchen, CoffeeShop, HealthClinic)
│   │   ├── scene/                                   # LivingSceneCanvas + 4-mode panels + SceneStudioClient
│   │   ├── atlas/                                   # MasteryAtlasGrid + GlobalSearchBar
│   │   ├── daily/DailyChallengeClient.tsx           # 60s Daily Scene Challenge + share poster
│   │   ├── review/ReviewDeckClient.tsx              # FSRS flashcard review + Anki CSV + JSON backup/restore
│   │   └── verbs/VerbLabClient.tsx                  # Interactive 4-pattern regular & irregular verb drill
│   └── app/
│       ├── layout.tsx & globals.css                 # Root layout, Google Fonts, Editorial Playful theme tokens
│       ├── page.tsx                                 # Editorial Hero + Global Search + 12-Unit Visual Mastery Atlas
│       ├── scenes/[slug]/page.tsx                   # Static-generated Scene Learning Studio + LearningResource JSON-LD
│       ├── words/[slug]/page.tsx                    # Static-generated Programmatic SEO Word page + DefinedTerm JSON-LD
│       ├── daily/page.tsx                           # Daily Scene Challenge page
│       ├── review/page.tsx                          # FSRS Personal Review & Backup page
│       └── verbs/page.tsx                           # Interactive Verb Guide Lab page
└── tests/
    ├── setup.ts
    ├── catalog-search.test.ts
    ├── fsrs-store.test.ts
    ├── speech-and-daily.test.ts
    ├── living-canvas.test.tsx
    └── scene-studio.test.tsx
```

---

### Task 1: Project Scaffolding, Static Export Config, Design Tokens & Test Harness

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, `tests/setup.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`

**Interfaces:**
- Consumes: none
- Produces:
  - Working `npm run test` (Vitest + jsdom) and `npm run build` (`output: 'export'` → `out/`).
  - Editorial Playful CSS variables (`--bg-canvas`, `--bg-card`, `--color-primary`, `--color-accent`, `--text-primary`, `--text-muted`) with `.dark` and `prefers-reduced-motion` support.

- [ ] **Step 1:** Initialize git (`git init`) and create `package.json`, `next.config.ts` (`output: 'export'`, `images: { unoptimized: true }`), `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, and `tests/setup.ts`.
- [ ] **Step 2:** Run `npm install` and confirm clean dependency installation.
- [ ] **Step 3:** Create `src/app/globals.css`, minimal `src/app/layout.tsx` (loading `Newsreader`, `Plus_Jakarta_Sans`, `Noto_Sans_SC`, `JetBrains_Mono`), and starter `src/app/page.tsx`.
- [ ] **Step 4:** Run `npm run build` and verify `out/index.html` is generated with exit code 0.
- [ ] **Step 5:** Commit scaffolding (`chore: scaffold Next.js static export app, Editorial Playful tokens, and Vitest`).

---

### Task 2: Domain Types, 12-Unit × 168-Topic Catalog, 3 Flagship Scenes, Verb Dataset & Safe Bilingual Search

**Files:**
- Create: `src/types/scenelex.ts`, `src/data/units.ts`, `src/data/scenes/kitchen.ts`, `src/data/scenes/coffee-shop.ts`, `src/data/scenes/health-insurance.ts`, `src/data/scenes/index.ts`, `src/data/verbs.ts`, `src/lib/search.ts`
- Test: `tests/catalog-search.test.ts`

**Interfaces:**
- Consumes: none
- Produces:
  - `UNITS: UnitMeta[]` (12 units, 168 topics), `TOTAL_TOPICS = 168`, `getUnitById(id: string)`
  - `SCENES: SceneData[]` (`kitchen-vocabulary`, `coffee-shop-menu`, `health-insurance-clinic`), `getSceneBySlug(slug: string)`, `getAllVocab()`, `getVocabBySlug(slug: string)`
  - `REGULAR_VERBS: VerbEntry[]` (patterns `1 | 2 | 3 | 4`), `IRREGULAR_VERBS: VerbEntry[]`
  - `searchCatalog(query: string, filters?: SearchFilters): SearchResult`

- [ ] **Step 1: Write the failing test in `tests/catalog-search.test.ts`**
  Asserts 12 units & exactly 168 topics; 3 flagship scenes each with ≥10 objects + ≥4 actions + ≥3 grammar exercises + ≥2 story paragraphs + ≥1 dialogue; all 4 regular verb patterns & ≥30 irregular verbs; case-insensitive EN / `zh-CN` / `zh-TW` search, AWL tag filter, and safe handling of regex metacharacters `[(*+?\`.
- [ ] **Step 2:** Run `npm run test -- tests/catalog-search.test.ts` → verify FAIL.
- [ ] **Step 3:** Implement `src/types/scenelex.ts`, `src/data/units.ts`, all 3 original scenes, `src/data/verbs.ts`, and `src/lib/search.ts`.
- [ ] **Step 4:** Run `npm run test -- tests/catalog-search.test.ts` → verify PASS.
- [ ] **Step 5:** Commit (`feat: add 12-unit 168-topic catalog, 3 flagship scenes, verb guide, and bilingual search`).

---

### Task 3: Local-First FSRS Spaced Repetition Store, Streak Engine, JSON Backup & Anki CSV Exporter

**Files:**
- Create: `src/lib/fsrs-store.ts`
- Test: `tests/fsrs-store.test.ts`

**Interfaces:**
- Consumes: `VocabItem`, `Locale`, `UserState` from `src/types/scenelex.ts`; `ts-fsrs` (`fsrs`, `createEmptyCard`, `Rating`).
- Produces: `STORAGE_KEY = 'scenelex_state_v1'`, `createInitialState`, `loadUserState`, `saveUserState`, `markWordMastered`, `enqueueForReview`, `recordReviewRating`, `getDueReviewIds`, `updateDailyStreak`, `exportStateJson`, `importStateJson`, `exportAnkiCsv`.

- [ ] **Step 1: Write the failing test in `tests/fsrs-store.test.ts`**
  Asserts safe recovery from corrupted/partial `localStorage` JSON; FSRS due queue progression after Good rating; streak increment / same-day idempotency / gap reset; JSON export/import round-trip & invalid JSON rejection; valid quoted Anki CSV output.
- [ ] **Step 2:** Run `npm run test -- tests/fsrs-store.test.ts` → verify FAIL.
- [ ] **Step 3:** Implement `src/lib/fsrs-store.ts`.
- [ ] **Step 4:** Run `npm run test -- tests/fsrs-store.test.ts` → verify PASS.
- [ ] **Step 5:** Commit (`feat: add local-first FSRS spaced repetition store, streaks, and Anki export`).

---

### Task 4: Zero-Cost Speech Engine & Deterministic Daily Scene Challenge Engine

**Files:**
- Create: `src/lib/speech.ts`, `src/lib/daily-challenge.ts`
- Test: `tests/speech-and-daily.test.ts`

**Interfaces:**
- Consumes: `SceneData`, `Locale` from `src/types/scenelex.ts`.
- Produces: `speakText(text, options?)`, `stopSpeech()`, `getTodayDateString(now?)`, `getDailyChallenge(dateStr, scenes, count?)`, `formatDailyShareCard(challenge, results, locale)`.

- [ ] **Step 1: Write the failing test in `tests/speech-and-daily.test.ts`**
  Asserts graceful degradation when `speechSynthesis` is missing; deterministic identical challenges for any `YYYY-MM-DD`; safe clamping when `count` exceeds scene hotspots; Wordle-style `🟩🟩🟥🟩🟩` share card formatting.
- [ ] **Step 2:** Run `npm run test -- tests/speech-and-daily.test.ts` → verify FAIL.
- [ ] **Step 3:** Implement `src/lib/speech.ts` and `src/lib/daily-challenge.ts`.
- [ ] **Step 4:** Run `npm run test -- tests/speech-and-daily.test.ts` → verify PASS.
- [ ] **Step 5:** Commit (`feat: add zero-cost speech wrapper and deterministic daily challenge engine`).

---

### Task 5: Original Layered SVG Scene Artworks & Interactive Living Scene Canvas

**Files:**
- Create: `src/components/illustrations/KitchenArtwork.tsx`, `src/components/illustrations/CoffeeShopArtwork.tsx`, `src/components/illustrations/HealthClinicArtwork.tsx`, `src/components/illustrations/SceneArtworkRegistry.tsx`, `src/components/scene/LivingSceneCanvas.tsx`
- Test: `tests/living-canvas.test.tsx`

**Interfaces:**
- Consumes: `SceneData`, `Hotspot`, `Locale`.
- Produces: `LivingSceneCanvas` supporting hover outlines, circular teal noun badges (`1..N`), square amber action badges (`A..D`), zoom (`1x / 1.35x / 1.75x`), mastery visual highlights, and blind mode hiding all text labels while preserving accessible hit targets.

- [ ] **Step 1: Write the failing test in `tests/living-canvas.test.tsx`**
  Asserts interactive hotspot buttons render for both objects and actions and fire `onSelectHotspot`; asserts `blindMode={true}` hides English/Chinese text labels while keeping all interactive hit targets clickable.
- [ ] **Step 2:** Run `npm run test -- tests/living-canvas.test.tsx` → verify FAIL.
- [ ] **Step 3:** Implement the 3 original editorial SVG illustrations (`viewBox="0 0 1200 760"`) and `LivingSceneCanvas`.
- [ ] **Step 4:** Run `npm run test -- tests/living-canvas.test.tsx` → verify PASS.
- [ ] **Step 5:** Commit (`feat: add original SVG scene artworks and interactive LivingSceneCanvas`).

---

### Task 6: 4-Mode Scene Learning Studio & Keyboard Shortcuts

**Files:**
- Create: `src/context/AppStateProvider.tsx`, `src/components/scene/VocabDetailCard.tsx`, `src/components/scene/BlindRecallPanel.tsx`, `src/components/scene/SentenceGrammarLab.tsx`, `src/components/scene/StoryDialogueLab.tsx`, `src/components/scene/SceneStudioClient.tsx`
- Test: `tests/scene-studio.test.tsx`

**Interfaces:**
- Consumes: `LivingSceneCanvas`, `fsrs-store.ts`, `speech.ts`, `SceneData`.
- Produces: `AppStateProvider`, `useAppState()`, and `SceneStudioClient({ scene })` supporting Explore, Blind Recall (with anti-double-click guard), Sentence & Grammar Lab, Story & Branching Dialogue + zero-cost "Copy AI Roleplay Prompt", and keyboard shortcuts (`Space`, `ArrowLeft`, `ArrowRight`, `H`, `B`).

- [ ] **Step 1: Write the failing test in `tests/scene-studio.test.tsx`**
  Asserts switching across all 4 tabs; rapid double-click on correct hotspot in Blind Recall increments score exactly once; keyboard shortcut `b` toggles Blind Recall cleanly.
- [ ] **Step 2:** Run `npm run test -- tests/scene-studio.test.tsx` → verify FAIL.
- [ ] **Step 3:** Implement `AppStateProvider` and all 4 Studio panels.
- [ ] **Step 4:** Run `npm run test -- tests/scene-studio.test.tsx` → verify PASS.
- [ ] **Step 5:** Commit (`feat: add 4-mode SceneStudioClient with blind recall guard and keyboard shortcuts`).

---

### Task 7: Full Site Pages — Homepage, 12-Unit Mastery Atlas, Programmatic Word SEO Pages, Daily Challenge, FSRS Review & Verb Lab

**Files:**
- Create: `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/components/atlas/MasteryAtlasGrid.tsx`, `src/components/atlas/GlobalSearchBar.tsx`, `src/components/daily/DailyChallengeClient.tsx`, `src/components/review/ReviewDeckClient.tsx`, `src/components/verbs/VerbLabClient.tsx`, `src/app/scenes/[slug]/page.tsx`, `src/app/words/[slug]/page.tsx`, `src/app/daily/page.tsx`, `src/app/review/page.tsx`, `src/app/verbs/page.tsx`
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`

**Interfaces:**
- Consumes: All data modules, `AppStateProvider`, `SceneStudioClient`, `fsrs-store`, `daily-challenge`, `searchCatalog`, `verbs`.
- Produces: Complete static-exported site with `generateStaticParams()` on `/scenes/[slug]` and `/words/[slug]`, `LearningResource` & `DefinedTerm` JSON-LD, bilingual search, 12-unit × 168-topic Visual Mastery Atlas, Daily Challenge share poster, FSRS Review Deck + Anki CSV / JSON backup, and interactive Verb Lab.

- [ ] **Step 1:** Build `Navbar`, `Footer`, `GlobalSearchBar`, and `MasteryAtlasGrid`.
- [ ] **Step 2:** Build Homepage (`src/app/page.tsx`) and static `/scenes/[slug]` & `/words/[slug]` pages with JSON-LD.
- [ ] **Step 3:** Build `/daily`, `/review`, and `/verbs` pages.
- [ ] **Step 4:** Run `npm run test` and `npm run build` → verify all tests pass and static export creates `out/` cleanly.
- [ ] **Step 5:** Commit (`feat: complete SceneLex homepage, 12-unit atlas, pSEO word pages, daily challenge, FSRS review, and verb lab`).

---

### Task 8: Static Output Audit, Typecheck & Visual Verification

**Files:**
- Modify: any files needing polish fixes found during verification

**Interfaces:**
- Consumes: built `out/` static bundle.
- Produces: verified production static export and responsive visual polish.

- [ ] **Step 1:** Verify `out/` contains all static HTML pages (`/`, `/daily`, `/review`, `/verbs`, 3 `/scenes/*`, all `/words/*`) and valid `<script type="application/ld+json">` tags.
- [ ] **Step 2:** Run `npx tsc --noEmit` and `npm run test` → verify 0 errors and 100% pass rate.
- [ ] **Step 3:** Start local preview server and verify key flows visually (Homepage, Kitchen 4-Mode Studio, Daily Challenge, Dark Mode, Mobile 375px layout).
- [ ] **Step 4:** Commit any final polish fixes (`chore: verify static build, structured data, and visual polish`).
