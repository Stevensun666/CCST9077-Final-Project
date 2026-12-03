import { useCallback, useEffect, useState } from 'react';
import type { MorseLockMinigameSpec } from '../../types/story';

export interface MorseLockGameProps {
  spec: MorseLockMinigameSpec;
  onComplete: (summary: string) => void;
  onPlaySfx?: (kind: 'click' | 'error' | 'success') => void;
}

const MORSE_DIGITS: ReadonlyArray<{ digit: string; code: string }> = [
  { digit: '0', code: '-----' },
  { digit: '1', code: '.----' },
  { digit: '2', code: '..---' },
  { digit: '3', code: '...--' },
  { digit: '4', code: '....-' },
  { digit: '5', code: '.....' },
  { digit: '6', code: '-....' },
  { digit: '7', code: '--...' },
  { digit: '8', code: '---..' },
  { digit: '9', code: '----.' },
];

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'] as const;

export function MorseLockGame({ spec, onComplete, onPlaySfx }: MorseLockGameProps) {
  const [entered, setEntered] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);

  const codeLength = spec.targetCode.length || 4;
  const morseGroups = spec.morseSequence.trim().split(/\s+/).filter(Boolean);

  const submitCode = useCallback(() => {
    if (unlocked) return;
    if (entered.length < codeLength) {
      onPlaySfx?.('error');
      setErrorMessage(`Enter all ${codeLength} digits before attempting unlock.`);
      return;
    }

    if (entered === spec.targetCode) {
      onPlaySfx?.('success');
      setErrorMessage(null);
      setUnlocked(true);
      onComplete(`Unlocked cell door with Morse code ${spec.targetCode}`);
      return;
    }

    onPlaySfx?.('error');
    setErrorMessage(`Invalid code "${entered}". ${spec.hint}`);
  }, [unlocked, entered, codeLength, spec.targetCode, spec.hint, onPlaySfx, onComplete]);

  const appendDigit = useCallback(
    (digit: string) => {
      if (unlocked) return;
      if (entered.length >= codeLength) return;
      onPlaySfx?.('click');
      setErrorMessage(null);
      setEntered((prev) => prev + digit);
    },
    [unlocked, entered.length, codeLength, onPlaySfx],
  );

  const handleBackspace = useCallback(() => {
    if (unlocked || entered.length === 0) return;
    onPlaySfx?.('click');
    setErrorMessage(null);
    setEntered((prev) => prev.slice(0, -1));
  }, [unlocked, entered.length, onPlaySfx]);

  const handleClear = useCallback(() => {
    if (unlocked) return;
    onPlaySfx?.('click');
    setErrorMessage(null);
    setEntered('');
  }, [unlocked, onPlaySfx]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (unlocked) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        appendDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleClear();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        submitCode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unlocked, appendDigit, handleBackspace, handleClear, submitCode]);

  return (
    <section className="minigame-card" aria-label="Morse code keypad lock">
      <div className="minigame-card__header">
        <h2 className="minigame-card__title">CELL SECURITY // MORSE KEYPAD</h2>
        <span className="retro-tag" style={{ color: 'var(--amber)' }}>
          CLASSICAL CHANNEL
        </span>
      </div>

      <p className="minigame-card__prompt">{spec.prompt}</p>

      <div className="morse-signal-strip" aria-label="Alice Morse transmission">
        {morseGroups.map((group, idx) => (
          <div key={idx} className="morse-group">
            <span className="morse-group__label">DIGIT {idx + 1}</span>
            <div className="morse-group__symbols" aria-hidden="true">
              {group.split('').map((sym, symIdx) => (
                <span key={symIdx} className={sym === '.' ? 'morse-dot' : 'morse-dash'} />
              ))}
            </div>
            <span className="morse-group__raw">{group}</span>
          </div>
        ))}
      </div>

      <div className="morse-layout">
        <div>
          <p
            style={{
              margin: '0 0 0.45rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            0–9 International Morse Reference
          </p>
          <div className="morse-chart">
            {MORSE_DIGITS.map((entry) => (
              <div key={entry.digit} className="morse-chart__row">
                <span className="morse-chart__digit">{entry.digit}</span>
                <span className="morse-chart__code">{entry.code}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="morse-keypad-wrap">
          <div className="morse-display" aria-label="Entered code display">
            {Array.from({ length: codeLength }).map((_, idx) => {
              const char = entered[idx] ?? '';
              const slotClass = unlocked
                ? 'morse-digit-slot--unlocked'
                : errorMessage
                  ? 'morse-digit-slot--error'
                  : char
                    ? 'morse-digit-slot--filled'
                    : '';
              return (
                <div key={idx} className={`morse-digit-slot ${slotClass}`}>
                  {char || '_'}
                </div>
              );
            })}
          </div>

          <div className="morse-keypad">
            {KEYPAD_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                className={`retro-btn morse-key ${key === 'CLR' ? 'retro-btn--ghost' : ''}`}
                disabled={unlocked}
                onClick={() => {
                  if (key === 'CLR') handleClear();
                  else if (key === 'DEL') handleBackspace();
                  else appendDigit(key);
                }}
              >
                {key}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="retro-btn retro-btn--primary"
            disabled={unlocked}
            onClick={submitCode}
          >
            {unlocked ? 'Door Unlocked' : 'Unlock Cell Door'}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="morse-feedback morse-feedback--error" role="alert">
          {errorMessage}
        </div>
      )}

      {unlocked && (
        <div className="morse-feedback morse-feedback--success" role="status">
          Code accepted ({spec.targetCode}). Mechanical latch disengaged!
        </div>
      )}
    </section>
  );
}
