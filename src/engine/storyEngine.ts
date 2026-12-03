import {
  FLAG_KEYS,
  ITEM_IDS,
  SAVE_SCHEMA_VERSION,
  type Choice,
  type Condition,
  type ConditionalRoute,
  type Effect,
  type EndingId,
  type EvaluatedChoice,
  type FlagKey,
  type GameState,
  type HistoryEntry,
  type IllusionQuizMinigameSpec,
  type ItemId,
  type ResolvedStage,
  type SaveSnapshot,
  type SceneNode,
  type StageDirective,
  type StageSlot,
  type StoryBlock,
  type StoryDefinition,
  type StoryFlags,
} from '../types/story.ts';

export interface QuizRequirementResult {
  required: number;
  total: number;
  reductions: FlagKey[];
}

export interface MinigameOutcome {
  passed?: boolean;
  summary?: string;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cloneFlags(flags: StoryFlags): StoryFlags {
  const cloned = {} as StoryFlags;
  for (const key of FLAG_KEYS) {
    cloned[key] = Boolean(flags[key]);
  }
  return cloned;
}

function cloneStageSlot(slot: StageSlot | null | undefined): StageSlot | null {
  if (!slot) {
    return null;
  }
  return {
    character: slot.character,
    ...(slot.expression !== undefined ? { expression: slot.expression } : {}),
    ...(slot.flip !== undefined ? { flip: slot.flip } : {}),
  };
}

function cloneHistoryEntry(entry: HistoryEntry): HistoryEntry {
  return { ...entry };
}

export function cloneGameState(state: GameState): GameState {
  return {
    storyId: state.storyId,
    storyVersion: state.storyVersion,
    currentNodeId: state.currentNodeId,
    currentBlockIndex: state.currentBlockIndex,
    flags: cloneFlags(state.flags),
    visitedNodeIds: [...state.visitedNodeIds],
    unlockedEndings: [...state.unlockedEndings],
    history: state.history.map(cloneHistoryEntry),
    completedMinigameNodeIds: [...state.completedMinigameNodeIds],
    seenScienceNoteIds: [...state.seenScienceNoteIds],
    startedAt: state.startedAt,
    updatedAt: state.updatedAt,
  };
}

/**
 * Evaluates whether all conditions are satisfied by the provided flags.
 * An empty or undefined condition list evaluates to `true`.
 */
export function evaluateConditions(
  conditions: Condition[] | undefined,
  flags: StoryFlags,
): boolean {
  if (!conditions || conditions.length === 0) {
    return true;
  }
  return conditions.every((cond) => Boolean(flags[cond.flag]) === cond.equals);
}

/**
 * Returns a new StoryFlags object with the specified effects applied immutably.
 */
export function applyEffects(
  flags: StoryFlags,
  effects: Effect[] | undefined,
): StoryFlags {
  const next = cloneFlags(flags);
  if (!effects || effects.length === 0) {
    return next;
  }
  for (const effect of effects) {
    next[effect.flag] = effect.value;
  }
  return next;
}

/**
 * Checks conditional routes in order and returns the first matching targetNodeId,
 * falling back to `defaultTarget` when no conditional route matches.
 */
export function resolveTargetNodeId(
  defaultTarget: string,
  conditionalRoutes: ConditionalRoute[] | undefined,
  flags: StoryFlags,
): string {
  if (conditionalRoutes && conditionalRoutes.length > 0) {
    for (const route of conditionalRoutes) {
      if (evaluateConditions(route.conditions, flags)) {
        return route.targetNodeId;
      }
    }
  }
  return defaultTarget;
}

function applyStageDirective(
  stage: ResolvedStage,
  directive: StageDirective | undefined,
): void {
  if (!directive) {
    return;
  }
  if (directive.left !== undefined) {
    stage.left = cloneStageSlot(directive.left);
  }
  if (directive.right !== undefined) {
    stage.right = cloneStageSlot(directive.right);
  }
  if (directive.activeSpeaker !== undefined) {
    stage.activeSpeaker = directive.activeSpeaker;
  }
  if (directive.backdrop !== undefined) {
    stage.backdrop = directive.backdrop;
  }
}

/**
 * Resolves the cumulative visual novel stage (left/right slots, active speaker,
 * backdrop, and one-shot shake cue) for `node` at `blockIndex`.
 */
export function resolveStageForBlock(
  node: SceneNode,
  blockIndex: number,
): ResolvedStage {
  const stage: ResolvedStage = {
    left: null,
    right: null,
    activeSpeaker: 'none',
    backdrop: node.backdrop,
    shake: false,
  };

  applyStageDirective(stage, node.initialStage);

  if (node.blocks.length === 0 || blockIndex < 0) {
    stage.shake = Boolean(node.initialStage?.shake);
    return stage;
  }

  const clampedIndex = Math.min(blockIndex, node.blocks.length - 1);

  for (let i = 0; i <= clampedIndex; i += 1) {
    const block = node.blocks[i];
    applyStageDirective(stage, block.stage);

    if (block.type === 'dialogue') {
      // If dialogue specifies an expression and the block didn't explicitly
      // replace that speaker's slot, update the matching slot's expression.
      if (block.expression !== undefined) {
        if (
          block.stage?.left === undefined &&
          stage.left &&
          stage.left.character === block.speaker
        ) {
          stage.left = { ...stage.left, expression: block.expression };
        }
        if (
          block.stage?.right === undefined &&
          stage.right &&
          stage.right.character === block.speaker
        ) {
          stage.right = { ...stage.right, expression: block.expression };
        }
      }

      // If activeSpeaker was not explicitly set on this dialogue block,
      // highlight the slot matching the current speaker when unambiguous.
      if (block.stage?.activeSpeaker === undefined) {
        const leftMatches = stage.left?.character === block.speaker;
        const rightMatches = stage.right?.character === block.speaker;
        if (leftMatches && !rightMatches) {
          stage.activeSpeaker = 'left';
        } else if (rightMatches && !leftMatches) {
          stage.activeSpeaker = 'right';
        }
      }
    }

    if (i === clampedIndex) {
      const explicitBlockShake = block.stage?.shake;
      if (i === 0 && explicitBlockShake === undefined) {
        stage.shake = Boolean(node.initialStage?.shake);
      } else {
        stage.shake = Boolean(explicitBlockShake);
      }
    }
  }

  return stage;
}

/**
 * Computes the passing threshold for the Final Chapter Illusion Quiz.
 * Each active reduction flag reduces `baseRequired` by 1, clamped to `>= 1`.
 */
export function computeQuizRequirement(
  spec: IllusionQuizMinigameSpec,
  flags: StoryFlags,
): QuizRequirementResult {
  const reductions = spec.reductionFlags.filter((flag) => Boolean(flags[flag]));
  const total = spec.baseRequired;
  const required = Math.max(1, spec.baseRequired - reductions.length);
  return {
    required,
    total,
    reductions,
  };
}

function assertValidFlagsObject(
  flags: unknown,
  contextLabel: string,
): asserts flags is StoryFlags {
  if (!isPlainObject(flags)) {
    throw new Error(`${contextLabel}: flags must be a plain object.`);
  }
  for (const key of FLAG_KEYS) {
    if (typeof flags[key] !== 'boolean') {
      throw new Error(
        `${contextLabel}: flag "${key}" must be a boolean, got ${typeof flags[key]}.`,
      );
    }
  }
}

function assertValidStringArray(
  value: unknown,
  fieldName: string,
  contextLabel: string,
): asserts value is string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    throw new Error(`${contextLabel}: "${fieldName}" must be an array of strings.`);
  }
}

