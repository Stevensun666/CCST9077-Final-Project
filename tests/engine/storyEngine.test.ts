import { describe, expect, it } from 'vitest';
import {
  SAVE_SCHEMA_VERSION,
  type IllusionQuizMinigameSpec,
  type SaveSnapshot,
  type SceneNode,
  type StoryDefinition,
  type StoryFlags,
} from '../../src/types/story.ts';
import {
  StoryEngine,
  applyEffects,
  computeQuizRequirement,
  evaluateConditions,
  resolveStageForBlock,
  resolveTargetNodeId,
} from '../../src/engine/storyEngine.ts';

function createBaseFlags(overrides: Partial<StoryFlags> = {}): StoryFlags {
  return {
    LAB_INFO: false,
    BOX_EVIDENCE: false,
    ALICE_SUPPORT: false,
    BELL_EVIDENCE: false,
    EINSTEIN_TRUST: false,
    ALICE_TRUST: false,
    ...overrides,
  };
}

function createFixtureStory(): StoryDefinition {
  return {
    id: 'deus-1955-test',
    version: '2.0.0',
    title: 'DEUS // 1955 Test',
    subtitle: 'Fixture Story',
    startNodeId: 'prologue',
    initialFlags: createBaseFlags(),
    items: {
      LAB_INFO: {
        id: 'LAB_INFO',
        name: 'Lab Ledger',
        shortLabel: 'Lab Info',
        description: 'Blueprint notes',
        chapterFound: 'Prologue',
        effectSummary: 'Reduces quiz threshold by 1',
      },
      BOX_EVIDENCE: {
        id: 'BOX_EVIDENCE',
        name: 'Magic Box Evidence',
        shortLabel: 'Box Evidence',
        description: 'Superposition proof',
        chapterFound: 'Chapter 1',
        effectSummary: 'Helps reason with Einstein',
      },
      ALICE_SUPPORT: {
        id: 'ALICE_SUPPORT',
        name: 'Alice Support',
        shortLabel: 'Alice Support',
        description: 'Ally rescued via Morse',
        chapterFound: 'Chapter 2',
        effectSummary: 'Reduces quiz threshold by 1',
      },
      BELL_EVIDENCE: {
        id: 'BELL_EVIDENCE',
        name: 'Bell Evidence',
        shortLabel: 'Bell Evidence',
        description: 'CHSH 85% proof',
        chapterFound: 'Chapter 3',
        effectSummary: 'Helps reason with Einstein',
      },
    },
    scienceNotes: {
      'note-1': {
        id: 'note-1',
        chapter: 'Chapter 1',
        title: 'Superposition',
        summary: 'Summary',
        details: ['Detail 1'],
        takeaway: 'Takeaway',
      },
    },
    quizQuestions: [
      { id: 'q1', topic: 'T1', prompt: 'Q1', options: ['A', 'B'], correctIndex: 0, explanation: 'E1' },
      { id: 'q2', topic: 'T2', prompt: 'Q2', options: ['A', 'B'], correctIndex: 1, explanation: 'E2' },
      { id: 'q3', topic: 'T3', prompt: 'Q3', options: ['A', 'B'], correctIndex: 0, explanation: 'E3' },
      { id: 'q4', topic: 'T4', prompt: 'Q4', options: ['A', 'B'], correctIndex: 1, explanation: 'E4' },
      { id: 'q5', topic: 'T5', prompt: 'Q5', options: ['A', 'B'], correctIndex: 0, explanation: 'E5' },
    ],
    endingsMeta: {
      'end-1-reality': {
        id: 'end-1-reality',
        number: 1,
        title: 'Reality',
        subtitle: 'Back to 2026',
        summary: 'Reasoned with Einstein',
        nodeId: 'end-1-reality',
      },
      'end-2-genius': {
        id: 'end-2-genius',
        number: 2,
        title: 'Death of the Genius',
        subtitle: 'Quiz passed',
        summary: 'Shattered the illusion',
        nodeId: 'end-2-genius',
      },
      'end-3-perfect': {
        id: 'end-3-perfect',
        number: 3,
        title: 'The Perfect Universe',
        subtitle: 'Illusion prevails',
        summary: 'Accepted the world',
        nodeId: 'end-3-perfect',
      },
      'end-4-zero': {
        id: 'end-4-zero',
        number: 4,
        title: 'Zero',
        subtitle: 'Sabotage',
        summary: 'Destroyed DEUS',
        nodeId: 'end-4-zero',
      },
    },
    nodes: {
      prologue: {
        id: 'prologue',
        chapter: 'Prologue',
        title: 'Lecture Hall',
        type: 'scene',
        backdrop: 'lecture-hall',
        initialStage: {
          left: { character: 'you', expression: 'default' },
          right: { character: 'prof-yang', expression: 'calm' },
          activeSpeaker: 'right',
        },
        blocks: [
          { type: 'narration', text: '2026 lecture hall.' },
          { type: 'dialogue', speaker: 'you', expression: 'worried', text: 'Where am I?' },
          { type: 'thought', text: 'I should check the lab.' },
        ],
        scienceNoteId: 'note-1',
        choices: [
          {
            id: 'c-lab',
            text: 'Investigate lab',
            targetNodeId: 'ch1-lab',
            effects: [{ flag: 'LAB_INFO', value: true }],
          },
          {
            id: 'c-einstein',
            text: 'Approach Einstein',
            targetNodeId: 'ch1-lab',
            effects: [{ flag: 'EINSTEIN_TRUST', value: true }],
          },
          {
            id: 'c-hidden',
            text: 'Secret option',
            targetNodeId: 'ch1-lab',
            conditions: [{ flag: 'ALICE_TRUST', equals: true }],
          },
          {
            id: 'c-disabled',
            text: 'Locked option',
            targetNodeId: 'ch1-lab',
            conditions: [{ flag: 'BOX_EVIDENCE', equals: true }],
            unavailable: 'disable',
            lockedReason: 'Requires Box Evidence',
          },
        ],
      },
      'ch1-lab': {
        id: 'ch1-lab',
        chapter: 'Chapter 1',
        title: 'Magic Box',
        type: 'scene',
        backdrop: 'lab',
        blocks: [{ type: 'system', text: 'Entered lab', tone: 'info' }],
        choices: [
          {
            id: 'c-shake',
            text: 'Magic Shake',
            targetNodeId: 'ch2-cell',
            effects: [{ flag: 'BOX_EVIDENCE', value: true }],
          },
          {
            id: 'c-skip-box',
            text: 'Open directly',
            targetNodeId: 'ch2-cell',
          },
        ],
      },
      'ch2-cell': {
        id: 'ch2-cell',
        chapter: 'Chapter 2',
        title: 'Heating Pipe',
        type: 'scene',
        backdrop: 'cell',
        blocks: [{ type: 'narration', text: 'A locked steel door.' }],
        minigame: {
          type: 'morse-lock',
          targetCode: '0314',
          morseSequence: '----- ...-- .---- ....-',
          prompt: 'Decode Morse',
          hint: '0-3-1-4',
          nextNodeId: 'ch2-rescue',
        },
        choices: [],
      },
      'ch2-rescue': {
        id: 'ch2-rescue',
        chapter: 'Chapter 2',
        title: 'Alice Rescued',
        type: 'scene',
        backdrop: 'cell',
        onEnterEffects: [{ flag: 'ALICE_SUPPORT', value: true }],
        blocks: [{ type: 'dialogue', speaker: 'alice', expression: 'determined', text: 'Let us go!' }],
        autoNext: {
          targetNodeId: 'ch3-no-alice',
          conditionalRoutes: [
            {
              conditions: [{ flag: 'ALICE_SUPPORT', equals: true }],
              targetNodeId: 'ch3-with-alice',
            },
          ],
        },
        choices: [],
      },
      'ch3-with-alice': {
        id: 'ch3-with-alice',
        chapter: 'Chapter 3',
        title: 'CHSH Trial (With Alice)',
        type: 'scene',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'Alice calibrates the photons.' }],
        minigame: {
          type: 'chsh-chart',
          mode: 'quantum',
          classicalRate: 75,
          quantumRate: 85,
          summary: 'Quantum beats 75%',
          nextNodeId: 'ch-final',
        },
        choices: [],
      },
      'ch3-no-alice': {
        id: 'ch3-no-alice',
        chapter: 'Chapter 3',
        title: 'CHSH Trial (Solo)',
        type: 'scene',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'You test alone.' }],
        choices: [
          {
            id: 'c-goto-final',
            text: 'Proceed',
            targetNodeId: 'ch-final',
          },
        ],
      },
      'ch-final': {
        id: 'ch-final',
        chapter: 'Final Chapter',
        title: 'Genesis',
        type: 'scene',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'Final confrontation.' }],
        choices: [
          {
            id: '7A',
            text: 'Reason with Einstein',
            targetNodeId: 'ch-final-confront',
            conditionalRoutes: [
              {
                conditions: [
                  { flag: 'BOX_EVIDENCE', equals: true },
                  { flag: 'BELL_EVIDENCE', equals: true },
                ],
                targetNodeId: 'end-1-reality',
              },
            ],
          },
          {
            id: '7B',
            text: 'Confront Einstein',
            targetNodeId: 'ch-final-confront',
          },
          {
            id: '7C',
            text: 'Side with Einstein',
            targetNodeId: 'end-3-perfect',
          },
          {
            id: '7D',
            text: 'Sabotage DEUS',
            targetNodeId: 'end-4-zero',
          },
        ],
      },
      'ch-final-confront': {
        id: 'ch-final-confront',
        chapter: 'Final Chapter',
        title: 'Illusion Quiz',
        type: 'scene',
        backdrop: 'illusion',
        blocks: [{ type: 'narration', text: 'Answer Einstein.' }],
        minigame: {
          type: 'illusion-quiz',
          baseRequired: 5,
          reductionFlags: ['LAB_INFO', 'ALICE_SUPPORT'],
          passTargetNodeId: 'end-2-genius',
          failTargetNodeId: 'end-3-perfect',
        },
        choices: [],
      },
      'end-1-reality': {
        id: 'end-1-reality',
        chapter: 'Ending 1',
        title: 'Reality',
        type: 'ending',
        endingId: 'end-1-reality',
        backdrop: 'lecture-hall',
        blocks: [{ type: 'narration', text: 'Back in 2026.' }],
        choices: [],
      },
      'end-2-genius': {
        id: 'end-2-genius',
        chapter: 'Ending 2',
        title: 'Death of the Genius',
        type: 'ending',
        endingId: 'end-2-genius',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'Illusion shattered.' }],
        choices: [],
      },
      'end-3-perfect': {
        id: 'end-3-perfect',
        chapter: 'Ending 3',
        title: 'The Perfect Universe',
        type: 'ending',
        endingId: 'end-3-perfect',
        backdrop: 'illusion',
        blocks: [{ type: 'narration', text: 'Lost in the simulation.' }],
        choices: [],
      },
      'end-4-zero': {
        id: 'end-4-zero',
        chapter: 'Ending 4',
        title: 'Zero',
        type: 'ending',
        endingId: 'end-4-zero',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'Everything goes white.' }],
        choices: [],
      },
    },
  };
}

