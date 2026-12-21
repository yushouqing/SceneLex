import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppStateProvider } from '@/context/AppStateProvider';
import { AmbientSoundButton, AMBIENT_OPTIONS } from '@/components/layout/AmbientSoundButton';
import {
  AMBIENT_PRESET_IDS,
  getAmbientPreset,
  setAmbientSound,
  setAmbientVolume,
  stopAmbientSound,
} from '@/lib/ambient-audio';

function installMockAudioContext() {
  let closedCount = 0;
  let stoppedSources = 0;
  let stoppedOscillators = 0;

  class MockAudioParam {
    value = 0;
    setValueAtTime = vi.fn((v: number) => { this.value = v; });
    linearRampToValueAtTime = vi.fn((v: number) => { this.value = v; });
    exponentialRampToValueAtTime = vi.fn((v: number) => { this.value = v; });
    setTargetAtTime = vi.fn((v: number) => { this.value = v; });
  }

  class MockNode {
    connect = vi.fn();
  }

  class MockAudioContext {
    sampleRate = 8000;
    currentTime = 0;
    state: AudioContextState = 'running';
    destination = new MockNode();

    resume = vi.fn(async () => {});
    createGain() {
      return Object.assign(new MockNode(), { gain: new MockAudioParam() });
    }
    createStereoPanner() {
      return Object.assign(new MockNode(), { pan: new MockAudioParam() });
    }
    createDynamicsCompressor() {
      return Object.assign(new MockNode(), {
        threshold: new MockAudioParam(),
        knee: new MockAudioParam(),
        ratio: new MockAudioParam(),
        attack: new MockAudioParam(),
        release: new MockAudioParam(),
      });
    }
    createBiquadFilter() {
      return Object.assign(new MockNode(), {
        type: 'lowpass',
        frequency: new MockAudioParam(),
        Q: new MockAudioParam(),
        gain: new MockAudioParam(),
      });
    }
    createBuffer(channels: number, length: number) {
      const chData = Array.from({ length: channels }, () => new Float32Array(length));
      return {
        numberOfChannels: channels,
        length,
        getChannelData: (c: number) => chData[c],
      };
    }
    createBufferSource() {
      return Object.assign(new MockNode(), {
        buffer: null,
        loop: false,
        playbackRate: new MockAudioParam(),
        start: vi.fn(),
        stop: vi.fn(() => { stoppedSources += 1; }),
      });
    }
    createOscillator() {
      return Object.assign(new MockNode(), {
        type: 'sine',
        frequency: new MockAudioParam(),
        start: vi.fn(),
        stop: vi.fn(() => { stoppedOscillators += 1; }),
      });
    }
    close = vi.fn(async () => {
      this.state = 'closed';
      closedCount += 1;
    });
  }

  Object.defineProperty(window, 'AudioContext', {
    value: MockAudioContext,
    writable: true,
    configurable: true,
  });

  return {
    getStats: () => ({ closedCount, stoppedSources, stoppedOscillators }),
  };
}

afterEach(() => {
  stopAmbientSound();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('Ambient Soundscapes (13 studio-tuned stereo presets + off)', () => {
  it('exposes exactly 13 soundscapes plus off, matching AMBIENT_OPTIONS 1:1', () => {
    expect(AMBIENT_PRESET_IDS).toHaveLength(14);
    expect(AMBIENT_OPTIONS.map((o) => o.id)).toEqual([...AMBIENT_PRESET_IDS]);
  });

  it('synthesizes, modulates, adjusts volume, and cleanly stops all 13 presets', () => {
    vi.useFakeTimers();
    const mock = installMockAudioContext();

    for (const preset of AMBIENT_PRESET_IDS) {
      if (preset === 'off') continue;
      const ok = setAmbientSound(preset, 0.65);
      expect(ok, `Preset "${preset}" failed to initialize`).toBe(true);
      expect(getAmbientPreset()).toBe(preset);
      setAmbientVolume(0.8);
      // Advance far enough to fire all scheduled organic events (drops, waves, birds, clinks, thunder, bowl strikes)
      vi.advanceTimersByTime(7200);
    }

    stopAmbientSound();
    expect(getAmbientPreset()).toBe('off');
    const stats = mock.getStats();
    expect(stats.closedCount).toBe(13);
    expect(stats.stoppedSources + stats.stoppedOscillators).toBeGreaterThan(20);
  });

  it('renders all 14 menu options and louder default volume (65%) in AmbientSoundButton', () => {
    installMockAudioContext();
    render(
      <AppStateProvider>
        <AmbientSoundButton />
      </AppStateProvider>
    );

    const trigger = screen.getByTestId('ambient-sound-btn');
    fireEvent.click(trigger);

    const menu = screen.getByTestId('ambient-sound-menu');
    expect(menu).toBeInTheDocument();
    expect(screen.getAllByRole('menuitemradio')).toHaveLength(14);
    expect(screen.getByText('65%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitemradio', { name: /壁炉篝火/i }));
    expect(getAmbientPreset()).toBe('fireplace');

    const slider = screen.getByLabelText(/白噪音音量/i);
    fireEvent.change(slider, { target: { value: '85' } });
    expect(screen.getByText('85%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitemradio', { name: /关闭白噪音/i }));
    expect(getAmbientPreset()).toBe('off');
  });
});
