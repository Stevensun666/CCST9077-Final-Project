import { useEffect, useRef, useState } from 'react';

const steps = [
  { eyebrow: '01 / READING', title: 'Read the story' },
  { eyebrow: '02 / CHOICES', title: 'Choose your path' },
  { eyebrow: '03 / EVIDENCE', title: 'Collect key items' },
  { eyebrow: '04 / CHALLENGES', title: 'Solve the challenges' },
  { eyebrow: '05 / SAVING', title: 'Save and return' },
] as const;

export function GameGuide({ onFinish, onClose, startingGame = false }: {
  onFinish: () => void;
  onClose: () => void;
  startingGame?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [sampleLine, setSampleLine] = useState(0);
  const [sampleChoice, setSampleChoice] = useState<string | null>(null);
  const [sampleItemOpen, setSampleItemOpen] = useState(false);

  return (
    <div className="guide-walkthrough">
      <div className="guide-progress" aria-label={`Tutorial step ${step + 1} of ${steps.length}`}>
        {steps.map((item, index) => (
          <span key={item.eyebrow} className={index <= step ? 'guide-progress__active' : ''} />
        ))}
      </div>
      <div className="guide-walkthrough__body" key={step}>
        <p className="guide-eyebrow">{steps[step].eyebrow} · {step + 1} OF {steps.length}</p>
        <h3 aria-live="polite">{steps[step].title}</h3>
        {step === 0 && <>
          <p>Read each panel, then click the story box, press <kbd>Space</kbd> / <kbd>Enter</kbd>, or click <strong>Next →</strong>. Try the example below:</p>
          <div className="guide-demo guide-demo--story">
            <span className="guide-demo__tag">[ {sampleLine === 0 ? 'SCENE' : 'THOUGHT'} ]</span>
            <p>{sampleLine === 0 ? 'A strange machine hums in the laboratory.' : 'I should find out what it does.'}</p>
            <button type="button" className="retro-btn retro-btn--sm retro-btn--amber"
              onClick={() => setSampleLine(line => (line + 1) % 2)}>Try Next →</button>
          </div>
          <p>At the last panel, use the action below to continue. <strong>Skip Scene Text</strong> jumps to the end of the current scene; <strong>Backlog</strong> opens the transcript. Chapter illustrations and item pop-ups wait for your input before continuing.</p>
        </>}
        {step === 1 && <>
          <p>When the scene ends, choose an action. Each choice can change what you discover, who helps you, and which ending you reach. Try a practice choice:</p>
          <div className="guide-demo guide-demo--choices">
            <span className="guide-demo__tag">CHOOSE YOUR ACTION · PRACTICE</span>
            {['Investigate the room', 'Talk to a colleague'].map(choice => (
              <button key={choice} type="button" className={`guide-choice ${sampleChoice === choice ? 'guide-choice--selected' : ''}`}
                onClick={() => setSampleChoice(choice)}>{choice}<span>→</span></button>
            ))}
            <p aria-live="polite">{sampleChoice ? `You chose: ${sampleChoice}. This example does not affect your game.` : 'Select either option to try it.'}</p>
          </div>
          <p>Some options may be unavailable until you have the right evidence. If there is no choice, click the <strong>Continue</strong> button instead.</p>
        </>}
        {step === 2 && <>
          <p>There are up to <strong>four key items</strong> to discover through your choices. They can be important later in the story or in the final chapter, so pay attention to where you explore.</p>
          <div className="guide-demo guide-demo--inventory">
            <span className="guide-demo__tag">KEY EVIDENCE · PRACTICE</span>
            <div className="guide-demo__slots">
              <button type="button" className="guide-example-item" aria-expanded={sampleItemOpen}
                onClick={() => setSampleItemOpen(open => !open)}><span>✦</span> Example item</button>
              {[1, 2, 3].map(slot => <span className="guide-empty-slot" key={slot}>?</span>)}
            </div>
            <p aria-live="polite">{sampleItemOpen ? 'Example item: inspecting an acquired item reveals its description and effect.' : 'Click the example item to inspect it.'}</p>
          </div>
          <p>In the game, newly found items appear in a pop-up and in the <strong>Key Evidence</strong> bar. Click an acquired item to review its description and effect; a question mark marks an empty slot.</p>
        </>}
        {step === 3 && <>
          <p>Some scenes open interactive challenges below the story. Read their instructions and use the on-screen controls; completing a challenge moves the story forward.</p>
          <div className="guide-demo guide-demo--challenge">
            <span className="guide-demo__tag">CHALLENGE GUIDE</span>
            <div><b>01</b><span><strong>Code lock</strong>Use the Morse reference and keypad; clear or delete a digit before unlocking.</span></div>
            <div><b>02</b><span><strong>Experiment</strong>Watch the trial results or skip the simulation, then continue.</span></div>
            <div><b>03</b><span><strong>Quiz</strong>Select one answer per question and read the explanation before moving on.</span></div>
          </div>
          <p>Science Note buttons explain the physics. An unfinished challenge starts over if you leave and return.</p>
        </>}
        {step === 4 && <>
          <p>Progress is automatically saved in this browser as you play. Check the status in the top bar:</p>
          <div className="guide-demo guide-demo--save">
            <div><span className="guide-status">Autosaved</span><span>Safe to return later in this browser.</span></div>
            <div><span className="guide-status guide-status--warning">Session Only</span><span>Saving failed; export a file before leaving.</span></div>
            <div className="guide-save-flow"><span>Title</span><b>→</b><span>Continue Saved Session</span></div>
          </div>
          <p>Choose <strong>Title</strong> to leave the game, or close the tab after an autosave. Back on the start screen, choose <strong>Continue Saved Session</strong>. Use <strong>Export JSON</strong> to keep a backup and <strong>Import JSON</strong> to restore it.</p>
          <p><strong>Restart</strong> or starting a new game replaces the current run. Unlocked endings stay in the Ending Gallery. Sound and music controls are also in the top bar.</p>
        </>}
      </div>
      <div className="guide-walkthrough__footer">
        <button type="button" className="retro-btn retro-btn--sm retro-btn--ghost" onClick={onClose}>
          {startingGame ? 'Back to Title' : 'Close'}
        </button>
        {startingGame && <button type="button" className="retro-btn retro-btn--sm retro-btn--ghost" onClick={onFinish}>Skip &amp; Start</button>}
        {step > 0 && <button type="button" className="retro-btn retro-btn--sm" onClick={() => setStep(value => value - 1)}>← Back</button>}
        <button type="button" className="retro-btn retro-btn--sm retro-btn--primary"
          onClick={() => step === steps.length - 1 ? onFinish() : setStep(value => value + 1)}>
          {step === steps.length - 1 ? (startingGame ? 'Start Adventure →' : 'Done') : 'Next Step →'}
        </button>
      </div>
    </div>
  );
}

export function GameGuideModal({ onClose, onFinish = onClose, startingGame = false }: {
  onClose: () => void;
  onFinish?: () => void;
  startingGame?: boolean;
}) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalRef.current?.querySelector<HTMLElement>('#game-guide-title')?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'Tab' && modalRef.current) {
        const controls = Array.from(modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ));
        if (!controls.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement as HTMLElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div className="vn-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="game-guide-title"
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="vn-modal guide-modal" ref={modalRef}>
        <div className="vn-modal__header">
          <div>
            <p className="guide-modal__eyebrow">DEUS // 1955 · FIELD MANUAL</p>
            <h2 id="game-guide-title" className="vn-modal__title" tabIndex={-1}>New Player Guide</h2>
          </div>
          <button type="button" className="retro-btn retro-btn--sm" onClick={onClose}>Close</button>
        </div>
        <GameGuide onFinish={onFinish} onClose={onClose} startingGame={startingGame} />
      </div>
    </div>
  );
}