describe('storyEngine pure helpers', () => {
  it('evaluateConditions checks undefined, empty, and compound flag conditions', () => {
    const flags = createBaseFlags({ LAB_INFO: true, BOX_EVIDENCE: false });
    expect(evaluateConditions(undefined, flags)).toBe(true);
    expect(evaluateConditions([], flags)).toBe(true);
    expect(evaluateConditions([{ flag: 'LAB_INFO', equals: true }], flags)).toBe(true);
    expect(
      evaluateConditions(
        [
          { flag: 'LAB_INFO', equals: true },
          { flag: 'BOX_EVIDENCE', equals: false },
        ],
        flags,
      ),
    ).toBe(true);
    expect(
      evaluateConditions(
        [
          { flag: 'LAB_INFO', equals: true },
          { flag: 'BOX_EVIDENCE', equals: true },
        ],
        flags,
      ),
    ).toBe(false);
  });

  it('applyEffects returns a new flags object without mutating input', () => {
    const initial = createBaseFlags();
    const updated = applyEffects(initial, [
      { flag: 'LAB_INFO', value: true },
      { flag: 'EINSTEIN_TRUST', value: true },
    ]);

    expect(initial.LAB_INFO).toBe(false);
    expect(updated.LAB_INFO).toBe(true);
    expect(updated.EINSTEIN_TRUST).toBe(true);
    expect(updated).not.toBe(initial);
  });

  it('resolveTargetNodeId picks the first matching conditional route or falls back', () => {
    const routes = [
      {
        conditions: [
          { flag: 'BOX_EVIDENCE' as const, equals: true },
          { flag: 'BELL_EVIDENCE' as const, equals: true },
        ],
        targetNodeId: 'end-1-reality',
      },
      {
        conditions: [{ flag: 'LAB_INFO' as const, equals: true }],
        targetNodeId: 'hint-route',
      },
    ];

    expect(resolveTargetNodeId('fallback', routes, createBaseFlags())).toBe('fallback');
    expect(
      resolveTargetNodeId('fallback', routes, createBaseFlags({ LAB_INFO: true })),
    ).toBe('hint-route');
    expect(
      resolveTargetNodeId(
        'fallback',
        routes,
        createBaseFlags({ BOX_EVIDENCE: true, BELL_EVIDENCE: true, LAB_INFO: true }),
      ),
    ).toBe('end-1-reality');
  });

  it('resolveStageForBlock accumulates slots, updates expressions, and treats shake as one-shot', () => {
    const node: SceneNode = {
      id: 'stage-test',
      chapter: 'Ch1',
      title: 'Stage Test',
      type: 'scene',
      backdrop: 'lab',
      initialStage: {
        left: { character: 'you', expression: 'default' },
        right: { character: 'einstein', expression: 'calm' },
        activeSpeaker: 'none',
        shake: true,
      },
      blocks: [
        { type: 'narration', text: 'Intro' },
        { type: 'dialogue', speaker: 'einstein', expression: 'manic', text: 'Look!' },
        {
          type: 'dialogue',
          speaker: 'you',
          expression: 'worried',
          text: 'Whoa!',
          stage: { backdrop: 'central-deus', shake: true, right: null },
        },
        { type: 'narration', text: 'Aftermath' },
      ],
      choices: [],
    };

    const s0 = resolveStageForBlock(node, 0);
    expect(s0).toEqual({
      left: { character: 'you', expression: 'default' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
      backdrop: 'lab',
      shake: true,
    });

    const s1 = resolveStageForBlock(node, 1);
    expect(s1.right).toEqual({ character: 'einstein', expression: 'manic' });
    expect(s1.activeSpeaker).toBe('right');
    expect(s1.shake).toBe(false);

    const s2 = resolveStageForBlock(node, 2);
    expect(s2.left).toEqual({ character: 'you', expression: 'worried' });
    expect(s2.right).toBeNull();
    expect(s2.activeSpeaker).toBe('left');
    expect(s2.backdrop).toBe('central-deus');
    expect(s2.shake).toBe(true);

    const s3 = resolveStageForBlock(node, 3);
    expect(s3.shake).toBe(false);
    expect(s3.right).toBeNull();
    expect(s3.backdrop).toBe('central-deus');
  });

  it('computeQuizRequirement computes 5/5, 4/5, 3/5 and clamps required >= 1', () => {
    const spec: IllusionQuizMinigameSpec = {
      type: 'illusion-quiz',
      baseRequired: 5,
      reductionFlags: ['LAB_INFO', 'ALICE_SUPPORT'],
      passTargetNodeId: 'end-2-genius',
      failTargetNodeId: 'end-3-perfect',
    };

    expect(computeQuizRequirement(spec, createBaseFlags())).toEqual({
      required: 5,
      total: 5,
      reductions: [],
    });

    expect(
      computeQuizRequirement(spec, createBaseFlags({ LAB_INFO: true })),
    ).toEqual({
      required: 4,
      total: 5,
      reductions: ['LAB_INFO'],
    });

    expect(
      computeQuizRequirement(
        spec,
        createBaseFlags({ LAB_INFO: true, ALICE_SUPPORT: true }),
      ),
    ).toEqual({
      required: 3,
      total: 5,
      reductions: ['LAB_INFO', 'ALICE_SUPPORT'],
    });

    const lowSpec: IllusionQuizMinigameSpec = { ...spec, baseRequired: 1 };
    expect(
      computeQuizRequirement(
        lowSpec,
        createBaseFlags({ LAB_INFO: true, ALICE_SUPPORT: true }),
      ).required,
    ).toBe(1);
  });
});

describe('StoryEngine class', () => {
  it('advances blocks, records history, and skips remaining unread blocks cleanly', () => {
    const engine = new StoryEngine(createFixtureStory());
    expect(engine.getCurrentNode().id).toBe('prologue');
    expect(engine.getCurrentBlock()?.text).toBe('2026 lecture hall.');
    expect(engine.isAtLastBlock()).toBe(false);

    expect(engine.advanceBlock()).toBe(true);
    expect(engine.getCurrentBlock()?.text).toBe('Where am I?');
    expect(engine.getResolvedStage().activeSpeaker).toBe('left');

    // Skip remaining unread block (index 2)
    engine.skipToEndOfNode();
    expect(engine.isAtLastBlock()).toBe(true);
    expect(engine.getCurrentBlock()?.text).toBe('I should check the lab.');
    expect(engine.advanceBlock()).toBe(false);

    const historyTexts = engine.getState().history.map((h) => h.text);
    expect(historyTexts).toEqual([
      '2026 lecture hall.',
      'Where am I?',
      'I should check the lab.',
    ]);
  });

  it('evaluates choice visibility/availability and prevents choosing unavailable options', () => {
    const engine = new StoryEngine(createFixtureStory());
    const evaluated = engine.getEvaluatedChoices();

    expect(evaluated.find((e) => e.choice.id === 'c-hidden')?.visible).toBe(false);
    const disabled = evaluated.find((e) => e.choice.id === 'c-disabled');
    expect(disabled?.visible).toBe(true);
    expect(disabled?.available).toBe(false);
    expect(disabled?.lockedReason).toBe('Requires Box Evidence');

    expect(() => engine.choose('c-disabled')).toThrow(/not available/i);
    expect(() => engine.choose('non-existent')).toThrow(/does not exist/i);
  });

  it('handles item acquisition, minigames, autoNext conditional routes, and ending unlocks', () => {
    const engine = new StoryEngine(createFixtureStory());

    engine.markScienceNoteSeen('note-1');
    engine.markScienceNoteSeen('note-1');
    expect(engine.getState().seenScienceNoteIds).toEqual(['note-1']);

    // Choice sets LAB_INFO
    engine.choose('c-lab');
    expect(engine.getAcquiredItems()).toEqual(['LAB_INFO']);
    expect(engine.getCurrentNode().id).toBe('ch1-lab');

    // Choice sets BOX_EVIDENCE
    engine.choose('c-shake');
    expect(engine.getAcquiredItems()).toEqual(['LAB_INFO', 'BOX_EVIDENCE']);
    expect(engine.getCurrentNode().id).toBe('ch2-cell');

    // Complete Morse lock -> enters ch2-rescue (onEnterEffects sets ALICE_SUPPORT)
    engine.completeMinigame({ summary: 'Unlocked 0314' });
    expect(engine.getCurrentNode().id).toBe('ch2-rescue');
    expect(engine.getAcquiredItems()).toEqual([
      'LAB_INFO',
      'BOX_EVIDENCE',
      'ALICE_SUPPORT',
    ]);
    expect(engine.getState().completedMinigameNodeIds).toEqual(['ch2-cell']);

    // autoNext conditionalRoutes routes via ALICE_SUPPORT === true -> ch3-with-alice
    engine.advanceAutoNext();
    expect(engine.getCurrentNode().id).toBe('ch3-with-alice');

    // Complete CHSH chart -> ch-final
    engine.completeMinigame({ summary: '85% quantum correlation' });
    expect(engine.getCurrentNode().id).toBe('ch-final');

    // Without BELL_EVIDENCE, Choice 7A falls through to ch-final-confront
    engine.choose('7A');
    expect(engine.getCurrentNode().id).toBe('ch-final-confront');

    // Pass illusion quiz -> end-2-genius
    engine.completeMinigame({ passed: true, summary: '3/5 passed' });
    expect(engine.getCurrentNode().id).toBe('end-2-genius');
    expect(engine.getState().unlockedEndings).toEqual(['end-2-genius']);
  });

  it('routes Choice 7A to END 1 when both BOX_EVIDENCE and BELL_EVIDENCE are true', () => {
    const story = createFixtureStory();
    const state = {
      storyId: story.id,
      storyVersion: story.version,
      currentNodeId: 'ch-final',
      currentBlockIndex: 0,
      flags: createBaseFlags({ BOX_EVIDENCE: true, BELL_EVIDENCE: true }),
      visitedNodeIds: ['ch-final'],
      unlockedEndings: [],
      history: [],
      completedMinigameNodeIds: [],
      seenScienceNoteIds: [],
      startedAt: 1000,
      updatedAt: 1000,
    };

    const engine = new StoryEngine(story, state);
    engine.choose('7A');
    expect(engine.getCurrentNode().id).toBe('end-1-reality');
    expect(engine.getState().unlockedEndings).toEqual(['end-1-reality']);
  });

  it('restarts game state while preserving unlockedEndings and returns immutable snapshots', () => {
    const engine = new StoryEngine(createFixtureStory());
    engine.choose('c-lab');
    engine.choose('c-shake');
    engine.completeMinigame({});
    engine.advanceAutoNext();
    engine.completeMinigame({});
    engine.choose('7D');
    expect(engine.getState().unlockedEndings).toEqual(['end-4-zero']);

    const stateCopy = engine.getState();
    stateCopy.flags.LAB_INFO = false;
    expect(engine.getState().flags.LAB_INFO).toBe(true);

    engine.restart();
    const restarted = engine.getState();
    expect(restarted.currentNodeId).toBe('prologue');
    expect(restarted.currentBlockIndex).toBe(0);
    expect(restarted.flags).toEqual(createBaseFlags());
    expect(restarted.visitedNodeIds).toEqual(['prologue']);
    expect(restarted.completedMinigameNodeIds).toEqual([]);
    expect(restarted.seenScienceNoteIds).toEqual([]);
    expect(restarted.unlockedEndings).toEqual(['end-4-zero']);
  });

  it('creates and restores snapshots, and rejects corrupted snapshots without mutating live state', () => {
    const engine = new StoryEngine(createFixtureStory());
    engine.choose('c-lab');
    const savedSnapshot = engine.createSnapshot();

    engine.choose('c-shake');
    expect(engine.getCurrentNode().id).toBe('ch2-cell');

    // Restore back to ch1-lab
    engine.restoreSnapshot(savedSnapshot);
    expect(engine.getCurrentNode().id).toBe('ch1-lab');
    expect(engine.getState().flags.BOX_EVIDENCE).toBe(false);

    const beforeInvalid = engine.getState();

    const badSchema: SaveSnapshot = {
      ...savedSnapshot,
      schemaVersion: SAVE_SCHEMA_VERSION + 1,
    };
    expect(() => engine.restoreSnapshot(badSchema)).toThrow(/schemaVersion/i);

    const badStory: SaveSnapshot = {
      ...savedSnapshot,
      state: { ...savedSnapshot.state, storyId: 'wrong-story' },
    };
    expect(() => engine.restoreSnapshot(badStory)).toThrow(/storyId/i);

    const badVersion: SaveSnapshot = {
      ...savedSnapshot,
      state: { ...savedSnapshot.state, storyVersion: '9.9.9' },
    };
    expect(() => engine.restoreSnapshot(badVersion)).toThrow(/storyVersion/i);

    const badNode: SaveSnapshot = {
      ...savedSnapshot,
      state: { ...savedSnapshot.state, currentNodeId: 'missing-node' },
    };
    expect(() => engine.restoreSnapshot(badNode)).toThrow(/currentNodeId/i);

    const badBlockIndex: SaveSnapshot = {
      ...savedSnapshot,
      state: { ...savedSnapshot.state, currentBlockIndex: 99 },
    };
    expect(() => engine.restoreSnapshot(badBlockIndex)).toThrow(/currentBlockIndex/i);

    const badFlags: SaveSnapshot = {
      ...savedSnapshot,
      state: {
        ...savedSnapshot.state,
        flags: { ...savedSnapshot.state.flags, LAB_INFO: 'yes' as unknown as boolean },
      },
    };
    expect(() => engine.restoreSnapshot(badFlags)).toThrow(/LAB_INFO/i);

    // Live state must remain completely untouched after every rejected restore
    expect(engine.getState()).toEqual(beforeInvalid);
  });
});
