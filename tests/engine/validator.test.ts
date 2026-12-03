import { describe, expect, it } from 'vitest';
import {
  type BackdropId,
  type CharacterId,
  type StoryDefinition,
  type StoryFlags,
  type TransitionType,
} from '../../src/types/story.ts';
import { validateStory } from '../../src/engine/validator.ts';

function createValidStory(): StoryDefinition {
  const initialFlags: StoryFlags = {
    LAB_INFO: false,
    BOX_EVIDENCE: false,
    ALICE_SUPPORT: false,
    BELL_EVIDENCE: false,
    EINSTEIN_TRUST: false,
    ALICE_TRUST: false,
  };

  return {
    id: 'deus-1955-val-test',
    version: '2.0.0',
    title: 'Validation Fixture',
    subtitle: 'Test',
    startNodeId: 'start',
    initialFlags,
    items: {
      LAB_INFO: {
        id: 'LAB_INFO',
        name: 'Lab Info',
        shortLabel: 'Lab',
        description: 'Desc',
        chapterFound: 'Prologue',
        effectSummary: 'Effect',
      },
      BOX_EVIDENCE: {
        id: 'BOX_EVIDENCE',
        name: 'Box',
        shortLabel: 'Box',
        description: 'Desc',
        chapterFound: 'Ch1',
        effectSummary: 'Effect',
      },
      ALICE_SUPPORT: {
        id: 'ALICE_SUPPORT',
        name: 'Alice',
        shortLabel: 'Alice',
        description: 'Desc',
        chapterFound: 'Ch2',
        effectSummary: 'Effect',
      },
      BELL_EVIDENCE: {
        id: 'BELL_EVIDENCE',
        name: 'Bell',
        shortLabel: 'Bell',
        description: 'Desc',
        chapterFound: 'Ch3',
        effectSummary: 'Effect',
      },
    },
    scienceNotes: {
      'note-1': {
        id: 'note-1',
        chapter: 'Ch1',
        title: 'Note',
        summary: 'Summary',
        details: ['D1'],
        takeaway: 'Takeaway',
      },
    },
    quizQuestions: [
      { id: 'q1', topic: 'T1', prompt: 'P1', options: ['A', 'B'], correctIndex: 0, explanation: 'E1' },
      { id: 'q2', topic: 'T2', prompt: 'P2', options: ['A', 'B'], correctIndex: 1, explanation: 'E2' },
      { id: 'q3', topic: 'T3', prompt: 'P3', options: ['A', 'B'], correctIndex: 0, explanation: 'E3' },
      { id: 'q4', topic: 'T4', prompt: 'P4', options: ['A', 'B'], correctIndex: 1, explanation: 'E4' },
      { id: 'q5', topic: 'T5', prompt: 'P5', options: ['A', 'B'], correctIndex: 0, explanation: 'E5' },
    ],
    endingsMeta: {
      'end-1-reality': {
        id: 'end-1-reality',
        number: 1,
        title: 'Reality',
        subtitle: 'S1',
        summary: 'Sum1',
        nodeId: 'end-1-reality',
      },
      'end-2-genius': {
        id: 'end-2-genius',
        number: 2,
        title: 'Genius',
        subtitle: 'S2',
        summary: 'Sum2',
        nodeId: 'end-2-genius',
      },
      'end-3-perfect': {
        id: 'end-3-perfect',
        number: 3,
        title: 'Perfect',
        subtitle: 'S3',
        summary: 'Sum3',
        nodeId: 'end-3-perfect',
      },
      'end-4-zero': {
        id: 'end-4-zero',
        number: 4,
        title: 'Zero',
        subtitle: 'S4',
        summary: 'Sum4',
        nodeId: 'end-4-zero',
      },
    },
    nodes: {
      start: {
        id: 'start',
        chapter: 'Prologue',
        title: 'Start',
        type: 'scene',
        backdrop: 'lecture-hall',
        transition: 'chapter-curtain',
        scienceNoteId: 'note-1',
        blocks: [{ type: 'dialogue', speaker: 'prof-yang', text: 'Welcome.' }],
        choices: [
          {
            id: 'c1',
            text: 'Go to autoNext',
            targetNodeId: 'mid',
            conditionalRoutes: [
              { conditions: [{ flag: 'LAB_INFO', equals: true }], targetNodeId: 'end-1-reality' },
            ],
          },
          { id: 'c2', text: 'Go to quiz', targetNodeId: 'quiz-node' },
          { id: 'c3', text: 'Go to zero', targetNodeId: 'end-4-zero' },
        ],
      },
      mid: {
        id: 'mid',
        chapter: 'Ch1',
        title: 'Mid',
        type: 'scene',
        backdrop: 'lab',
        blocks: [{ type: 'narration', text: 'In the lab.' }],
        autoNext: {
          targetNodeId: 'end-1-reality',
        },
        choices: [],
      },
      'quiz-node': {
        id: 'quiz-node',
        chapter: 'Final',
        title: 'Quiz',
        type: 'scene',
        backdrop: 'illusion',
        blocks: [{ type: 'narration', text: 'Final test.' }],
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
        chapter: 'End 1',
        title: 'Reality',
        type: 'ending',
        endingId: 'end-1-reality',
        backdrop: 'lecture-hall',
        blocks: [{ type: 'narration', text: 'End 1' }],
        choices: [],
      },
      'end-2-genius': {
        id: 'end-2-genius',
        chapter: 'End 2',
        title: 'Genius',
        type: 'ending',
        endingId: 'end-2-genius',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'End 2' }],
        choices: [],
      },
      'end-3-perfect': {
        id: 'end-3-perfect',
        chapter: 'End 3',
        title: 'Perfect',
        type: 'ending',
        endingId: 'end-3-perfect',
        backdrop: 'illusion',
        blocks: [{ type: 'narration', text: 'End 3' }],
        choices: [],
      },
      'end-4-zero': {
        id: 'end-4-zero',
        chapter: 'End 4',
        title: 'Zero',
        type: 'ending',
        endingId: 'end-4-zero',
        backdrop: 'central-deus',
        blocks: [{ type: 'narration', text: 'End 4' }],
        choices: [],
      },
    },
  };
}

