/**
 * Core shared TypeScript contract for CCST9077 Interactive Story v2 (DEUS // 1955).
 *
 * This file is the single source of truth shared across:
 * - Engine layer (`src/engine/*`, `src/audio/*`)
 * - Story data layer (`src/data/*`)
 * - Pixel art asset layer (`src/assets/pixel/*`)
 * - UI & minigame components (`src/components/*`, `src/App.tsx`)
 */

// ---------------------------------------------------------------------------
// Core Identifiers & Enums
// ---------------------------------------------------------------------------

export type CharacterId = 'you' | 'einstein' | 'alice' | 'prof-yang' | 'classmate';

export type CharacterExpression =
  | 'default'
  | 'calm'
  | 'manic'
  | 'weary'
  | 'neutral'
  | 'worried'
  | 'determined';

export type BackdropId =
  | 'lecture-hall'
  | 'princeton-campus'
  | 'lab'
  | 'cell'
  | 'central-deus'
  | 'illusion';

export type ItemId = 'LAB_INFO' | 'BOX_EVIDENCE' | 'ALICE_SUPPORT' | 'BELL_EVIDENCE';

export type FlagKey = ItemId | 'EINSTEIN_TRUST' | 'ALICE_TRUST';

export type TransitionType =
  | 'none'
  | 'crossfade'
  | 'chapter-curtain'
  | 'time-warp'
  | 'shake'
  | 'dimension-warp'
  | 'whiteout';

export type EndingId =
  | 'end-1-reality'
  | 'end-2-genius'
  | 'end-3-perfect'
  | 'end-4-zero';

export type StoryFlags = Record<FlagKey, boolean>;

export const CHARACTER_IDS: readonly CharacterId[] = [
  'you',
  'einstein',
  'alice',
  'prof-yang',
  'classmate',
] as const;

export const BACKDROP_IDS: readonly BackdropId[] = [
  'lecture-hall',
  'princeton-campus',
  'lab',
  'cell',
  'central-deus',
  'illusion',
] as const;

export const ITEM_IDS: readonly ItemId[] = [
  'LAB_INFO',
  'BOX_EVIDENCE',
  'ALICE_SUPPORT',
  'BELL_EVIDENCE',
] as const;

export const FLAG_KEYS: readonly FlagKey[] = [
  'LAB_INFO',
  'BOX_EVIDENCE',
  'ALICE_SUPPORT',
  'BELL_EVIDENCE',
  'EINSTEIN_TRUST',
  'ALICE_TRUST',
] as const;

export const ENDING_IDS: readonly EndingId[] = [
  'end-1-reality',
  'end-2-genius',
  'end-3-perfect',
  'end-4-zero',
] as const;

export const TRANSITION_TYPES: readonly TransitionType[] = [
  'none',
  'crossfade',
  'chapter-curtain',
  'time-warp',
  'shake',
  'dimension-warp',
  'whiteout',
] as const;

export const CHARACTER_DISPLAY_NAMES: Record<CharacterId, string> = {
  you: 'You',
  einstein: 'Albert Einstein',
  alice: 'Alice',
  'prof-yang': 'Professor Yang',
  classmate: 'Classmate',
};

export const SAVE_SCHEMA_VERSION = 1;

// ---------------------------------------------------------------------------
// Visual Novel Stage & Story Blocks
// ---------------------------------------------------------------------------

export interface StageSlot {
  character: CharacterId;
  expression?: CharacterExpression;
  /** Optional horizontal mirror for character sprite orientation on stage. */
  flip?: boolean;
}

export interface StageDirective {
  /** Left stage slot: omit to preserve previous slot, set `null` to clear. */
  left?: StageSlot | null;
  /** Right stage slot: omit to preserve previous slot, set `null` to clear. */
  right?: StageSlot | null;
  /** Highlights the active speaking side while dimming the passive side. */
  activeSpeaker?: 'left' | 'right' | 'none';
  /** Optional backdrop override for mid-scene location shifts. */
  backdrop?: BackdropId;
  /** Optional one-shot screen shake cue when this block is displayed. */
  shake?: boolean;
}

export interface ResolvedStage {
  left: StageSlot | null;
  right: StageSlot | null;
  activeSpeaker: 'left' | 'right' | 'none';
  backdrop: BackdropId;
  shake: boolean;
}

export interface NarrationBlock {
  type: 'narration';
  text: string;
  stage?: StageDirective;
}

export interface DialogueBlock {
  type: 'dialogue';
  speaker: CharacterId;
  speakerName?: string;
  expression?: CharacterExpression;
  text: string;
  stage?: StageDirective;
}

export interface ThoughtBlock {
  type: 'thought';
  text: string;
  stage?: StageDirective;
}

export interface SystemBlock {
  type: 'system';
  text: string;
  itemAcquired?: ItemId;
  tone?: 'info' | 'item' | 'warning';
  stage?: StageDirective;
}

export type StoryBlock = NarrationBlock | DialogueBlock | ThoughtBlock | SystemBlock;

// ---------------------------------------------------------------------------
// Conditions, Effects, Choices & Routing
// ---------------------------------------------------------------------------

export interface Condition {
  flag: FlagKey;
  equals: boolean;
}

