import { describe, it, expect } from 'vitest';
import { speakText, stopSpeech } from '@/lib/speech';
import { getDailyChallenge, formatDailyShareCard } from '@/lib/daily-challenge';
import { SCENES } from '@/data/scenes';

describe('Speech Engine & Daily Scene Challenge', () => {
  it('degrades gracefully when speechSynthesis is unavailable', () => {
    const res = speakText('blender', { accent: 'en-US', rate: 0.75 });
    expect(typeof res.supported).toBe('boolean');
    expect(() => stopSpeech()).not.toThrow();
  });

  it('generates identical deterministic challenges for the same YYYY-MM-DD date', () => {
    const c1 = getDailyChallenge('2026-12-05', SCENES, 10);
    const c2 = getDailyChallenge('2026-12-05', SCENES, 10);
    expect(c1.challengeNumber).toBe(c2.challengeNumber);
    expect(c1.scene.slug).toBe(c2.scene.slug);
    expect(c1.items.map((i) => i.id)).toEqual(c2.items.map((i) => i.id));
    expect(c1.items).toHaveLength(10);
  });

  it('clamps cleanly if requested item count exceeds scene hotspots', () => {
    const c = getDailyChallenge('2026-12-05', SCENES, 999);
    expect(c.items.length).toBe(c.scene.hotspots.length);
  });

  it('formats a Wordle-style bilingual share card with green/red squares', () => {
    const c = getDailyChallenge('2026-12-05', SCENES, 5);
    const text = formatDailyShareCard(c, [true, true, false, true, true], 'zh-CN');
    expect(text).toContain('🟩🟩🟥🟩🟩');
    expect(text).toContain('4/5');
  });
});
