import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  isMuted,
  playAlarm,
  playBlip,
  playChoice,
  playClick,
  playError,
  playItemAcquired,
  playSuccess,
  playTransition,
  toggleMute,
} from './audio/sfx';
import { CharacterSprite, ItemIcon, StageBackdrop } from './assets/pixel';
import { ItemAcquiredModal } from './components/ItemAcquiredModal';
import { GameGuideModal } from './components/GameGuide';
import { useBackgroundMusic } from './audio/useBackgroundMusic';
import {
  BacklogModal,
  ChoicePanel,
  ChshChartWidget,
  DialogueBox,
  EndingGalleryModal,
  EndingPanel,
  IllusionQuizGame,
  InventoryBar,
  MorseLockGame,
  SaveToolbar,
  SceneTransition,
  ScienceNoteModal,
  StageView,
  StartScreen,
} from './components';
import { STORY_DATA } from './data/storyGraph';
import {
  exportSnapshotJson,
  loadEndingGallery,
  loadProgress,
  parseImportedSnapshotJson,
  recordEndingUnlock,
  saveProgress,
} from './engine/storage';
import {
  StoryEngine,
  computeQuizRequirement,
  type MinigameOutcome,
} from './engine/storyEngine';
import { validateStory } from './engine/validator';
import type {
  BackdropId,
  EndingGalleryState,
  GameState,
  ItemId,
  SaveSnapshot,
  SceneNode,
  StageSlot,
  StoryBlock,
  TransitionType,
} from './types/story';

type ScreenMode = 'start' | 'play';

interface ActiveTransitionState {
  key: number;
  type: TransitionType;
  title?: string;
  subtitle?: string;
}

interface ToastState {
  id: number;
  tone: 'info' | 'success' | 'error';
  message: string;
}

function loadCompatibleSnapshot(): SaveSnapshot | null {
  const snapshot = loadProgress();
  if (!snapshot) return null;
  try {
    const probe = new StoryEngine(STORY_DATA);
    probe.restoreSnapshot(snapshot);
    return snapshot;
  } catch {
    return null;
  }
}

function buildTransitionBanner(node: SceneNode): { title?: string; subtitle?: string } {
  const type = node.transition ?? 'none';
  if (type === 'chapter-curtain') {
    const title = node.chapter;
    const subtitle = node.chapterTitle ?? node.transitionSubtitle ?? node.title;
    return { title, subtitle: subtitle !== title ? subtitle : undefined };
  }
  if (type === 'time-warp' || type === 'dimension-warp' || type === 'whiteout') {
    const title = node.type === 'ending' ? (node.endingTitle ?? node.title) : node.title;
    const subtitle = node.transitionSubtitle;
    return { title, subtitle: subtitle && subtitle !== title ? subtitle : undefined };
  }
  if (node.transitionSubtitle) {
    return {
      title: node.title,
      subtitle: node.transitionSubtitle !== node.title ? node.transitionSubtitle : undefined,
    };
  }
  return {};
}

function playBlockCue(block: StoryBlock | null, fallback: 'blip' | 'none' = 'blip'): void {
  if (!block) return;
  if (block.type === 'system') {
    if (block.itemAcquired) {
      playItemAcquired();
      return;
    }
    if (block.tone === 'warning') {
      playAlarm();
      return;
    }
  }
  if (fallback === 'blip') {
    playBlip();
  }
}

