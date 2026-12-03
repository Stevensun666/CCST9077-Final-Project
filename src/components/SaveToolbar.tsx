import { useEffect, useRef, useState } from 'react';

export interface SaveToolbarProps {
  chapterLabel: string;
  sceneTitle?: string;
  muted: boolean;
  autosaveLabel?: string;
  onOpenBacklog: () => void;
  onOpenGuide: () => void;
  onToggleMute: () => void;
  onExportSave: () => void;
  onImportSaveJson: (jsonText: string) => void;
  onGoHome: () => void;
  onRestart: () => void;
  musicVolume: number;
  onMusicVolumeChange: (volume: number) => void;
  musicStatus: 'ready' | 'playing' | 'blocked' | 'error';
  onRetryMusic: () => void;
}

type ConfirmAction = 'restart' | 'home' | null;

export function SaveToolbar({
  chapterLabel,
  sceneTitle,
  muted,
  autosaveLabel = 'Autosaved',
  onOpenBacklog,
  onOpenGuide,
  onToggleMute,
  onExportSave,
  onImportSaveJson,
  onGoHome,
  onRestart,
  musicVolume,
  onMusicVolumeChange,
  musicStatus,
  onRetryMusic,
}: SaveToolbarProps) {
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!confirmAction) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmAction(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmAction]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onImportSaveJson(text);
    event.target.value = '';
  };

  return (
    <>
      <header className="save-toolbar" aria-label="Game controls">
        <div className="save-toolbar__location">
          <span className="save-toolbar__chapter">{chapterLabel}</span>
          {sceneTitle && <span className="save-toolbar__scene">{sceneTitle}</span>}
          <span className="save-toolbar__status">{autosaveLabel}</span>
        </div>

        <div className="save-toolbar__actions">
          <button type="button" className="retro-btn retro-btn--sm" onClick={onOpenGuide}>
            Guide
          </button>
          <button
            type="button"
            className="retro-btn retro-btn--sm"
            onClick={onOpenBacklog}
          >
            Backlog
          </button>

          <button
            type="button"
            className="retro-btn retro-btn--sm"
            onClick={onToggleMute}
            aria-pressed={muted}
          >
            {muted ? 'Sound: Muted' : 'Sound: On'}
          </button>

          <label className="music-volume" title="Cornfield Chase · Michael Forster">
            Music
            <input type="range" min="0" max="1" step="0.05" value={musicVolume}
              aria-label="Background music volume" onChange={e => onMusicVolumeChange(Number(e.target.value))} />
          </label>
          {(musicStatus === 'blocked' || musicStatus === 'error') && (
            <button type="button" className="retro-btn retro-btn--sm" onClick={onRetryMusic}>
              {musicStatus === 'blocked' ? 'Play music' : 'Music unavailable · Retry'}
            </button>
          )}

          <button
            type="button"
            className="retro-btn retro-btn--sm"
            onClick={onExportSave}
          >
            Export JSON
          </button>

          <button
            type="button"
            className="retro-btn retro-btn--sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>

          <button
            type="button"
            className="retro-btn retro-btn--sm retro-btn--amber"
            onClick={() => setConfirmAction('home')}
          >
            Title
          </button>

          <button
            type="button"
            className="retro-btn retro-btn--sm retro-btn--danger"
            onClick={() => setConfirmAction('restart')}
          >
            Restart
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
      </header>

      {confirmAction && (
        <div
          className="vn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="toolbar-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmAction(null);
          }}
        >
          <div className="vn-modal vn-modal--sm">
            <div className="vn-modal__header">
              <div>
                <h2 id="toolbar-confirm-title" className="vn-modal__title">
                  {confirmAction === 'restart'
                    ? 'Restart From Prologue?'
                    : 'Return to Title Screen?'}
                </h2>
                <p className="vn-modal__subtitle">
                  {confirmAction === 'restart'
                    ? 'Your current run progress and inventory flags will reset to the beginning of the story. Unlocked endings stay saved.'
                    : 'Your current session remains autosaved so you can continue later from the title screen.'}
                </p>
              </div>
            </div>
            <div className="vn-modal__footer">
              <button
                type="button"
                className="retro-btn retro-btn--ghost"
                onClick={() => setConfirmAction(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className={`retro-btn ${confirmAction === 'restart' ? 'retro-btn--danger' : 'retro-btn--primary'}`}
                onClick={() => {
                  const action = confirmAction;
                  setConfirmAction(null);
                  if (action === 'restart') {
                    onRestart();
                  } else {
                    onGoHome();
                  }
                }}
              >
                {confirmAction === 'restart' ? 'Confirm Restart' : 'Return to Title'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
