interface ToneStep {
  frequency: number;
  endFrequency?: number;
  durationSec: number;
  delaySec?: number;
  type?: OscillatorType;
  gain?: number;
}

type AudioContextConstructor = new () => AudioContext;

let muted = false;
let sharedAudioContext: AudioContext | null = null;

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as unknown as {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function getAudioContext(): AudioContext | null {
  if (muted) {
    return null;
  }
  const Ctor = getAudioContextConstructor();
  if (!Ctor) {
    return null;
  }
  try {
    if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
      sharedAudioContext = new Ctor();
    }
    if (sharedAudioContext.state === 'suspended' && typeof sharedAudioContext.resume === 'function') {
      void sharedAudioContext.resume().catch(() => {
        // Ignore autoplay policy rejection until next user gesture.
      });
    }
    return sharedAudioContext;
  } catch {
    return null;
  }
}

function playToneSequence(steps: readonly ToneStep[]): void {
  if (muted) {
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  try {
    const baseTime = ctx.currentTime;
    for (const step of steps) {
      const startTime = baseTime + (step.delaySec ?? 0);
      const stopTime = startTime + step.durationSec;
      const peakGain = step.gain ?? 0.06;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = step.type ?? 'square';
      osc.frequency.setValueAtTime(step.frequency, startTime);
      if (step.endFrequency !== undefined && step.endFrequency !== step.frequency) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, step.endFrequency),
          stopTime,
        );
      }

      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.008, step.durationSec * 0.25));
      gainNode.gain.exponentialRampToValueAtTime(0.0001, stopTime);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(stopTime + 0.005);
    }
  } catch {
    // Degrade silently if Web Audio nodes fail in restricted environments.
  }
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(value: boolean): void {
  muted = Boolean(value);
}

export function toggleMute(): boolean {
  muted = !muted;
  return muted;
}

/** Short typewriter dialogue blip. */
export function playBlip(): void {
  playToneSequence([
    { frequency: 660, endFrequency: 620, durationSec: 0.035, type: 'square', gain: 0.03 },
  ]);
}

/** Crisp retro UI button click. */
export function playClick(): void {
  playToneSequence([
    { frequency: 880, endFrequency: 520, durationSec: 0.04, type: 'triangle', gain: 0.05 },
  ]);
}

/** Confirmation chime for narrative choice selection. */
export function playChoice(): void {
  playToneSequence([
    { frequency: 523.25, durationSec: 0.06, delaySec: 0, type: 'square', gain: 0.045 },
    { frequency: 783.99, durationSec: 0.09, delaySec: 0.055, type: 'square', gain: 0.045 },
  ]);
}

/** Ascending chiptune arpeggio for key evidence/item acquisition. */
export function playItemAcquired(): void {
  playToneSequence([
    { frequency: 523.25, durationSec: 0.07, delaySec: 0, type: 'square', gain: 0.05 },
    { frequency: 659.25, durationSec: 0.07, delaySec: 0.065, type: 'square', gain: 0.05 },
    { frequency: 783.99, durationSec: 0.07, delaySec: 0.13, type: 'square', gain: 0.05 },
    { frequency: 1046.5, durationSec: 0.16, delaySec: 0.195, type: 'square', gain: 0.055 },
  ]);
}

/** Sci-fi frequency sweep for scene and chapter transitions. */
export function playTransition(): void {
  playToneSequence([
    { frequency: 240, endFrequency: 720, durationSec: 0.22, type: 'sine', gain: 0.05 },
    { frequency: 480, endFrequency: 180, durationSec: 0.2, delaySec: 0.12, type: 'triangle', gain: 0.035 },
  ]);
}

/** Low buzzer tone for locked actions or wrong keypad/quiz answers. */
export function playError(): void {
  playToneSequence([
    { frequency: 190, endFrequency: 120, durationSec: 0.14, type: 'sawtooth', gain: 0.05 },
    { frequency: 140, endFrequency: 95, durationSec: 0.14, delaySec: 0.09, type: 'square', gain: 0.045 },
  ]);
}

/** Bright triad chime for minigame success or ending unlock. */
export function playSuccess(): void {
  playToneSequence([
    { frequency: 587.33, durationSec: 0.08, delaySec: 0, type: 'triangle', gain: 0.06 },
    { frequency: 739.99, durationSec: 0.08, delaySec: 0.075, type: 'triangle', gain: 0.06 },
    { frequency: 880, durationSec: 0.18, delaySec: 0.15, type: 'triangle', gain: 0.065 },
  ]);
}

/** Urgent dual-tone DEUS alert pulse. */
export function playAlarm(): void {
  playToneSequence([
    { frequency: 880, durationSec: 0.1, delaySec: 0, type: 'sawtooth', gain: 0.05 },
    { frequency: 622.25, durationSec: 0.1, delaySec: 0.11, type: 'sawtooth', gain: 0.05 },
    { frequency: 880, durationSec: 0.1, delaySec: 0.22, type: 'sawtooth', gain: 0.05 },
  ]);
}
