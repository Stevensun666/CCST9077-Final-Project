import { useCallback, useEffect, useRef } from 'react';
import type { TransitionType } from '../types/story';
import { ChapterArtwork } from '../assets/pixel/ChapterArtwork';
import { CinematicModal } from './CinematicModal';

export interface SceneTransitionProps {
  transition: TransitionType;
  title?: string;
  subtitle?: string;
  active: boolean;
  onComplete: () => void;
}

const TRANSITION_DURATIONS_MS: Record<TransitionType, number> = {
  none: 0,
  crossfade: 650,
  shake: 720,
  whiteout: 1100,
  'time-warp': 1150,
  'dimension-warp': 1200,
  'chapter-curtain': 1500,
};

export function SceneTransition({
  transition,
  title,
  subtitle,
  active,
  onComplete,
}: SceneTransitionProps) {
  const completedRef = useRef(false);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!active) {
      completedRef.current = false;
      return;
    }

    completedRef.current = false;

    // Chapter paintings wait indefinitely for a fresh player input.
    if (transition === 'chapter-curtain') return;

    if (transition === 'none') {
      finishOnce();
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const baseDuration = TRANSITION_DURATIONS_MS[transition] ?? 800;
    const duration = prefersReducedMotion ? Math.min(baseDuration, 350) : baseDuration;

    const timer = window.setTimeout(finishOnce, duration);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        finishOnce();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, transition, finishOnce]);

  if (!active || transition === 'none') {
    return null;
  }

  if (transition === 'chapter-curtain') {
    return (
      <CinematicModal titleId="chapter-transition-title" onContinue={finishOnce} className="chapter-cinematic">
        <span className="cinematic-eyebrow">DEUS // 1955 · {title}</span>
        <ChapterArtwork chapter={title ?? ''} />
        <h2 id="chapter-transition-title">{subtitle ?? title}</h2>
        <p className="cinematic-caption">A new chapter in the quantum world</p>
      </CinematicModal>
    );
  }

  return (
    <div
      className={`scene-transition scene-transition--${transition}`}
      role="status"
      aria-live="polite"
      aria-label={title ?? 'Scene transition'}
      onClick={finishOnce}
    >
      {(title || subtitle) && (
        <div className="scene-transition__card">
          {title && <h2 className="scene-transition__title">{title}</h2>}
          {subtitle && <p className="scene-transition__subtitle">{subtitle}</p>}
          <p className="scene-transition__skip">Click or press Esc to continue</p>
        </div>
      )}
    </div>
  );
}
