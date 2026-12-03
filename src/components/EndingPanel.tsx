import type { EndingMetadata } from '../types/story';
import { EndingArtwork } from '../assets/pixel/EndingArtwork';

export interface EndingPanelProps {
  endingMeta: EndingMetadata;
  isDraftPlaceholder?: boolean;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
  onOpenGallery?: () => void;
}

export function EndingPanel({
  endingMeta,
  isDraftPlaceholder,
  onPlayAgain,
  onReturnTitle,
  onOpenGallery,
}: EndingPanelProps) {
  const showDraftBadge = Boolean(isDraftPlaceholder ?? endingMeta.isDraftPlaceholder);

  return (
    <section className="ending-panel" aria-label="Ending reached">
      <div className="ending-panel__top">
        <span className="retro-tag" style={{ color: 'var(--emerald)' }}>
          ENDING {endingMeta.number} UNLOCKED
        </span>

        {showDraftBadge && (
          <span className="ending-panel__draft-badge">
            [DRAFT PLACEHOLDER — Final narrative pending]
          </span>
        )}
      </div>

      <h2 className="ending-panel__title">
        END {endingMeta.number}: {endingMeta.title}
      </h2>
      <p className="ending-panel__subtitle">{endingMeta.subtitle}</p>
      <EndingArtwork endingId={endingMeta.id} />
      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
        {endingMeta.summary}
      </p>

      <div className="ending-panel__actions">
        <button type="button" className="retro-btn retro-btn--primary" onClick={onPlayAgain}>
          Play Again
        </button>
        {onOpenGallery && (
          <button type="button" className="retro-btn retro-btn--amber" onClick={onOpenGallery}>
            View Ending Gallery
          </button>
        )}
        <button type="button" className="retro-btn" onClick={onReturnTitle}>
          Return to Title
        </button>
      </div>
    </section>
  );
}