function assertValidHistoryArray(
  value: unknown,
  contextLabel: string,
): asserts value is HistoryEntry[] {
  if (!Array.isArray(value)) {
    throw new Error(`${contextLabel}: "history" must be an array.`);
  }
  for (let i = 0; i < value.length; i += 1) {
    const entry = value[i];
    if (!isPlainObject(entry)) {
      throw new Error(`${contextLabel}: history[${i}] must be an object.`);
    }
    if (
      typeof entry.id !== 'string' ||
      typeof entry.nodeId !== 'string' ||
      typeof entry.chapter !== 'string' ||
      typeof entry.sceneTitle !== 'string' ||
      typeof entry.text !== 'string' ||
      typeof entry.timestamp !== 'number' ||
      !Number.isFinite(entry.timestamp)
    ) {
      throw new Error(`${contextLabel}: history[${i}] is missing required fields.`);
    }
    if (entry.kind !== 'block' && entry.kind !== 'choice' && entry.kind !== 'minigame') {
      throw new Error(`${contextLabel}: history[${i}] has invalid kind.`);
    }
  }
}

/**
 * Validates that an unknown value conforms to `SaveSnapshot` (schema version,
 * timestamps, state structure, and boolean flags). Throws a descriptive Error on failure.
 */
export function assertValidSaveSnapshot(
  snapshot: unknown,
): asserts snapshot is SaveSnapshot {
  if (!isPlainObject(snapshot)) {
    throw new Error('Invalid save snapshot: expected an object.');
  }
  if (snapshot.schemaVersion !== SAVE_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported save snapshot schemaVersion: expected ${SAVE_SCHEMA_VERSION}, got ${String(snapshot.schemaVersion)}.`,
    );
  }
  if (typeof snapshot.savedAt !== 'number' || !Number.isFinite(snapshot.savedAt)) {
    throw new Error('Invalid save snapshot: savedAt must be a finite number.');
  }

  const state = snapshot.state;
  if (!isPlainObject(state)) {
    throw new Error('Invalid save snapshot: state must be an object.');
  }
  if (typeof state.storyId !== 'string' || state.storyId.length === 0) {
    throw new Error('Invalid save snapshot: state.storyId must be a non-empty string.');
  }
  if (typeof state.storyVersion !== 'string' || state.storyVersion.length === 0) {
    throw new Error('Invalid save snapshot: state.storyVersion must be a non-empty string.');
  }
  if (typeof state.currentNodeId !== 'string' || state.currentNodeId.length === 0) {
    throw new Error('Invalid save snapshot: state.currentNodeId must be a non-empty string.');
  }
  if (
    typeof state.currentBlockIndex !== 'number' ||
    !Number.isInteger(state.currentBlockIndex) ||
    state.currentBlockIndex < 0
  ) {
    throw new Error(
      'Invalid save snapshot: state.currentBlockIndex must be a non-negative integer.',
    );
  }
  if (typeof state.startedAt !== 'number' || !Number.isFinite(state.startedAt)) {
    throw new Error('Invalid save snapshot: state.startedAt must be a finite number.');
  }
  if (typeof state.updatedAt !== 'number' || !Number.isFinite(state.updatedAt)) {
    throw new Error('Invalid save snapshot: state.updatedAt must be a finite number.');
  }

  assertValidFlagsObject(state.flags, 'Invalid save snapshot');
  assertValidStringArray(state.visitedNodeIds, 'visitedNodeIds', 'Invalid save snapshot');
  assertValidStringArray(state.unlockedEndings, 'unlockedEndings', 'Invalid save snapshot');
  assertValidHistoryArray(state.history, 'Invalid save snapshot');
  assertValidStringArray(
    state.completedMinigameNodeIds,
    'completedMinigameNodeIds',
    'Invalid save snapshot',
  );
  assertValidStringArray(
    state.seenScienceNoteIds,
    'seenScienceNoteIds',
    'Invalid save snapshot',
  );
}

/**
 * Pure TypeScript visual novel state machine for DEUS // 1955.
 * Has zero React or DOM dependencies.
 */
export class StoryEngine {
  private readonly story: StoryDefinition;
  private state: GameState;
  private historySeq = 0;

  constructor(story: StoryDefinition, initialState?: GameState) {
    if (!story || !isPlainObject(story.nodes)) {
      throw new Error('Invalid story definition: nodes map is required.');
    }
    if (!story.nodes[story.startNodeId]) {
      throw new Error(
        `Invalid story definition: startNodeId "${story.startNodeId}" does not exist in nodes.`,
      );
    }
    assertValidFlagsObject(story.initialFlags, 'Invalid story initialFlags');

    this.story = story;

    if (initialState !== undefined) {
      this.validateStateAgainstStory(initialState, 'Invalid initialState');
      this.state = cloneGameState(initialState);
      this.historySeq = this.state.history.length;
    } else {
      const now = Date.now();
      this.state = {
        storyId: story.id,
        storyVersion: story.version,
        currentNodeId: story.startNodeId,
        currentBlockIndex: 0,
        flags: cloneFlags(story.initialFlags),
        visitedNodeIds: [],
        unlockedEndings: [],
        history: [],
        completedMinigameNodeIds: [],
        seenScienceNoteIds: [],
        startedAt: now,
        updatedAt: now,
      };
      this.enterNode(story.startNodeId, now);
    }
  }

  getStory(): StoryDefinition {
    return this.story;
  }

  getState(): GameState {
    return cloneGameState(this.state);
  }

  getCurrentNode(): SceneNode {
    const node = this.story.nodes[this.state.currentNodeId];
    if (!node) {
      throw new Error(`Current node "${this.state.currentNodeId}" not found in story.`);
    }
    return node;
  }

  getCurrentBlock(): StoryBlock | null {
    const node = this.getCurrentNode();
    return node.blocks[this.state.currentBlockIndex] ?? null;
  }

  getResolvedStage(): ResolvedStage {
    return resolveStageForBlock(this.getCurrentNode(), this.state.currentBlockIndex);
  }

  isAtLastBlock(): boolean {
    const node = this.getCurrentNode();
    if (node.blocks.length === 0) {
      return true;
    }
    return this.state.currentBlockIndex >= node.blocks.length - 1;
  }

  advanceBlock(): boolean {
    if (this.isAtLastBlock()) {
      return false;
    }
    const node = this.getCurrentNode();
    this.state.currentBlockIndex += 1;
    const block = node.blocks[this.state.currentBlockIndex];
    const now = Date.now();
    if (block) {
      this.recordBlockHistory(node, block, now);
    }
    this.state.updatedAt = now;
    return true;
  }

  skipToEndOfNode(): void {
    const node = this.getCurrentNode();
    if (node.blocks.length === 0 || this.isAtLastBlock()) {
      return;
    }
    const now = Date.now();
    const lastIndex = node.blocks.length - 1;
    for (let i = this.state.currentBlockIndex + 1; i <= lastIndex; i += 1) {
      const block = node.blocks[i];
      if (block) {
        this.recordBlockHistory(node, block, now);
      }
    }
    this.state.currentBlockIndex = lastIndex;
    this.state.updatedAt = now;
  }

  getEvaluatedChoices(): EvaluatedChoice[] {
    const node = this.getCurrentNode();
    return node.choices.map((choice) => this.evaluateSingleChoice(choice));
  }

  choose(choiceId: string): SceneNode {
    const node = this.getCurrentNode();
    const choice = node.choices.find((c) => c.id === choiceId);
    if (!choice) {
      throw new Error(
        `Choice "${choiceId}" does not exist on node "${node.id}".`,
      );
    }

    const available = evaluateConditions(choice.conditions, this.state.flags);
    if (!available) {
      throw new Error(
        `Choice "${choiceId}" on node "${node.id}" is not available under current flags.`,
      );
    }

    const nextFlags = applyEffects(this.state.flags, choice.effects);
    const targetNodeId = resolveTargetNodeId(
      choice.targetNodeId,
      choice.conditionalRoutes,
      nextFlags,
    );

    if (!this.story.nodes[targetNodeId]) {
      throw new Error(
        `Choice "${choiceId}" resolves to unknown target node "${targetNodeId}".`,
      );
    }

    const now = Date.now();
    this.state.flags = nextFlags;
    this.pushHistory({
      id: this.nextHistoryId(now),
      nodeId: node.id,
      chapter: node.chapter,
      sceneTitle: node.title,
      kind: 'choice',
      text: choice.text,
      choiceId: choice.id,
      timestamp: now,
    });

    this.enterNode(targetNodeId, now);
    return this.getCurrentNode();
  }

  advanceAutoNext(): SceneNode {
    const node = this.getCurrentNode();
    if (!node.autoNext) {
      throw new Error(`Node "${node.id}" does not define an autoNext transition.`);
    }

    const targetNodeId = resolveTargetNodeId(
      node.autoNext.targetNodeId,
      node.autoNext.conditionalRoutes,
      this.state.flags,
    );

    if (!this.story.nodes[targetNodeId]) {
      throw new Error(
        `autoNext on node "${node.id}" resolves to unknown target node "${targetNodeId}".`,
      );
    }

    this.enterNode(targetNodeId, Date.now());
    return this.getCurrentNode();
  }

  completeMinigame(outcome: MinigameOutcome): SceneNode {
    const node = this.getCurrentNode();
    const minigame = node.minigame;
    if (!minigame) {
      throw new Error(`Node "${node.id}" does not have an active minigame.`);
    }

    let targetNodeId: string;
    let defaultSummary: string;

    if (minigame.type === 'illusion-quiz') {
      const passed = Boolean(outcome.passed);
      targetNodeId = passed ? minigame.passTargetNodeId : minigame.failTargetNodeId;
      defaultSummary = passed ? 'Illusion Quiz passed' : 'Illusion Quiz failed';
    } else {
      targetNodeId = minigame.nextNodeId;
      defaultSummary =
        minigame.type === 'morse-lock'
          ? `Morse lock solved (${minigame.targetCode})`
          : `CHSH experiment completed (${minigame.mode})`;
    }

    if (!this.story.nodes[targetNodeId]) {
      throw new Error(
        `Minigame "${minigame.type}" on node "${node.id}" targets unknown node "${targetNodeId}".`,
      );
    }

    const now = Date.now();
    if (!this.state.completedMinigameNodeIds.includes(node.id)) {
      this.state.completedMinigameNodeIds.push(node.id);
    }

    this.pushHistory({
      id: this.nextHistoryId(now),
      nodeId: node.id,
      chapter: node.chapter,
      sceneTitle: node.title,
      kind: 'minigame',
      text: outcome.summary ?? defaultSummary,
      timestamp: now,
    });

    this.enterNode(targetNodeId, now);
    return this.getCurrentNode();
  }

  markScienceNoteSeen(noteId: string): void {
    if (!noteId) {
      return;
    }
    if (!this.state.seenScienceNoteIds.includes(noteId)) {
      this.state.seenScienceNoteIds.push(noteId);
      this.state.updatedAt = Date.now();
    }
  }

  getAcquiredItems(): ItemId[] {
    return ITEM_IDS.filter((itemId) => Boolean(this.state.flags[itemId]));
  }

  restart(): void {
    const preservedEndings = [...this.state.unlockedEndings];
    const now = Date.now();
    this.historySeq = 0;
    this.state = {
      storyId: this.story.id,
      storyVersion: this.story.version,
      currentNodeId: this.story.startNodeId,
      currentBlockIndex: 0,
      flags: cloneFlags(this.story.initialFlags),
      visitedNodeIds: [],
      unlockedEndings: preservedEndings,
      history: [],
      completedMinigameNodeIds: [],
      seenScienceNoteIds: [],
      startedAt: now,
      updatedAt: now,
    };
    this.enterNode(this.story.startNodeId, now);
  }

  createSnapshot(): SaveSnapshot {
    return {
      schemaVersion: SAVE_SCHEMA_VERSION,
      savedAt: Date.now(),
      state: this.getState(),
    };
  }

  restoreSnapshot(snapshot: SaveSnapshot): void {
    assertValidSaveSnapshot(snapshot);
    this.validateStateAgainstStory(snapshot.state, 'Incompatible save snapshot');

    // Only commit after full validation succeeds so live state is never mutated on error.
    this.state = cloneGameState(snapshot.state);
    this.historySeq = this.state.history.length;
  }

  private evaluateSingleChoice(choice: Choice): EvaluatedChoice {
    const available = evaluateConditions(choice.conditions, this.state.flags);
    const unavailableMode = choice.unavailable ?? 'hide';
    const visible = available || unavailableMode === 'disable';
    return {
      choice,
      available,
      visible,
      ...(available || choice.lockedReason === undefined
        ? {}
        : { lockedReason: choice.lockedReason }),
    };
  }

  private enterNode(nodeId: string, timestamp: number): void {
    const node = this.story.nodes[nodeId];
    if (!node) {
      throw new Error(`Cannot enter unknown node "${nodeId}".`);
    }

    this.state.currentNodeId = nodeId;
    this.state.currentBlockIndex = 0;

    if (!this.state.visitedNodeIds.includes(nodeId)) {
      this.state.visitedNodeIds.push(nodeId);
    }

    if (node.onEnterEffects && node.onEnterEffects.length > 0) {
      this.state.flags = applyEffects(this.state.flags, node.onEnterEffects);
    }

    if (node.type === 'ending' && node.endingId) {
      this.unlockEnding(node.endingId);
    }

    const firstBlock = node.blocks[0];
    if (firstBlock) {
      this.recordBlockHistory(node, firstBlock, timestamp);
    }

    this.state.updatedAt = timestamp;
  }

  private unlockEnding(endingId: EndingId): void {
    if (!this.state.unlockedEndings.includes(endingId)) {
      this.state.unlockedEndings.push(endingId);
    }
  }

  private recordBlockHistory(
    node: SceneNode,
    block: StoryBlock,
    timestamp: number,
  ): void {
    this.pushHistory({
      id: this.nextHistoryId(timestamp),
      nodeId: node.id,
      chapter: node.chapter,
      sceneTitle: node.title,
      kind: 'block',
      blockType: block.type,
      ...(block.type === 'dialogue'
        ? {
            speaker: block.speaker,
            ...(block.speakerName !== undefined ? { speakerName: block.speakerName } : {}),
          }
        : {}),
      text: block.text,
      timestamp,
    });
  }

  private pushHistory(entry: HistoryEntry): void {
    this.state.history.push(entry);
  }

  private nextHistoryId(timestamp: number): string {
    this.historySeq += 1;
    return `hist-${this.historySeq}-${timestamp}`;
  }

  private validateStateAgainstStory(state: GameState, contextLabel: string): void {
    if (!isPlainObject(state)) {
      throw new Error(`${contextLabel}: state must be an object.`);
    }
    if (state.storyId !== this.story.id) {
      throw new Error(
        `${contextLabel}: storyId mismatch (expected "${this.story.id}", got "${String(state.storyId)}").`,
      );
    }
    if (state.storyVersion !== this.story.version) {
      throw new Error(
        `${contextLabel}: storyVersion mismatch (expected "${this.story.version}", got "${String(state.storyVersion)}").`,
      );
    }

    const targetNode = this.story.nodes[state.currentNodeId];
    if (!targetNode) {
      throw new Error(
        `${contextLabel}: currentNodeId "${String(state.currentNodeId)}" does not exist in story.`,
      );
    }

    const maxBlockIndex = Math.max(0, targetNode.blocks.length - 1);
    if (
      typeof state.currentBlockIndex !== 'number' ||
      !Number.isInteger(state.currentBlockIndex) ||
      state.currentBlockIndex < 0 ||
      state.currentBlockIndex > maxBlockIndex
    ) {
      throw new Error(
        `${contextLabel}: currentBlockIndex ${String(state.currentBlockIndex)} is out of bounds [0, ${maxBlockIndex}] for node "${targetNode.id}".`,
      );
    }

    assertValidFlagsObject(state.flags, contextLabel);
  }
}
