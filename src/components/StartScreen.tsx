import { useEffect, useRef, useState } from 'react';
import { ENDING_IDS } from '../types/story';
import type { EndingGalleryState, EndingId, EndingMetadata } from '../types/story';
import { EndingArtwork } from '../assets/pixel/EndingArtwork';
import { GameGuideModal } from './GameGuide';

export interface EndingGalleryModalProps {
  open: boolean;
  endingsMeta: Record<EndingId, EndingMetadata>;
  gallery: EndingGalleryState;
  onClose: () => void;
}

export function EndingGalleryModal({
  open,
  endingsMeta,
  gallery,
  onClose,
}: EndingGalleryModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const unlockedCount = ENDING_IDS.filter((id) => Boolean(gallery.unlocked[id])).length;

  return (
    <div
      className="vn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ending-gallery-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vn-modal">
        <div className="vn-modal__header">
          <div>
            <h2 id="ending-gallery-title" className="vn-modal__title">
              Ending Archive ({unlockedCount} / {ENDING_IDS.length})
            </h2>
            <p className="vn-modal__subtitle">
              All timeline resolutions recorded across 1955 &amp; 2026 branches.
            </p>
          </div>
          <button type="button" className="retro-btn retro-btn--sm" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="vn-modal__body">
          <div className="ending-gallery-list">
            {ENDING_IDS.map((endingId) => {
              const meta = endingsMeta[endingId];
              const entry = gallery.unlocked[endingId];
              const isUnlocked = Boolean(entry);

              return (
                <article
                  key={endingId}
                  className={`ending-gallery-item ${isUnlocked ? 'ending-gallery-item--unlocked' : ''}`}
                >
                  <div className="ending-gallery-item__header">
                    <h3 className="ending-gallery-item__title">
                      END {meta.number}: {isUnlocked ? meta.title : 'Locked Timeline'}
                    </h3>
                    <div className="ending-gallery-item__badges">
                      <span
                        className="retro-tag"
                        style={{ color: isUnlocked ? 'var(--emerald)' : 'var(--text-muted)' }}
                      >
                        {isUnlocked ? `Unlocked ×${entry?.count ?? 1}` : 'Locked'}
                      </span>
                      {meta.isDraftPlaceholder && (
                        <span className="retro-tag" style={{ color: 'var(--amber)' }}>
                          Draft Copy
                        </span>
                      )}
                    </div>
                  </div>
                  {isUnlocked && <EndingArtwork endingId={endingId} />}
                  <p className="ending-gallery-item__summary">
                    {isUnlocked
                      ? `${meta.subtitle} — ${meta.summary}`
                      : 'Reach this branch in the Final Chapter to record its outcome.'}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="vn-modal__footer">
          <button type="button" className="retro-btn retro-btn--primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export interface StartScreenProps {
  title?: string;
  subtitle: string;
  hasSavedGame: boolean;
  savedChapterLabel?: string;
  endingsMeta: Record<EndingId, EndingMetadata>;
  gallery: EndingGalleryState;
  onStartNew: () => void;
  onContinue?: () => void;
  onImportSaveJson: (jsonText: string) => void;
  importError?: string | null;
}

export function StartScreen({
  title = 'DEUS // 1955',
  subtitle,
  hasSavedGame,
  savedChapterLabel,
  endingsMeta,
  gallery,
  onStartNew,
  onContinue,
  onImportSaveJson,
  importError,
}: StartScreenProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [confirmNewOpen, setConfirmNewOpen] = useState(false);
  const [guideMode, setGuideMode] = useState<'start' | 'review' | null>(null);
  const [guideSeen, setGuideSeen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const unlockedCount = ENDING_IDS.filter((id) => Boolean(gallery.unlocked[id])).length;

  const handleNewGameClick = () => {
    if (hasSavedGame) {
      setConfirmNewOpen(true);
      return;
    }
    if (unlockedCount === 0 && !guideSeen) {
      setGuideMode('start');
    } else {
      onStartNew();
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onImportSaveJson(text);
    event.target.value = '';
  };

  return (
    <main className="start-screen">
      <section className="start-card" aria-labelledby="start-screen-title">
        <p className="start-eyebrow">CCST9077 QUANTUM INTERACTIVE VISUAL NOVEL</p>
        <h1 id="start-screen-title" className="start-title">
          {title}
        </h1>
        <p className="start-subtitle">{subtitle}</p>

        <div className="start-meta-strip">
          <span className="start-meta-pill">
            <span>TIMELINE:</span>
            <strong>2026 ↔ 1955 PRINCETON</strong>
          </span>
          <span className="start-meta-pill">
            <span>ENDINGS RECORDED:</span>
            <strong>
              {unlockedCount} / {ENDING_IDS.length}
            </strong>
          </span>
          {hasSavedGame && savedChapterLabel && (
            <span className="start-meta-pill">
              <span>AUTOSAVE:</span>
              <strong>{savedChapterLabel}</strong>
            </span>
          )}
        </div>

        <div className="start-guide-card">
          <div className="start-guide-card__icon" aria-hidden="true">?</div>
          <div>
            <p className="start-guide-card__eyebrow">FIRST TIME HERE?</p>
            <h2>Learn how to play</h2>
            <p>A hands-on guide to choices, evidence, puzzles, and saving your journey.</p>
          </div>
          <button type="button" className="retro-btn retro-btn--amber"
            onClick={() => setGuideMode('review')}>Open Tutorial →</button>
        </div>

        <div className="start-actions">
          {hasSavedGame && onContinue && (
            <button
              type="button"
              className="retro-btn retro-btn--primary"
              onClick={onContinue}
            >
              Continue Saved Session
            </button>
          )}

          <button
            type="button"
            className={`retro-btn ${hasSavedGame ? 'retro-btn--amber' : 'retro-btn--primary'}`}
            onClick={handleNewGameClick}
          >
            Start New Game
          </button>

          <button
            type="button"
            className="retro-btn"
            onClick={() => setGalleryOpen(true)}
          >
            Ending Gallery ({unlockedCount}/{ENDING_IDS.length})
          </button>

          <button
            type="button"
            className="retro-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Import Save JSON
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Import Save JSON file"
          onChange={(e) => {
            void handleFileChange(e);
          }}
        />

        {importError && (
          <p className="start-status-error" role="alert">
            {importError}
          </p>
        )}
      </section>

      <EndingGalleryModal
        open={galleryOpen}
        endingsMeta={endingsMeta}
        gallery={gallery}
        onClose={() => setGalleryOpen(false)}
      />

      {guideMode && (
        <GameGuideModal
          startingGame={guideMode === 'start'}
          onClose={() => setGuideMode(null)}
          onFinish={() => {
            const shouldStart = guideMode === 'start';
            setGuideMode(null);
            setGuideSeen(true);
            if (shouldStart) onStartNew();
          }}
        />
      )}

      {confirmNewOpen && (
        <div
          className="vn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-new-game-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmNewOpen(false);
          }}
        >
          <div className="vn-modal vn-modal--sm">
            <div className="vn-modal__header">
              <div>
                <h2 id="confirm-new-game-title" className="vn-modal__title">
                  Overwrite Saved Progress?
                </h2>
                <p className="vn-modal__subtitle">
                  Starting a new timeline replaces your current autosave slot (unlocked endings stay
                  in the Ending Gallery).
                </p>
              </div>
            </div>
            <div className="vn-modal__footer">
              <button
                type="button"
                className="retro-btn retro-btn--ghost"
                onClick={() => setConfirmNewOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="retro-btn retro-btn--danger"
                onClick={() => {
                  setConfirmNewOpen(false);
                  onStartNew();
                }}
              >
                Start New Game
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
