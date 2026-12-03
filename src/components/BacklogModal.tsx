import { useEffect, useRef } from 'react';
import { CHARACTER_DISPLAY_NAMES } from '../types/story';
import type { HistoryEntry } from '../types/story';
import { historyText } from './historyText';

export interface BacklogModalProps {
  open: boolean;
  entries: HistoryEntry[];
  onClose: () => void;
}

function getEntryBadge(entry: HistoryEntry): { label: string; color: string } {
  if (entry.kind === 'choice') {
    return { label: 'CHOICE', color: 'var(--emerald)' };
  }
  if (entry.kind === 'minigame') {
    return { label: 'MINIGAME', color: 'var(--cyan)' };
  }
  switch (entry.blockType) {
    case 'dialogue': {
      const speakerLabel =
        entry.speakerName ??
        (entry.speaker ? CHARACTER_DISPLAY_NAMES[entry.speaker] : 'Dialogue');
      return { label: speakerLabel, color: 'var(--cyan)' };
    }
    case 'thought':
      return { label: 'THOUGHT', color: 'var(--violet)' };
    case 'system':
      return { label: 'SYSTEM', color: 'var(--amber)' };
    case 'narration':
    default:
      return { label: 'SCENE', color: 'var(--amber)' };
  }
}

export function BacklogModal({ open, entries, onClose }: BacklogModalProps) {
  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    listEndRef.current?.scrollIntoView({ behavior: 'auto' });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="vn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backlog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vn-modal">
        <div className="vn-modal__header">
          <div>
            <h2 id="backlog-modal-title" className="vn-modal__title">
              Transcript Backlog ({entries.length})
            </h2>
            <p className="vn-modal__subtitle">
              Chronological record of scenes, dialogues, thoughts, and choices.
            </p>
          </div>
          <button type="button" className="retro-btn retro-btn--sm" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="vn-modal__body">
          {entries.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
              No dialogue or scene history recorded yet.
            </p>
          ) : (
            <div className="backlog-list">
              {entries.map((entry) => {
                const badge = getEntryBadge(entry);
                return (
                  <article key={entry.id} className="backlog-entry">
                    <div className="backlog-entry__head">
                      <span className="retro-tag" style={{ color: badge.color }}>
                        {badge.label}
                      </span>
                      <span className="backlog-entry__scene">
                        {entry.chapter} — {entry.sceneTitle}
                      </span>
                    </div>
                    <p
                      className="backlog-entry__text"
                      style={entry.blockType === 'thought' ? { fontStyle: 'italic' } : undefined}
                    >
                      {historyText(entry)}
                    </p>
                  </article>
                );
              })}
              <div ref={listEndRef} />
            </div>
          )}
        </div>

        <div className="vn-modal__footer">
          <button type="button" className="retro-btn retro-btn--primary" onClick={onClose}>
            Return to Scene
          </button>
        </div>
      </div>
    </div>
  );
}
