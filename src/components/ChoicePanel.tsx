import type { AutoNextDirective, EvaluatedChoice } from '../types/story';

export interface ChoicePanelProps {
  choices: EvaluatedChoice[];
  autoNext?: AutoNextDirective;
  onChoose: (choiceId: string) => void;
  onAutoNext?: () => void;
}

export function ChoicePanel({ choices, autoNext, onChoose, onAutoNext }: ChoicePanelProps) {
  const visibleChoices = choices.filter((entry) => entry.visible);

  if (visibleChoices.length === 0 && !autoNext) {
    return null;
  }

  return (
    <section className="choice-panel" aria-label="Decision panel">
      <h2 className="choice-panel__heading">
        {visibleChoices.length > 0 ? 'Choose Your Action' : 'Proceed'}
      </h2>

      {visibleChoices.length > 0 ? (
        <div className="choice-list">
          {visibleChoices.map(({ choice, available, lockedReason }) => (
            <button
              key={choice.id}
              type="button"
              className="choice-btn"
              disabled={!available}
              onClick={() => onChoose(choice.id)}
            >
              <span className="choice-btn__title">{choice.text}</span>
              {choice.subtitle && <span className="choice-btn__subtitle">{choice.subtitle}</span>}
              {!available && lockedReason && (
                <span className="choice-btn__locked">Locked: {lockedReason}</span>
              )}
            </button>
          ))}
        </div>
      ) : (
        autoNext &&
        onAutoNext && (
          <div className="choice-list">
            <button
              type="button"
              className="retro-btn retro-btn--primary"
              onClick={onAutoNext}
            >
              {autoNext.label ?? 'Continue →'}
            </button>
          </div>
        )
      )}
    </section>
  );
}
