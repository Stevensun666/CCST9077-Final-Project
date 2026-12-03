import { useState } from 'react';
import type { ReactNode } from 'react';
import { ITEM_IDS } from '../../types/story';
import type {
  FlagKey,
  IllusionQuizMinigameSpec,
  ItemId,
  ItemMetadata,
  QuizQuestion,
} from '../../types/story';

export interface IllusionQuizGameProps {
  spec: IllusionQuizMinigameSpec;
  questions: QuizQuestion[];
  requiredCorrect: number;
  activeReductions: FlagKey[];
  items: Record<ItemId, ItemMetadata>;
  renderItemIcon: (itemId: ItemId, size?: number) => ReactNode;
  onComplete: (passed: boolean, summary: string) => void;
  onPlaySfx?: (kind: 'click' | 'error' | 'success') => void;
}

function isItemId(flag: FlagKey): flag is ItemId {
  return (ITEM_IDS as readonly string[]).includes(flag);
}

export function IllusionQuizGame({
  spec: _spec,
  questions,
  requiredCorrect,
  activeReductions,
  items,
  renderItemIcon,
  onComplete,
  onPlaySfx,
}: IllusionQuizGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const passed = correctCount >= requiredCorrect;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      onPlaySfx?.('success');
      setCorrectCount((prev) => prev + 1);
    } else {
      onPlaySfx?.('error');
    }
  };

  const handleNextQuestion = () => {
    onPlaySfx?.('click');
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setShowSummary(true);
    }
  };

  return (
    <section className="minigame-card" aria-label="DEUS illusion quantum physics quiz">
      <div className="minigame-card__header">
        <h2 className="minigame-card__title">ILLUSION CHALLENGE // SHATTER DEUS</h2>
        <span className="retro-tag" style={{ color: 'var(--violet)' }}>
          SCORE: {correctCount} / {totalQuestions}
        </span>
      </div>

      <div className="quiz-reductions">
        <div className="quiz-reductions__badges">
          {activeReductions.length > 0 ? (
            activeReductions.map((flag) => {
              const itemId = isItemId(flag) ? flag : null;
              const label = itemId ? items[itemId].shortLabel : 'Evidence';
              return (
                <span key={flag} className="quiz-reduction-pill">
                  {itemId && renderItemIcon(itemId, 16)}
                  <span>
                    {label} (-1)
                  </span>
                </span>
              );
            })
          ) : (
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              No difficulty reductions active — full mastery required.
            </span>
          )}
        </div>

        <span className="quiz-threshold">
          Required to shatter the illusion: {requiredCorrect} / {totalQuestions}
        </span>
      </div>

      {!showSummary && currentQuestion ? (
        <div className="quiz-question-box">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
          >
            <span className="retro-tag" style={{ color: 'var(--amber)' }}>
              QUESTION {currentIndex + 1} OF {totalQuestions}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--cyan)' }}>
              {currentQuestion.topic}
            </span>
          </div>

          <p style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
            {currentQuestion.prompt}
          </p>

          <div className="quiz-options">
            {currentQuestion.options.map((optionText, idx) => {
              const answered = selectedOption !== null;
              const isCorrect = idx === currentQuestion.correctIndex;
              const isPicked = idx === selectedOption;

              let optionClass = 'quiz-option';
              if (answered && isCorrect) optionClass += ' quiz-option--correct';
              else if (answered && isPicked && !isCorrect) optionClass += ' quiz-option--wrong';

              return (
                <button
                  key={idx}
                  type="button"
                  className={optionClass}
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                >
                  <strong style={{ marginRight: '0.55rem', fontFamily: 'var(--font-mono)' }}>
                    {String.fromCharCode(65 + idx)}.
                  </strong>
                  {optionText}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <>
              <div className="quiz-explanation">
                <strong
                  style={{
                    color:
                      selectedOption === currentQuestion.correctIndex
                        ? 'var(--emerald)'
                        : 'var(--crimson)',
                    display: 'block',
                    marginBottom: '0.2rem',
                  }}
                >
                  {selectedOption === currentQuestion.correctIndex ? 'Correct!' : 'Incorrect'}
                </strong>
                {currentQuestion.explanation}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="retro-btn retro-btn--primary"
                  onClick={handleNextQuestion}
                >
                  {currentIndex + 1 < totalQuestions ? 'Next Question →' : 'View Final Verdict →'}
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="quiz-question-box">
          <span
            className="retro-tag"
            style={{ color: passed ? 'var(--emerald)' : 'var(--crimson)', alignSelf: 'flex-start' }}
          >
            {passed ? 'ILLUSION SHATTERED' : 'OVERWHELMED BY DEUS'}
          </span>
          <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
            Final Score: {correctCount} / {totalQuestions} (Required: {requiredCorrect})
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {passed
              ? 'Your command of quantum mechanics fractures Einstein’s simulated reality. The barrier collapses.'
              : 'Your defense falters under DEUS’s deterministic field. The simulation closes around you.'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className={`retro-btn ${passed ? 'retro-btn--primary' : 'retro-btn--danger'}`}
              onClick={() =>
                onComplete(
                  passed,
                  `Illusion Challenge ${passed ? 'passed' : 'failed'} (${correctCount}/${totalQuestions}, required ${requiredCorrect})`,
                )
              }
            >
              {passed ? 'Break Illusion →' : 'Overwhelmed by DEUS →'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
