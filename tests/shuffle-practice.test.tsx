import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { SceneStudioClient } from '@/components/scene/SceneStudioClient';
import { FocusSessionOverlay } from '@/components/scene/FocusSessionOverlay';
import { DictationShadowingLab } from '@/components/scene/DictationShadowingLab';
import { SentenceGrammarLab } from '@/components/scene/SentenceGrammarLab';
import { getSceneBySlug } from '@/data/scenes';
import { shuffleArray, shuffleAvoidingSameOrder } from '@/lib/shuffle';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('Shuffled Practice & Memory Testing Flows', () => {
  it('shuffleArray returns a non-mutated permutation and shuffleAvoidingSameOrder always differs for length > 1', () => {
    const original = ['1', '2', '3', '4', '5'];
    const copy = [...original];

    // Even when Math.random is deterministic and would leave Fisher-Yates unchanged
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);
    const same = shuffleArray(original);
    expect(same).toEqual(original);
    expect(same).not.toBe(original);

    const shuffled = shuffleAvoidingSameOrder(original);
    expect(shuffled).not.toEqual(original);
    expect([...shuffled].sort()).toEqual([...original].sort());
    expect(original).toEqual(copy);
  });

  it('FocusSessionOverlay shuffles batch learn words AND tests quiz words in a different order from learn', () => {
    vi.useFakeTimers();
    const scene = getSceneBySlug('the-universe-astronomy')!;
    const authoredBadges = scene.hotspots.map((h) => h.badge);

    // Deterministic worst-case RNG forces rotation fallback so order is guaranteed different
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    render(
      <AppStateProvider>
        <FocusSessionOverlay
          scene={scene}
          nextScene={null}
          locale="zh-CN"
          masteredIds={new Set()}
          streakDays={1}
          onMarkMastered={() => {}}
          onRecordMistake={() => {}}
          onClose={() => {}}
        />
      </AppStateProvider>
    );

    // Collect the 4-word learn order of batch 1
    const learnWords: string[] = [];
    for (let i = 0; i < 4; i++) {
      learnWords.push(screen.getByRole('heading', { level: 2 }).textContent!.trim());
      fireEvent.click(
        screen.getByRole('button', {
          name: i < 3 ? /下一个词/i : /开始本组 4 词听音检验/i,
        })
      );
    }

    const learnBadges = learnWords.map(
      (w) => scene.hotspots.find((h) => h.vocab.word === w)!.badge
    );
    expect(learnBadges).not.toEqual(authoredBadges.slice(0, 4));

    // Walk through all 4 quiz targets and confirm quiz order != learn order
    const quizBadges: string[] = [];
    for (let i = 0; i < 4; i++) {
      const badge = screen.getByTestId('focus-quiz-target').getAttribute('data-badge')!;
      quizBadges.push(badge);
      const hotspotBtn = screen.getByRole('button', { name: new RegExp(`^${badge}\\b`) });
      fireEvent.click(hotspotBtn);
      act(() => {
        vi.advanceTimersByTime(600);
      });
    }

    expect([...quizBadges].sort()).toEqual([...learnBadges].sort());
    expect(quizBadges).not.toEqual(learnBadges);
  });

  it('SceneStudioClient Blind Recall shuffles target queue on entry, variant switch, and reshuffle click', () => {
    vi.useFakeTimers();
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    const authoredBadges = scene.hotspots.map((h) => h.badge);

    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    render(
      <AppStateProvider>
        <SceneStudioClient scene={scene} />
      </AppStateProvider>
    );

    fireEvent.click(screen.getByRole('tab', { name: /闯关练/i }));
    const firstStandardBadge = screen.getByTestId('blind-target-badge').getAttribute('data-badge')!;
    expect(firstStandardBadge).not.toBe(authoredBadges[0]);

    // Step through first 4 targets to verify sequence differs from authored order
    const seenBadges: string[] = [];
    for (let i = 0; i < 4; i++) {
      const badge = screen.getByTestId('blind-target-badge').getAttribute('data-badge')!;
      seenBadges.push(badge);
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${badge}\\b`) }));
      act(() => {
        vi.advanceTimersByTime(500);
      });
    }
    expect(seenBadges).not.toEqual(authoredBadges.slice(0, 4));

    // Reshuffle button works and stays non-sequential
    fireEvent.click(screen.getByRole('button', { name: /重新洗牌/i }));
    expect(screen.getByTestId('blind-target-badge').getAttribute('data-badge')).not.toBe(
      authoredBadges[0]
    );

    // Switching to audio-only & silhouette also starts with non-sequential badge
    fireEvent.click(screen.getByRole('button', { name: /听音直连/i }));
    expect(screen.getByTestId('blind-target-badge').getAttribute('data-badge')).not.toBe(
      authoredBadges[0]
    );
    fireEvent.click(screen.getByRole('button', { name: /剪影记忆/i }));
    expect(screen.getByTestId('blind-target-badge').getAttribute('data-badge')).not.toBe(
      authoredBadges[0]
    );
  });

  it('DictationShadowingLab shuffles dictation order, reshuffles on button click, and keeps paper key aligned with broadcast', () => {
    vi.useFakeTimers();
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    const authoredBadges = scene.hotspots.map((h) => h.badge);

    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    render(
      <DictationShadowingLab
        scene={scene}
        locale="zh-CN"
        onSelectHotspot={() => {}}
        onMarkMastered={() => {}}
        onRecordMistake={() => {}}
      />
    );

    const firstStatus = screen.getByText(/#1 \/ \d+ · Badge /i).textContent!;
    expect(firstStatus).not.toContain(`Badge ${authoredBadges[0]}`);

    // Reshuffle rotates to another badge and resets score/index
    fireEvent.click(screen.getByRole('button', { name: /重新洗牌/i }));
    const secondStatus = screen.getByText(/#1 \/ \d+ · Badge /i).textContent!;
    expect(secondStatus).not.toBe(firstStatus);

    // Paper dictation broadcasts shuffled list and shows answer key in matching order
    fireEvent.click(screen.getByRole('button', { name: /纸笔连播/i }));
    fireEvent.click(screen.getByRole('button', { name: /开始连续听写/i }));
    fireEvent.click(screen.getByRole('button', { name: /核对答案/i }));
    const keyItems = screen.getAllByRole('listitem');
    expect(keyItems).toHaveLength(scene.hotspots.length);
    const firstKeyWord = keyItems[0].textContent!;
    expect(firstKeyWord).not.toContain(`1. ${scene.hotspots[0].vocab.word}`);
  });

  it('SentenceGrammarLab shuffles exercises and options and preserves grading on reshuffle', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    const firstAuthoredPrompt = scene.grammarExercises[0].prompt.zhCN;
    const firstAuthoredOptions = scene.grammarExercises[0].options;

    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    render(<SentenceGrammarLab scene={scene} locale="zh-CN" />);

    const promptLines = screen.getAllByText(/^#\d+ · /);
    expect(promptLines[0].textContent).not.toContain(firstAuthoredPrompt);

    // Verify options for the first authored exercise were shuffled
    const matchedIdx = promptLines.findIndex((el) =>
      el.textContent!.includes(firstAuthoredPrompt)
    );
    expect(matchedIdx).toBeGreaterThanOrEqual(0);
    const exCard = promptLines[matchedIdx].closest('div')!;
    const optionTexts = Array.from(exCard.querySelectorAll('button')).map(
      (b) => b.textContent!.trim()
    );
    expect(optionTexts).not.toEqual(firstAuthoredOptions);
    expect([...optionTexts].sort()).toEqual([...firstAuthoredOptions].sort());

    // Picking the correct option still scores 1
    fireEvent.click(
      Array.from(exCard.querySelectorAll('button')).find(
        (b) => b.textContent!.trim() === scene.grammarExercises[0].answer
      )!
    );
    expect(screen.getByText(new RegExp(`^1 / ${scene.grammarExercises.length}$`))).toBeInTheDocument();

    // Reshuffling clears answers and produces a new order
    fireEvent.click(screen.getByRole('button', { name: /重新洗牌/i }));
    expect(screen.getByText(new RegExp(`^0 / ${scene.grammarExercises.length}$`))).toBeInTheDocument();
    const afterPromptLines = screen.getAllByText(/^#\d+ · /);
    expect(afterPromptLines[0].textContent).not.toBe(promptLines[0].textContent);
  });
});