describe('validateStory', () => {
  it('validates a well-formed, fully reachable story with zero errors or warnings', () => {
    const report = validateStory(createValidStory());
    expect(report).toEqual({ valid: true, errors: [], warnings: [] });
  });

  it('reports errors for missing startNodeId, missing flags, items, and endingsMeta', () => {
    const story = createValidStory();
    story.startNodeId = 'nonexistent';
    delete (story.initialFlags as Partial<StoryFlags>).BELL_EVIDENCE;
    delete (story.items as Partial<typeof story.items>).ALICE_SUPPORT;
    delete (story.endingsMeta as Partial<typeof story.endingsMeta>)['end-4-zero'];

    const report = validateStory(story);
    expect(report.valid).toBe(false);
    expect(report.errors.some((e) => e.includes('startNodeId'))).toBe(true);
    expect(report.errors.some((e) => e.includes('BELL_EVIDENCE'))).toBe(true);
    expect(report.errors.some((e) => e.includes('ALICE_SUPPORT'))).toBe(true);
    expect(report.errors.some((e) => e.includes('end-4-zero'))).toBe(true);
  });

  it('reports errors for invalid backdrop, transition, empty blocks, bad speaker, and unknown scienceNoteId', () => {
    const story = createValidStory();
    story.nodes.mid = {
      ...story.nodes.mid,
      backdrop: 'outer-space' as BackdropId,
      transition: 'barrel-roll' as TransitionType,
      scienceNoteId: 'missing-note',
      blocks: [],
    };
    story.nodes.start = {
      ...story.nodes.start,
      blocks: [{ type: 'dialogue', speaker: 'newton' as CharacterId, text: 'Hi' }],
    };

    const report = validateStory(story);
    expect(report.valid).toBe(false);
    expect(report.errors.some((e) => e.includes('backdrop'))).toBe(true);
    expect(report.errors.some((e) => e.includes('transition'))).toBe(true);
    expect(report.errors.some((e) => e.includes('scienceNoteId'))).toBe(true);
    expect(report.errors.some((e) => e.includes('at least one block'))).toBe(true);
    expect(report.errors.some((e) => e.includes('invalid speaker'))).toBe(true);
  });

  it('reports errors for broken targets, dead-end scenes, and invalid ending structure', () => {
    const story = createValidStory();
    story.nodes.start.choices[0].targetNodeId = 'broken-choice-target';
    story.nodes.start.choices[0].conditionalRoutes = [
      { conditions: [{ flag: 'LAB_INFO', equals: true }], targetNodeId: 'broken-route-target' },
    ];
    story.nodes.mid.autoNext = undefined; // dead-end scene
    story.nodes['quiz-node'].minigame = {
      type: 'illusion-quiz',
      baseRequired: 5,
      reductionFlags: ['LAB_INFO'],
      passTargetNodeId: 'broken-pass',
      failTargetNodeId: 'broken-fail',
    };
    story.nodes['end-1-reality'].choices = [
      { id: 'bad', text: 'Should not exist', targetNodeId: 'start' },
    ];
    story.endingsMeta['end-2-genius'].nodeId = 'end-3-perfect';

    const report = validateStory(story);
    expect(report.valid).toBe(false);
    expect(report.errors.some((e) => e.includes('broken-choice-target'))).toBe(true);
    expect(report.errors.some((e) => e.includes('broken-route-target'))).toBe(true);
    expect(report.errors.some((e) => e.includes('dead-end'))).toBe(true);
    expect(report.errors.some((e) => e.includes('broken-pass'))).toBe(true);
    expect(report.errors.some((e) => e.includes('broken-fail'))).toBe(true);
    expect(report.errors.some((e) => e.includes('choices.length === 0'))).toBe(true);
    expect(report.errors.some((e) => e.includes('does not match endingsMeta'))).toBe(true);
  });

  it('reports errors when quizQuestions has fewer than 5 questions or invalid correctIndex', () => {
    const story = createValidStory();
    story.quizQuestions = story.quizQuestions.slice(0, 4);
    story.quizQuestions[0].correctIndex = 99;

    const report = validateStory(story);
    expect(report.valid).toBe(false);
    expect(report.errors.some((e) => e.includes('at least 5 questions'))).toBe(true);
    expect(report.errors.some((e) => e.includes('correctIndex'))).toBe(true);
  });

  it('reports unreachable regular nodes as warnings and unreachable endings as errors', () => {
    const story = createValidStory();
    story.nodes['orphan-scene'] = {
      id: 'orphan-scene',
      chapter: 'Extra',
      title: 'Orphan',
      type: 'scene',
      backdrop: 'lab',
      blocks: [{ type: 'narration', text: 'Never reached.' }],
      autoNext: { targetNodeId: 'mid' },
      choices: [],
    };
    // Disconnect end-4-zero
    story.nodes.start.choices = story.nodes.start.choices.filter(
      (c) => c.targetNodeId !== 'end-4-zero',
    );

    const report = validateStory(story);
    expect(report.warnings).toHaveLength(1);
    expect(report.warnings[0]).toContain('orphan-scene');
    expect(report.valid).toBe(false);
    expect(report.errors.some((e) => e.includes('end-4-zero') && e.includes('unreachable'))).toBe(
      true,
    );
  });
});
