import { useEffect, useRef, type ReactNode } from 'react';

// Keep a held dismissal key from spilling into the next modal or story block.
function consumeUntilKeyUp(key: string) {
  const block = (event: KeyboardEvent) => {
    if (event.key !== key) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type === 'keyup') cleanup();
  };
  const cleanup = () => {
    window.removeEventListener('keydown', block, true);
    window.removeEventListener('keyup', block, true);
    window.removeEventListener('blur', cleanup);
  };
  window.addEventListener('keydown', block, true);
  window.addEventListener('keyup', block, true);
  window.addEventListener('blur', cleanup);
}

/** A modal consumes the dismissal event before it can advance the story beneath it. */
export function CinematicModal({ titleId, onContinue, children, className = '' }: {
  titleId: string;
  onContinue: () => void;
  children: ReactNode;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const continueRef = useRef(onContinue);
  continueRef.current = onContinue;
  const readyAt = useRef(0);
  const finished = useRef(false);

  function finish() {
    if (finished.current || performance.now() < readyAt.current) return;
    finished.current = true;
    continueRef.current();
  }

  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousFocus = document.activeElement as HTMLElement | null;
    readyAt.current = performance.now() + 450;
    finished.current = false;
    dialog.showModal();
    const heading = document.getElementById(titleId);
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
    const onKey = (event: KeyboardEvent) => {
      // Preserve browser shortcuts and keyboard navigation for longer science notes.
      if (event.ctrlKey || event.metaKey || event.altKey || event.key === 'Tab' ||
          ['Shift', 'Control', 'Alt', 'Meta', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat && !event.isComposing && performance.now() >= readyAt.current) {
        consumeUntilKeyUp(event.key);
        finish();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      dialog.close();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={dialogRef} className={`cinematic-modal ${className}`} aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); finish(); }}
      onClick={event => { if (event.target === event.currentTarget) finish(); }}>
      {children}
      <button type="button" className="cinematic-continue" onClick={finish}>
        <span className="cinematic-continue__key" aria-hidden="true">↵</span>
        Press any key or click to continue
      </button>
    </dialog>
  );
}
