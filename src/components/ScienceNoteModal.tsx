import type { ScienceNote } from '../types/story';
import { CinematicModal } from './CinematicModal';
import { ScienceArtwork } from '../assets/pixel/ScienceArtwork';

export interface ScienceNoteModalProps {
  open: boolean;
  note: ScienceNote | null;
  onClose: () => void;
}

export function ScienceNoteModal({ open, note, onClose }: ScienceNoteModalProps) {
  if (!open || !note) return null;
  return <CinematicModal key={note.id} titleId="science-note-title" onContinue={onClose} className="science-cinematic">
    <span className="cinematic-eyebrow">KNOWLEDGE UNLOCKED · {note.chapter}</span>
    <div className="reward-aura reward-aura--science"><ScienceArtwork noteId={note.id} /></div>
    <h2 id="science-note-title">{note.title}</h2>
    {note.subtitle && <p className="cinematic-caption">{note.subtitle}</p>}
    <div className="science-cinematic__details" tabIndex={0} aria-label="Science explanation; use arrow keys to scroll">
      <p className="science-note__summary">{note.summary}</p>
      <ul className="science-note__details">{note.details.map((detail, i) => <li key={i}>{detail}</li>)}</ul>
      <div className="science-note__takeaway"><strong>Key Quantum Takeaway</strong><span>{note.takeaway}</span></div>
      {note.courseReference && <p className="science-note__course-ref">Course Reference: {note.courseReference}</p>}
    </div>
  </CinematicModal>;
}