export function App() {
  const engineRef = useRef<StoryEngine | null>(null);
  if (!engineRef.current) {
    const validation = validateStory(STORY_DATA);
    if (!validation.valid) {
      console.error('Story validation errors:', validation.errors);
    }
    engineRef.current = new StoryEngine(STORY_DATA);
  }

  const [screen, setScreen] = useState<ScreenMode>('start');
  const [gameState, setGameState] = useState<GameState>(() => engineRef.current!.getState());
  const [savedSnapshot, setSavedSnapshot] = useState<SaveSnapshot | null>(() =>
    loadCompatibleSnapshot(),
  );
  const [gallery, setGallery] = useState<EndingGalleryState>(() => loadEndingGallery());
  const [muted, setMuted] = useState<boolean>(() => isMuted());
  const music = useBackgroundMusic(muted, screen === 'play');
  const [autosaveLabel, setAutosaveLabel] = useState<string>('Autosaved');
  const [importError, setImportError] = useState<string | null>(null);

  const [backlogOpen, setBacklogOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [scienceNoteOpen, setScienceNoteOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeTransition, setActiveTransition] = useState<ActiveTransitionState | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [rewardQueue, setRewardQueue] = useState<ItemId[]>([]);
  const presentedItems = useRef(new Set<ItemId>());

  const queueRewards = useCallback((blocks: readonly StoryBlock[]) => {
    const items: ItemId[] = [];
    for (const block of blocks) {
      if (block.type === 'system' && block.itemAcquired && !presentedItems.current.has(block.itemAcquired)) {
        presentedItems.current.add(block.itemAcquired);
        items.push(block.itemAcquired);
      }
    }
    if (items.length) setRewardQueue(queue => [...queue, ...items]);
  }, []);

  const transitionSeqRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((tone: ToastState['tone'], message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = Date.now();
    setToast({ id, tone, message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
      toastTimerRef.current = null;
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const syncAndPersist = useCallback((): GameState => {
    const engine = engineRef.current!;
    const snapshot = engine.createSnapshot();
    const persisted = saveProgress(snapshot);
    setSavedSnapshot(snapshot);
    setAutosaveLabel(persisted ? 'Autosaved' : 'Session Only');
    setGameState(snapshot.state);
    return snapshot.state;
  }, []);

  const triggerNodeEntryEffects = useCallback((node: SceneNode) => {
    if (node.type === 'ending' && node.endingId) {
      const updatedGallery = recordEndingUnlock(node.endingId);
      setGallery(updatedGallery);
    }

    const transitionType = node.transition ?? 'none';
    if (transitionType !== 'none') {
      transitionSeqRef.current += 1;
      const banner = buildTransitionBanner(node);
      setActiveTransition({
        key: transitionSeqRef.current,
        type: transitionType,
        ...banner,
      });
      playTransition();
    } else {
      setActiveTransition(null);
      if (node.type === 'ending') {
        playSuccess();
      } else {
        playBlockCue(node.blocks[0] ?? null, 'none');
      }
    }
  }, []);

  const engine = engineRef.current!;
  const currentNode = engine.getCurrentNode();
  const currentBlock = engine.getCurrentBlock();
  const resolvedStage = engine.getResolvedStage();
  const isAtLastBlock = engine.isAtLastBlock();
  const evaluatedChoices = engine.getEvaluatedChoices();

  useEffect(() => {
    if (screen === 'play' && currentBlock) queueRewards([currentBlock]);
  }, [screen, currentBlock, queueRewards]);

  const attachedScienceNote = useMemo(() => {
    if (!currentNode.scienceNoteId) return null;
    return STORY_DATA.scienceNotes[currentNode.scienceNoteId] ?? null;
  }, [currentNode.scienceNoteId]);

  // Auto-open attached Science Note once when reaching the last block of a node
  useEffect(() => {
    if (
      screen !== 'play' ||
      activeTransition !== null ||
      rewardQueue.length > 0 ||
      !isAtLastBlock ||
      !attachedScienceNote ||
      !currentNode.autoPopupScienceNote
    ) {
      return;
    }

    if (!gameState.seenScienceNoteIds.includes(attachedScienceNote.id)) {
      setScienceNoteOpen(true);
    }
  }, [
    screen,
    activeTransition,
    rewardQueue.length,
    isAtLastBlock,
    attachedScienceNote,
    currentNode.autoPopupScienceNote,
    gameState.seenScienceNoteIds,
    syncAndPersist,
  ]);

  const savedChapterLabel = useMemo(() => {
    if (!savedSnapshot) return undefined;
    const savedNode = STORY_DATA.nodes[savedSnapshot.state.currentNodeId];
    return savedNode ? `${savedNode.chapter} — ${savedNode.title}` : undefined;
  }, [savedSnapshot]);

  const handleStartNew = useCallback(() => {
    music.start();
    presentedItems.current.clear();
    setRewardQueue([]);
    playChoice();
    const eng = engineRef.current!;
    eng.restart();
    const nextNode = eng.getCurrentNode();
    setImportError(null);
    setBacklogOpen(false);
    setScienceNoteOpen(false);
    setGalleryOpen(false);
    syncAndPersist();
    setScreen('play');
    triggerNodeEntryEffects(nextNode);
  }, [syncAndPersist, triggerNodeEntryEffects, music.start]);

  const handleContinue = useCallback(() => {
    if (!savedSnapshot) return;
    try {
      const eng = engineRef.current!;
      eng.restoreSnapshot(savedSnapshot);
      music.start();
      setRewardQueue([]);
      playClick();
      setImportError(null);
      setBacklogOpen(false);
      setScienceNoteOpen(false);
      setGalleryOpen(false);
      setActiveTransition(null);
      setGameState(eng.getState());
      setScreen('play');
    } catch (error) {
      playError();
      const message = error instanceof Error ? error.message : 'Unable to restore saved game.';
      setImportError(message);
      showToast('error', message);
    }
  }, [savedSnapshot, showToast, music.start]);

  const handleAdvanceBlock = useCallback(() => {
    const eng = engineRef.current!;
    const advanced = eng.advanceBlock();
    if (!advanced) return;
    const nextBlock = eng.getCurrentBlock();
    playBlockCue(nextBlock, 'blip');
    syncAndPersist();
  }, [syncAndPersist]);

  const handleSkipScene = useCallback(() => {
    const eng = engineRef.current!;
    const node = eng.getCurrentNode();
    const startIdx = eng.getState().currentBlockIndex;
    eng.skipToEndOfNode();
    const skippedBlocks = node.blocks.slice(startIdx + 1);
    queueRewards(skippedBlocks);
    const acquiredItem = skippedBlocks.some(
      (b) => b.type === 'system' && Boolean(b.itemAcquired),
    );
    if (acquiredItem) {
      playItemAcquired();
    } else {
      playClick();
    }
    syncAndPersist();
  }, [syncAndPersist, queueRewards]);

  const handleChoose = useCallback(
    (choiceId: string) => {
      try {
        const eng = engineRef.current!;
        playChoice();
        const nextNode = eng.choose(choiceId);
        syncAndPersist();
        triggerNodeEntryEffects(nextNode);
      } catch (error) {
        playError();
        const message = error instanceof Error ? error.message : 'Unable to select that choice.';
        showToast('error', message);
      }
    },
    [syncAndPersist, triggerNodeEntryEffects, showToast],
  );

  const handleAutoNext = useCallback(() => {
    try {
      const eng = engineRef.current!;
      playClick();
      const nextNode = eng.advanceAutoNext();
      syncAndPersist();
      triggerNodeEntryEffects(nextNode);
    } catch (error) {
      playError();
      const message = error instanceof Error ? error.message : 'Unable to advance to next scene.';
      showToast('error', message);
    }
  }, [syncAndPersist, triggerNodeEntryEffects, showToast]);

  const handleCompleteMinigame = useCallback(
    (outcome: MinigameOutcome) => {
      try {
        const eng = engineRef.current!;
        const nextNode = eng.completeMinigame(outcome);
        syncAndPersist();
        triggerNodeEntryEffects(nextNode);
      } catch (error) {
        playError();
        const message = error instanceof Error ? error.message : 'Minigame transition failed.';
        showToast('error', message);
      }
    },
    [syncAndPersist, triggerNodeEntryEffects, showToast],
  );

  const handleMinigameSfx = useCallback((kind: 'click' | 'error' | 'success') => {
    if (kind === 'click') playClick();
    else if (kind === 'error') playError();
    else playSuccess();
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = toggleMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      music.start();
      playClick();
    }
  }, [music.start]);

  const handleExportSave = useCallback(() => {
    try {
      const snapshot = engineRef.current!.createSnapshot();
      const json = exportSnapshotJson(snapshot);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const dateStamp = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `deus-1955-save-${dateStamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      playSuccess();
      showToast('success', 'Save file exported as JSON.');
    } catch (error) {
      playError();
      const message = error instanceof Error ? error.message : 'Failed to export save JSON.';
      showToast('error', message);
    }
  }, [showToast]);

  const handleImportSaveJson = useCallback(
    (jsonText: string) => {
      try {
        const snapshot = parseImportedSnapshotJson(jsonText);
        const eng = engineRef.current!;
        eng.restoreSnapshot(snapshot);
        music.start();
        presentedItems.current.clear();
        setRewardQueue([]);
        syncAndPersist();
        setImportError(null);
        setBacklogOpen(false);
        setScienceNoteOpen(false);
        setGalleryOpen(false);
        setActiveTransition(null);
        setScreen('play');
        playSuccess();
        const restoredNode = eng.getCurrentNode();
        showToast('success', `Loaded save: ${restoredNode.chapter} — ${restoredNode.title}`);
      } catch (error) {
        playError();
        const message = error instanceof Error ? error.message : 'Invalid save file.';
        setImportError(message);
        showToast('error', message);
      }
    },
    [syncAndPersist, showToast, music.start],
  );

  const handleGoHome = useCallback(() => {
    playClick();
    setBacklogOpen(false);
    setScienceNoteOpen(false);
    setActiveTransition(null);
    setRewardQueue([]);
    setScreen('start');
  }, []);

  const handleRestart = useCallback(() => {
    handleStartNew();
    showToast('info', 'Timeline reset to Prologue.');
  }, [handleStartNew, showToast]);

  const handleTransitionComplete = useCallback(() => {
    setActiveTransition(null);
    const node = engineRef.current!.getCurrentNode();
    const firstBlock = node.blocks[0] ?? null;
    if (firstBlock?.type === 'system' && firstBlock.itemAcquired) {
      playItemAcquired();
    } else if (firstBlock?.type === 'system' && firstBlock.tone === 'warning') {
      playAlarm();
    }
  }, []);

  const renderBackdrop = useCallback((backdrop: BackdropId) => {
    return <StageBackdrop backdrop={backdrop} />;
  }, []);

  const renderCharacter = useCallback((slot: StageSlot) => {
    return (
      <CharacterSprite
        character={slot.character}
        expression={slot.expression}
        flip={slot.flip}
      />
    );
  }, []);

  const renderItemIcon = useCallback((itemId: ItemId, size = 20) => {
    return <ItemIcon itemId={itemId} size={size} />;
  }, []);

  const hasPendingMinigame =
    isAtLastBlock &&
    Boolean(currentNode.minigame) &&
    !gameState.completedMinigameNodeIds.includes(currentNode.id);

  const isEndingReached =
    isAtLastBlock && currentNode.type === 'ending' && Boolean(currentNode.endingId);

  const anyModalOpen = guideOpen || backlogOpen || scienceNoteOpen || galleryOpen || activeTransition !== null || rewardQueue.length > 0;

  return (
    <div className="vn-app-root">
      {screen === 'start' ? (
        <StartScreen
          title={STORY_DATA.title}
          subtitle={STORY_DATA.subtitle}
          hasSavedGame={Boolean(savedSnapshot)}
          savedChapterLabel={savedChapterLabel}
          endingsMeta={STORY_DATA.endingsMeta}
          gallery={gallery}
          onStartNew={handleStartNew}
          onContinue={savedSnapshot ? handleContinue : undefined}
          onImportSaveJson={handleImportSaveJson}
          importError={importError}
        />
      ) : (
        <div className="vn-shell">
          <SaveToolbar
            chapterLabel={currentNode.chapter}
            sceneTitle={currentNode.title}
            muted={muted}
            autosaveLabel={autosaveLabel}
            onOpenGuide={() => setGuideOpen(true)}
            onOpenBacklog={() => {
              playClick();
              setBacklogOpen(true);
            }}
            onToggleMute={handleToggleMute}
            onExportSave={handleExportSave}
            onImportSaveJson={handleImportSaveJson}
            onGoHome={handleGoHome}
            onRestart={handleRestart}
            musicVolume={music.volume}
            onMusicVolumeChange={music.setVolume}
            musicStatus={music.status}
            onRetryMusic={music.start}
          />

          <InventoryBar
            items={STORY_DATA.items}
            flags={gameState.flags}
            renderItemIcon={renderItemIcon}
          />

          <StageView
            stage={resolvedStage}
            chapterLabel={currentNode.chapter}
            sceneTitle={currentNode.title}
            renderBackdrop={renderBackdrop}
            renderCharacter={renderCharacter}
          />

          {currentBlock && (
            <DialogueBox
              block={currentBlock}
              blockIndex={gameState.currentBlockIndex}
              totalBlocks={currentNode.blocks.length}
              isLastBlock={isAtLastBlock}
              scienceNote={attachedScienceNote}
              keyboardEnabled={!anyModalOpen && !hasPendingMinigame}
              renderItemIcon={renderItemIcon}
              onAdvance={handleAdvanceBlock}
              onSkipScene={handleSkipScene}
              onOpenScienceNote={
                attachedScienceNote
                  ? () => {
                      playClick();
                      engineRef.current!.markScienceNoteSeen(attachedScienceNote.id);
                      syncAndPersist();
                      setScienceNoteOpen(true);
                    }
                  : undefined
              }
            />
          )}

          {hasPendingMinigame && currentNode.minigame && (
            <>
              {currentNode.minigame.type === 'morse-lock' && (
                <MorseLockGame
                  key={currentNode.id}
                  spec={currentNode.minigame}
                  onComplete={(summary) =>
                    handleCompleteMinigame({ passed: true, summary })
                  }
                  onPlaySfx={handleMinigameSfx}
                />
              )}

              {currentNode.minigame.type === 'chsh-chart' && (
                <ChshChartWidget
                  key={currentNode.id}
                  spec={currentNode.minigame}
                  onComplete={(summary) => {
                    playSuccess();
                    handleCompleteMinigame({ passed: true, summary });
                  }}
                />
              )}

              {currentNode.minigame.type === 'illusion-quiz' && (() => {
                const req = computeQuizRequirement(currentNode.minigame, gameState.flags);
                return (
                  <IllusionQuizGame
                    key={currentNode.id}
                    spec={currentNode.minigame}
                    questions={STORY_DATA.quizQuestions}
                    requiredCorrect={req.required}
                    activeReductions={req.reductions}
                    items={STORY_DATA.items}
                    renderItemIcon={renderItemIcon}
                    onComplete={(passed, summary) =>
                      handleCompleteMinigame({ passed, summary })
                    }
                    onPlaySfx={handleMinigameSfx}
                  />
                );
              })()}
            </>
          )}

          {isAtLastBlock && !hasPendingMinigame && isEndingReached && currentNode.endingId && (
            <EndingPanel
              endingMeta={STORY_DATA.endingsMeta[currentNode.endingId]}
              isDraftPlaceholder={currentNode.isDraftPlaceholder}
              onPlayAgain={handleRestart}
              onReturnTitle={handleGoHome}
              onOpenGallery={() => {
                playClick();
                setGalleryOpen(true);
              }}
            />
          )}

          {isAtLastBlock && !hasPendingMinigame && !isEndingReached && (
            <ChoicePanel
              choices={evaluatedChoices}
              autoNext={currentNode.autoNext}
              onChoose={handleChoose}
              onAutoNext={handleAutoNext}
            />
          )}

          <BacklogModal
            open={backlogOpen}
            entries={gameState.history}
            onClose={() => {
              playClick();
              setBacklogOpen(false);
            }}
          />

          {guideOpen && <GameGuideModal onClose={() => setGuideOpen(false)} />}

          <ScienceNoteModal
            open={scienceNoteOpen && rewardQueue.length === 0 && activeTransition === null}
            note={attachedScienceNote}
            onClose={() => {
              playClick();
              if (attachedScienceNote) {
                engineRef.current!.markScienceNoteSeen(attachedScienceNote.id);
                syncAndPersist();
              }
              setScienceNoteOpen(false);
            }}
          />

          {rewardQueue[0] && activeTransition === null && (
            <ItemAcquiredModal key={rewardQueue[0]} item={STORY_DATA.items[rewardQueue[0]]}
              onContinue={() => setRewardQueue(queue => queue.slice(1))} />
          )}

          <EndingGalleryModal
            open={galleryOpen}
            endingsMeta={STORY_DATA.endingsMeta}
            gallery={gallery}
            onClose={() => {
              playClick();
              setGalleryOpen(false);
            }}
          />

          {activeTransition && (
            <SceneTransition
              key={activeTransition.key}
              transition={activeTransition.type}
              title={activeTransition.title}
              subtitle={activeTransition.subtitle}
              active={true}
              onComplete={handleTransitionComplete}
            />
          )}
        </div>
      )}

      {toast && (
        <div
          className={`vn-toast vn-toast--${toast.tone}`}
          role={toast.tone === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <span>{toast.message}</span>
          <button
            type="button"
            className="vn-toast__dismiss"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
