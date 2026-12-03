import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { CHARACTER_DISPLAY_NAMES } from '../types/story';
import type { ItemId, ScienceNote, StoryBlock } from '../types/story';

export interface DialogueBoxProps {
  block: StoryBlock;
  blockIndex: number;
  totalBlocks: number;
  isLastBlock: boolean;
  scienceNote?: ScienceNote | null;
  keyboardEnabled?: boolean;
  renderItemIcon?: (itemId: ItemId, size?: number) => ReactNode;
  onAdvance: () => void;
  onSkipScene: () => void;
  onOpenScienceNote?: () => void;
}

export function DialogueBox({
  block,
  blockIndex,
  totalBlocks,
  isLastBlock,
  scienceNote,
  keyboardEnabled = true,
  renderItemIcon,
  onAdvance,
  onSkipScene,
  onOpenScienceNote,
}: DialogueBoxProps) {
  useEffect(() => {
    if (!keyboardEnabled || isLastBlock) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        onAdvance();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardEnabled, isLastBlock, onAdvance]);

  const renderSystemGlyph = (tone?: 'info' | 'item' | 'warning', itemAcquired?: ItemId) => {
    if (itemAcquired && renderItemIcon) {
      return renderItemIcon(itemAcquired, 24);
    }
    if (tone === 'warning') return '!';
    if (tone === 'item') return '+';
    return 'i';
  };

  const renderBlockBody = () => {
    switch (block.type) {
      case 'narration':
        return (
          <>
            <div>
              <span className="retro-tag story-block__tag--narration">[SCENE]</span>
            </div>
            <p className="story-block__text--narration">{block.text}</p>
          </>
        );

      case 'dialogue': {
        const speakerLabel = block.speakerName ?? CHARACTER_DISPLAY_NAMES[block.speaker];
        return (
          <>
            <div className="story-block__speaker-row">
              <span className="retro-tag story-block__tag--dialogue">[DIALOGUE]</span>
              <span className="story-block__speaker-badge">{speakerLabel}</span>
              {block.expression && block.expression !== 'default' && (
                <span className="story-block__expression-pill">{block.expression}</span>
              )}
            </div>
            <p className="story-block__text--dialogue">{block.text}</p>
          </>
        );
      }

      case 'thought':
        return (
          <>
            <div>
              <span className="retro-tag story-block__tag--thought">[THOUGHT]</span>
            </div>
            <p className="story-block__text--thought">{block.text}</p>
          </>
        );

      case 'system': {
        const tone = block.itemAcquired ? 'item' : (block.tone ?? 'info');
        return (
          <div className="story-block__system-inner">
            <div className="story-block__system-icon" aria-hidden="true">
              {renderSystemGlyph(tone, block.itemAcquired)}
            </div>
            <div>
              <span
                className="retro-tag"
                style={{
                  color:
                    tone === 'warning'
                      ? 'var(--crimson)'
                      : tone === 'item'
                        ? 'var(--amber-bright)'
                        : 'var(--cyan)',
                  marginBottom: '0.35rem',
                }}
              >
                [{tone === 'item' ? 'ACQUIRED' : tone === 'warning' ? 'ALERT' : 'SYSTEM'}]
              </span>
              <p className="story-block__text--system">{block.text}</p>
            </div>
          </div>
        );
      }
    }
  };

  const blockToneClass =
    block.type === 'system'
      ? `story-block--system story-block--system-${block.itemAcquired ? 'item' : (block.tone ?? 'info')}`
      : `story-block--${block.type}`;

  return (
    <section className="dialogue-panel" aria-label="Story dialogue">
      <div className="dialogue-panel__header">
        <div className="dialogue-panel__meta-left">
          <span className="dialogue-panel__progress">
            {Math.min(blockIndex + 1, Math.max(totalBlocks, 1))} / {Math.max(totalBlocks, 1)}
          </span>
        </div>

        <div className="dialogue-panel__controls">
          {scienceNote && onOpenScienceNote && (
            <button
              type="button"
              className="retro-btn retro-btn--sm retro-btn--primary science-note-trigger"
              onClick={onOpenScienceNote}
            >
              Science Note: {scienceNote.title}
            </button>
          )}
          {!isLastBlock && (
            <button
              type="button"
              className="retro-btn retro-btn--sm retro-btn--ghost"
              onClick={onSkipScene}
            >
              Skip Scene Text
            </button>
          )}
        </div>
      </div>

      <div
        className={`story-block ${blockToneClass} ${!isLastBlock ? 'story-block--interactive' : ''}`}
        onClick={!isLastBlock ? onAdvance : undefined}
        role={!isLastBlock ? 'button' : undefined}
        tabIndex={!isLastBlock ? 0 : undefined}
        aria-label={!isLastBlock ? 'Advance to next story block' : undefined}
        onKeyDown={
          !isLastBlock
            ? (e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  e.stopPropagation();
                  onAdvance();
                }
              }
            : undefined
        }
      >
        {renderBlockBody()}
      </div>

      <div className="dialogue-panel__footer">
        <span className="dialogue-panel__hint">
          {isLastBlock
            ? 'Scene text complete — select an action below.'
            : 'Click box or press Space / Enter to continue'}
        </span>
        {!isLastBlock && (
          <button type="button" className="retro-btn retro-btn--sm retro-btn--amber" onClick={onAdvance}>
            Next →
          </button>
        )}
      </div>
    </section>
  );
}
