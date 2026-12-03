import { useEffect } from 'react';
import type { ScienceNote } from '../types/story';

export interface ScienceNoteModalProps {
  open: boolean;
  note: ScienceNote | null;
  onClose: () => void;
}

export function ScienceNoteModal({ open, note, onClose }: ScienceNoteModalProps) {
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

  if (!open || !note) return null;

  return (
    <div
      className="vn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="science-note-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vn-modal vn-modal--cyan">
        <div className="vn-modal__header">
          <div>
            <span className="retro-tag" style={{ color: 'var(--cyan)', marginBottom: '0.4rem' }}>
              SCIENCE NOTE // {note.chapter}
            </span>
            <h2 id="science-note-title" className="vn-modal__title">
              {note.title}
            </h2>
            {note.subtitle && <p className="vn-modal__subtitle">{note.subtitle}</p>}
          </div>
          <button type="button" className="retro-btn retro-btn--sm" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="vn-modal__body">
          <p className="science-note__summary">{note.summary}</p>

          {note.details.length > 0 && (
            <ul className="science-note__details">
              {note.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          )}

          <div className="science-note__takeaway">
            <strong>Key Quantum Takeaway</strong>
            <span>{note.takeaway}</span>
          </div>

          {note.courseReference && (
            <div className="science-note__course-ref">
              Course Reference: {note.courseReference}
            </div>
          )}
        </div>

        <div className="vn-modal__footer">
          <button type="button" className="retro-btn retro-btn--primary" onClick={onClose}>
            Got It — Resume Story
          </button>
        </div>
      </div>
    </div>
  );
}