export interface Effect {
  flag: FlagKey;
  value: boolean;
}

export interface ConditionalRoute {
  conditions: Condition[];
  targetNodeId: string;
}

export interface Choice {
  id: string;
  text: string;
  subtitle?: string;
  /** Default/fallback target node ID if no `conditionalRoutes` entry matches. */
  targetNodeId: string;
  /** Checked in order; first route whose `conditions` all pass is taken. */
  conditionalRoutes?: ConditionalRoute[];
  /** Optional availability conditions for showing/enabling this choice. */
  conditions?: Condition[];
  /** Behavior when `conditions` are not met (default: `'hide'`). */
  unavailable?: 'hide' | 'disable';
  /** Optional hint shown when `unavailable === 'disable'` and locked. */
  lockedReason?: string;
  /** Flag mutations applied when this choice is selected. */
  effects?: Effect[];
}

export interface EvaluatedChoice {
  choice: Choice;
  available: boolean;
  visible: boolean;
  lockedReason?: string;
}

export interface AutoNextDirective {
  /** Default/fallback target node ID when advancing past a node with no choices. */
  targetNodeId: string;
  /** Checked in order; first route whose `conditions` all pass is taken. */
  conditionalRoutes?: ConditionalRoute[];
  /** Optional button label for advancing when displayed as a single CTA. */
  label?: string;
}

// ---------------------------------------------------------------------------
// Minigames
// ---------------------------------------------------------------------------

export interface MorseLockMinigameSpec {
  type: 'morse-lock';
  targetCode: string;
  morseSequence: string;
  prompt: string;
  hint: string;
  nextNodeId: string;
}

export interface ChshChartMinigameSpec {
  type: 'chsh-chart';
  mode: 'classical' | 'quantum';
  classicalRate: number;
  quantumRate: number;
  summary: string;
  nextNodeId: string;
}

export interface IllusionQuizMinigameSpec {
  type: 'illusion-quiz';
  baseRequired: number;
  reductionFlags: FlagKey[];
  passTargetNodeId: string;
  failTargetNodeId: string;
}

export type MinigameSpec =
  | MorseLockMinigameSpec
  | ChshChartMinigameSpec
  | IllusionQuizMinigameSpec;

// ---------------------------------------------------------------------------
// Scene Nodes & Story Content Metadata
// ---------------------------------------------------------------------------

export interface SceneNode {
  id: string;
  chapter: string;
  chapterTitle?: string;
  title: string;
  type: 'scene' | 'ending';
  endingId?: EndingId;
  endingTitle?: string;
  isDraftPlaceholder?: boolean;
  backdrop: BackdropId;
  initialStage?: StageDirective;
  transition?: TransitionType;
  transitionSubtitle?: string;
  blocks: StoryBlock[];
  scienceNoteId?: string;
  autoPopupScienceNote?: boolean;
  minigame?: MinigameSpec;
  choices: Choice[];
  autoNext?: AutoNextDirective;
  /** Optional flag mutations applied automatically upon entering this node. */
  onEnterEffects?: Effect[];
}

export interface ItemMetadata {
  id: ItemId;
  name: string;
  shortLabel: string;
  description: string;
  chapterFound: string;
  effectSummary: string;
}

export interface ScienceNote {
  id: string;
  chapter: string;
  title: string;
  subtitle?: string;
  summary: string;
  details: string[];
  takeaway: string;
  courseReference?: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EndingMetadata {
  id: EndingId;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  nodeId: string;
  isDraftPlaceholder?: boolean;
}

export interface StoryDefinition {
  id: string;
  version: string;
  title: string;
  subtitle: string;
  startNodeId: string;
  initialFlags: StoryFlags;
  nodes: Record<string, SceneNode>;
  items: Record<ItemId, ItemMetadata>;
  scienceNotes: Record<string, ScienceNote>;
  quizQuestions: QuizQuestion[];
  endingsMeta: Record<EndingId, EndingMetadata>;
}

// ---------------------------------------------------------------------------
// Runtime State, History, Persistence & Validation
// ---------------------------------------------------------------------------

export interface HistoryEntry {
  id: string;
  nodeId: string;
  chapter: string;
  sceneTitle: string;
  kind: 'block' | 'choice' | 'minigame';
  blockType?: StoryBlock['type'];
  speaker?: CharacterId;
  speakerName?: string;
  text: string;
  choiceId?: string;
  timestamp: number;
}

export interface GameState {
  storyId: string;
  storyVersion: string;
  currentNodeId: string;
  currentBlockIndex: number;
  flags: StoryFlags;
  visitedNodeIds: string[];
  unlockedEndings: EndingId[];
  history: HistoryEntry[];
  completedMinigameNodeIds: string[];
  seenScienceNoteIds: string[];
  startedAt: number;
  updatedAt: number;
}

export interface SaveSnapshot {
  schemaVersion: number;
  savedAt: number;
  state: GameState;
}

export interface EndingGalleryEntry {
  unlockedAt: number;
  count: number;
}

export interface EndingGalleryState {
  schemaVersion: number;
  unlocked: Partial<Record<EndingId, EndingGalleryEntry>>;
}

export interface ValidationReport {
  valid: boolean;
  errors: string[];
  warnings: string[];
}
