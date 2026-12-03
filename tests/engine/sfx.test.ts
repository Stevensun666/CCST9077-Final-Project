import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  isMuted,
  playAlarm,
  playBlip,
  playChoice,
  playClick,
  playError,
  playItemAcquired,
  playSuccess,
  playTransition,
  setMuted,
  toggleMute,
} from '../../src/audio/sfx.ts';

describe('retro pixel sfx synth', () => {
  const originalWindow = (globalThis as { window?: unknown }).window;

  beforeEach(() => {
    setMuted(false);
  });

  afterEach(() => {
    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = originalWindow;
    }
    vi.restoreAllMocks();
  });

  it('degrades safely as a no-op when window or AudioContext is unavailable', () => {
    delete (globalThis as { window?: unknown }).window;

    expect(() => {
      playBlip();
      playClick();
      playChoice();
      playItemAcquired();
      playTransition();
      playError();
      playSuccess();
      playAlarm();
    }).not.toThrow();
  });

  it('toggles and sets mute state accurately', () => {
    expect(isMuted()).toBe(false);
    expect(toggleMute()).toBe(true);
    expect(isMuted()).toBe(true);
    expect(toggleMute()).toBe(false);
    setMuted(true);
    expect(isMuted()).toBe(true);
  });

  it('plays oscillator tones via AudioContext when unmuted and suppresses them when muted', () => {
    const startSpy = vi.fn();
    const stopSpy = vi.fn();
    const connectSpy = vi.fn();
    const resumeSpy = vi.fn().mockRejectedValue(new Error('NotAllowedError'));

    const mockContext = {
      state: 'suspended',
      currentTime: 10,
      destination: {},
      resume: resumeSpy,
      createOscillator: () => ({
        type: 'square',
        frequency: {
          setValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: connectSpy,
        start: startSpy,
        stop: stopSpy,
      }),
      createGain: () => ({
        gain: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: connectSpy,
      }),
    };

    class MockAudioContext {
      constructor() {
        return mockContext as unknown as MockAudioContext;
      }
    }

    (globalThis as { window?: unknown }).window = {
      AudioContext: MockAudioContext,
    };

    playItemAcquired();
    expect(resumeSpy).toHaveBeenCalledTimes(1);
    expect(startSpy).toHaveBeenCalledTimes(4);
    expect(stopSpy).toHaveBeenCalledTimes(4);

    startSpy.mockClear();
    setMuted(true);
    playBlip();
    playClick();
    playChoice();
    playTransition();
    playError();
    playSuccess();
    playAlarm();
    expect(startSpy).not.toHaveBeenCalled();
  });
});
