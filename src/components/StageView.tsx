import type { ReactNode } from 'react';
import { CHARACTER_DISPLAY_NAMES } from '../types/story';
import type { BackdropId, ResolvedStage, StageSlot } from '../types/story';

export interface StageViewProps {
  stage: ResolvedStage;
  sceneTitle?: string;
  chapterLabel?: string;
  renderBackdrop: (backdrop: BackdropId) => ReactNode;
  renderCharacter: (slot: StageSlot) => ReactNode;
}

export function StageView({
  stage,
  sceneTitle,
  chapterLabel,
  renderBackdrop,
  renderCharacter,
}: StageViewProps) {
  const renderSlot = (slot: StageSlot | null, side: 'left' | 'right') => {
    if (!slot) {
      return <div className="stage-slot" aria-hidden="true" />;
    }

    const isHighlighted = stage.activeSpeaker === side;
    const isDimmed = stage.activeSpeaker !== 'none' && stage.activeSpeaker !== side;
    const stateClass = isHighlighted
      ? 'stage-slot--active'
      : isDimmed
        ? 'stage-slot--inactive'
        : 'stage-slot--neutral';

    return (
      <div
        className={`stage-slot ${stateClass}`}
        aria-label={`${CHARACTER_DISPLAY_NAMES[slot.character]} (${slot.expression ?? 'default'})`}
      >
        <div className={`stage-slot__sprite ${slot.flip ? 'stage-slot__sprite--flipped' : ''}`}>
          {renderCharacter(slot)}
        </div>
      </div>
    );
  };

  return (
    <section
      className={`stage-view ${stage.shake ? 'stage-view--shake' : ''}`}
      aria-label="Visual novel stage"
    >
      <div className="stage-view__backdrop">{renderBackdrop(stage.backdrop)}</div>
      <div className="stage-view__vignette" aria-hidden="true" />

      {(chapterLabel || sceneTitle) && (
        <div className="stage-view__scene-badge">
          {chapterLabel ? `${chapterLabel}` : ''}
          {chapterLabel && sceneTitle ? ' // ' : ''}
          {sceneTitle ?? ''}
        </div>
      )}

      <div className="stage-view__characters">
        {renderSlot(stage.left, 'left')}
        {renderSlot(stage.right, 'right')}
      </div>
    </section>
  );
}
