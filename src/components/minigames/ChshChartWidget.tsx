import { useEffect, useState } from 'react';
import type { ChshChartMinigameSpec } from '../../types/story';

export interface ChshChartWidgetProps {
  spec: ChshChartMinigameSpec;
  onComplete: (summary: string) => void;
}

const TOTAL_TRIALS = 1000;

export function ChshChartWidget({ spec, onComplete }: ChshChartWidgetProps) {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  const isQuantum = spec.mode === 'quantum';

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(1);
      setFinished(true);
      return;
    }

    setProgress(0);
    setFinished(false);

    const start = performance.now();
    const durationMs = 1500;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      setProgress(ratio);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setFinished(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [spec.mode, spec.classicalRate, spec.quantumRate]);

  const trialsRun = Math.round(progress * TOTAL_TRIALS);
  const activeTargetRate = isQuantum ? spec.quantumRate : spec.classicalRate;
  const activeCurrentRate = Number((activeTargetRate * progress).toFixed(1));
  const classicalShown = isQuantum
    ? spec.classicalRate
    : Number((spec.classicalRate * progress).toFixed(1));
  const quantumShown = isQuantum
    ? Number((spec.quantumRate * progress).toFixed(1))
    : 0;

  return (
    <section className="minigame-card" aria-label="CHSH Bell test trial monitor">
      <div className="minigame-card__header">
        <h2 className="minigame-card__title">CHSH BELL TEST // WIN-RATE TELEMETRY</h2>
        <span
          className="retro-tag"
          style={{ color: isQuantum ? 'var(--cyan)' : 'var(--amber)' }}
        >
          {isQuantum ? 'QUANTUM STRATEGY' : 'CLASSICAL STRATEGY'}
        </span>
      </div>

      <div className="chsh-metrics">
        <div className="chsh-stat-box">
          <div className="chsh-stat-box__label">Simulated Trials</div>
          <div className="chsh-stat-box__value">
            {trialsRun} / {TOTAL_TRIALS}
          </div>
        </div>

        <div className="chsh-stat-box">
          <div className="chsh-stat-box__label">Observed Win Rate</div>
          <div
            className="chsh-stat-box__value"
            style={{ color: isQuantum ? 'var(--cyan)' : 'var(--amber-bright)' }}
          >
            {activeCurrentRate.toFixed(1)}%
          </div>
        </div>

        <div className="chsh-stat-box">
          <div className="chsh-stat-box__label">Local Realism Limit</div>
          <div className="chsh-stat-box__value" style={{ color: 'var(--crimson)' }}>
            75.0%
          </div>
        </div>
      </div>

      <div className="chsh-bars">
        <div className="chsh-bar-row">
          <div className="chsh-bar-row__head">
            <span>Classical Local Hidden Variables (Max Bound)</span>
            <strong style={{ color: 'var(--amber-bright)' }}>{classicalShown.toFixed(1)}%</strong>
          </div>
          <div className="chsh-bar-track">
            <div
              className="chsh-bar-fill chsh-bar-fill--classical"
              style={{ width: `${Math.min(100, classicalShown)}%` }}
            />
            <div className="chsh-limit-marker" aria-hidden="true" />
          </div>
        </div>

        {isQuantum && (
          <div className="chsh-bar-row">
            <div className="chsh-bar-row__head">
              <span>Entangled Quantum Strategy (cos²(π/8))</span>
              <strong style={{ color: 'var(--cyan)' }}>{quantumShown.toFixed(1)}%</strong>
            </div>
            <div className="chsh-bar-track">
              <div
                className="chsh-bar-fill chsh-bar-fill--quantum"
                style={{ width: `${Math.min(100, quantumShown)}%` }}
              />
              <div className="chsh-limit-marker" aria-hidden="true" />
            </div>
          </div>
        )}

        <div className="chsh-limit-legend">
          Red Marker = 75% Bell / CHSH Local Realism Ceiling
        </div>
      </div>

      <p className="minigame-card__prompt">{spec.summary}</p>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
        {!finished && (
          <button
            type="button"
            className="retro-btn retro-btn--ghost retro-btn--sm"
            onClick={() => {
              setProgress(1);
              setFinished(true);
            }}
          >
            Skip Simulation
          </button>
        )}
        <button
          type="button"
          className="retro-btn retro-btn--primary"
          disabled={!finished}
          onClick={() =>
            onComplete(
              `CHSH ${spec.mode} trial complete (${activeTargetRate}% across ${TOTAL_TRIALS} trials)`,
            )
          }
        >
          {finished ? 'Continue →' : 'Running Trials...'}
        </button>
      </div>
    </section>
  );
}
