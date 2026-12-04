import { describe, expect, it } from 'vitest';
import { STORY_DATA } from '../../src/data/storyGraph';
import { StoryEngine, computeQuizRequirement } from '../../src/engine/storyEngine';
import { validateStory } from '../../src/engine/validator';

interface RunOptions {
  choice1: 'choice-1a' | 'choice-1b' | 'choice-1c';
  choice2: 'choice-2a' | 'choice-2b' | 'choice-2c';
  choice5: 'choice-5a' | 'choice-5b' | 'choice-5c';
  choice6: 'choice-6a' | 'choice-6b' | 'choice-6c';
}

function playToFinalChapter(options: RunOptions): StoryEngine {
  const engine = new StoryEngine(STORY_DATA);

  // Prologue: lecture -> princeton -> choice 1 -> Chapter 1
  expect(engine.getCurrentNode().id).toBe('prologue-lecture');
  engine.skipToEndOfNode();
  engine.advanceAutoNext();
  expect(engine.getCurrentNode().id).toBe('prologue-princeton');
  engine.skipToEndOfNode();
  engine.choose(options.choice1);
  engine.skipToEndOfNode();
  engine.advanceAutoNext();

  // Chapter 1: Magic Boxes -> choice 2 -> Chapter 2
  expect(engine.getCurrentNode().id).toBe('ch1-magic-boxes');
  engine.skipToEndOfNode();
  engine.choose(options.choice2);
  engine.skipToEndOfNode();
  engine.advanceAutoNext();

  // Chapter 2: Cell -> choice 3 -> choice 4 -> choice 5
  expect(engine.getCurrentNode().id).toBe('ch2-cell-intro');
  engine.skipToEndOfNode();
  engine.choose('choice-3');
  engine.skipToEndOfNode();
  engine.choose('choice-4');
  expect(engine.getCurrentNode().id).toBe('ch2-no-signaling');
  engine.skipToEndOfNode();
  engine.choose(options.choice5);

  if (options.choice5 === 'choice-5b') {
    expect(engine.getCurrentNode().id).toBe('ch2-5b-pipe-morse');
    const morseNode = engine.getCurrentNode();
    expect(morseNode.minigame?.type).toBe('morse-lock');
    if (morseNode.minigame?.type === 'morse-lock') {
      expect(morseNode.minigame.targetCode).toBe('0314');
    }
    engine.skipToEndOfNode();
    engine.completeMinigame({ passed: true, summary: 'Decoded 0314' });
    expect(engine.getCurrentNode().id).toBe('ch2-5b-alice-freed');
    expect(engine.getState().flags.ALICE_SUPPORT).toBe(true);
  }

  engine.skipToEndOfNode();
  engine.advanceAutoNext();
  expect(engine.getCurrentNode().id).toBe('ch2-central-entry');
  engine.skipToEndOfNode();
  engine.advanceAutoNext();

  // Conditional Central Lab entry based on ALICE_SUPPORT
  if (options.choice5 === 'choice-5b') {
    expect(engine.getCurrentNode().id).toBe('ch2-central-with-alice');
  } else {
    expect(engine.getCurrentNode().id).toBe('ch2-central-without-alice');
  }

  engine.skipToEndOfNode();
  engine.advanceAutoNext();
  expect(engine.getCurrentNode().id).toBe('ch2-einstein-challenge');
  engine.skipToEndOfNode();
  engine.advanceAutoNext();

  // Chapter 3: God's Dice -> choice 6
  expect(engine.getCurrentNode().id).toBe('ch3-gods-dice');
  engine.skipToEndOfNode();
  engine.choose(options.choice6);

  if (options.choice6 === 'choice-6a') {
    expect(engine.getCurrentNode().id).toBe('ch3-6a-classical');
    expect(engine.getCurrentNode().minigame?.type).toBe('chsh-chart');
    engine.skipToEndOfNode();
    engine.completeMinigame({ passed: true, summary: 'Classical CHSH 75%' });
    expect(engine.getCurrentNode().id).toBe('ch3-6a-result');
  } else if (options.choice6 === 'choice-6b') {
    expect(engine.getCurrentNode().id).toBe('ch3-6b-quantum');
    expect(engine.getCurrentNode().minigame?.type).toBe('chsh-chart');
    engine.skipToEndOfNode();
    engine.completeMinigame({ passed: true, summary: 'Quantum CHSH 85%' });
    expect(engine.getCurrentNode().id).toBe('ch3-6b-result');
    expect(engine.getState().flags.BELL_EVIDENCE).toBe(true);
  } else {
    expect(engine.getCurrentNode().id).toBe('ch3-6c-reject');
  }

  engine.skipToEndOfNode();
  engine.advanceAutoNext();
  expect(engine.getCurrentNode().id).toBe('ch3-deus-ignition');
  engine.skipToEndOfNode();
  engine.advanceAutoNext();

  expect(engine.getCurrentNode().id).toBe('ch-final-genesis');
  return engine;
}

describe('STORY_DATA graph validation & end-to-end routes', () => {
  it('passes validateStory(STORY_DATA) with 0 errors and 0 warnings', () => {
    const report = validateStory(STORY_DATA);
    expect(report.errors).toEqual([]);
    expect(report.warnings).toEqual([]);
    expect(report.valid).toBe(true);
  });

  it('has complete final narrative copy on all 4 endings with no draft placeholders', () => {
    for (const [endingId, meta] of Object.entries(STORY_DATA.endingsMeta)) {
      expect(meta.isDraftPlaceholder).toBe(false);
      const node = STORY_DATA.nodes[meta.nodeId];
      expect(node).toBeDefined();
      expect(node.endingId).toBe(endingId);
      expect(node.isDraftPlaceholder).toBe(false);
      expect(node.blocks.length).toBeGreaterThanOrEqual(4);
      for (const block of node.blocks) {
        expect(block.text).not.toContain('[DRAFT PLACEHOLDER]');
      }
    }
  });

  it('routes to END 1 (Reality) via Choice 7A when both BOX_EVIDENCE and BELL_EVIDENCE are acquired', () => {
    const engine = playToFinalChapter({
      choice1: 'choice-1a',
      choice2: 'choice-2b', // BOX_EVIDENCE = true
      choice5: 'choice-5b', // ALICE_SUPPORT = true
      choice6: 'choice-6b', // BELL_EVIDENCE = true
    });

    const flags = engine.getState().flags;
    expect(flags.BOX_EVIDENCE).toBe(true);
    expect(flags.BELL_EVIDENCE).toBe(true);
    expect(flags.ALICE_SUPPORT).toBe(true);
    expect(flags.EINSTEIN_TRUST).toBe(true);

    engine.skipToEndOfNode();
    engine.choose('choice-7a');
    expect(engine.getCurrentNode().id).toBe('ch-final-reason-success');

    engine.skipToEndOfNode();
    engine.advanceAutoNext();

    const endNode = engine.getCurrentNode();
    expect(endNode.id).toBe('end-1-reality');
    expect(endNode.type).toBe('ending');
    expect(endNode.endingId).toBe('end-1-reality');
    expect(engine.getState().unlockedEndings).toContain('end-1-reality');
  });

  it('falls through Choice 7A to the Choice 7B illusion confrontation when missing BOX_EVIDENCE or BELL_EVIDENCE', () => {
    // Has BOX_EVIDENCE but lacks BELL_EVIDENCE
    const engineMissingBell = playToFinalChapter({
      choice1: 'choice-1c',
      choice2: 'choice-2b', // BOX_EVIDENCE = true
      choice5: 'choice-5c',
      choice6: 'choice-6a', // BELL_EVIDENCE = false
    });
    engineMissingBell.skipToEndOfNode();
    engineMissingBell.choose('choice-7a');
    expect(engineMissingBell.getCurrentNode().id).toBe('ch-final-reason-fail');
    engineMissingBell.skipToEndOfNode();
    engineMissingBell.advanceAutoNext();
    expect(engineMissingBell.getCurrentNode().id).toBe('ch-final-confront');

    // Has BELL_EVIDENCE but lacks BOX_EVIDENCE
    const engineMissingBox = playToFinalChapter({
      choice1: 'choice-1a',
      choice2: 'choice-2a', // BOX_EVIDENCE = false
      choice5: 'choice-5a',
      choice6: 'choice-6b', // BELL_EVIDENCE = true
    });
    engineMissingBox.skipToEndOfNode();
    engineMissingBox.choose('choice-7a');
    expect(engineMissingBox.getCurrentNode().id).toBe('ch-final-reason-fail');
    engineMissingBox.skipToEndOfNode();
    engineMissingBox.advanceAutoNext();
    expect(engineMissingBox.getCurrentNode().id).toBe('ch-final-confront');
  });

  it('computes Illusion Quiz threshold 5/4/3 for 0/1/2 items and routes pass -> END 2, fail -> END 3', () => {
    // 0 reduction items (neither LAB_INFO nor ALICE_SUPPORT) -> required 5/5
    const engine0 = playToFinalChapter({
      choice1: 'choice-1a',
      choice2: 'choice-2a',
      choice5: 'choice-5a',
      choice6: 'choice-6c',
    });
    engine0.choose('choice-7b');
    const quizNode0 = engine0.getCurrentNode();
    expect(quizNode0.id).toBe('ch-final-confront');
    expect(quizNode0.minigame?.type).toBe('illusion-quiz');
    if (quizNode0.minigame?.type === 'illusion-quiz') {
      const req0 = computeQuizRequirement(quizNode0.minigame, engine0.getState().flags);
      expect(req0.required).toBe(5);
      expect(req0.reductions).toEqual([]);
    }
    engine0.completeMinigame({ passed: false, summary: '4/5 correct (needed 5)' });
    expect(engine0.getCurrentNode().id).toBe('ch-final-quiz-fail');
    engine0.skipToEndOfNode();
    engine0.advanceAutoNext();
    expect(engine0.getCurrentNode().id).toBe('end-3-perfect');
    expect(engine0.getCurrentNode().endingId).toBe('end-3-perfect');
    expect(engine0.getState().unlockedEndings).toContain('end-3-perfect');

    // 1 reduction item (LAB_INFO only) -> required 4/5
    const engine1 = playToFinalChapter({
      choice1: 'choice-1b', // LAB_INFO = true
      choice2: 'choice-2c',
      choice5: 'choice-5c', // ALICE_SUPPORT = false
      choice6: 'choice-6a',
    });
    engine1.choose('choice-7b');
    const quizNode1 = engine1.getCurrentNode();
    if (quizNode1.minigame?.type === 'illusion-quiz') {
      const req1 = computeQuizRequirement(quizNode1.minigame, engine1.getState().flags);
      expect(req1.required).toBe(4);
      expect(req1.reductions).toEqual(['LAB_INFO']);
    }
    engine1.completeMinigame({ passed: true, summary: '4/5 correct (needed 4)' });
    expect(engine1.getCurrentNode().id).toBe('end-2-genius');
    expect(engine1.getState().unlockedEndings).toContain('end-2-genius');

    // 2 reduction items (LAB_INFO + ALICE_SUPPORT) -> required 3/5
    const engine2 = playToFinalChapter({
      choice1: 'choice-1b', // LAB_INFO = true
      choice2: 'choice-2a',
      choice5: 'choice-5b', // ALICE_SUPPORT = true
      choice6: 'choice-6c',
    });
    engine2.choose('choice-7b');
    const quizNode2 = engine2.getCurrentNode();
    if (quizNode2.minigame?.type === 'illusion-quiz') {
      const req2 = computeQuizRequirement(quizNode2.minigame, engine2.getState().flags);
      expect(req2.required).toBe(3);
      expect(req2.reductions).toEqual(['LAB_INFO', 'ALICE_SUPPORT']);
    }
    engine2.completeMinigame({ passed: true, summary: '3/5 correct (needed 3)' });
    expect(engine2.getCurrentNode().id).toBe('end-2-genius');
  });

  it('routes Choice 7C to END 3 (The Perfect Universe)', () => {
    const engine = playToFinalChapter({
      choice1: 'choice-1c',
      choice2: 'choice-2c',
      choice5: 'choice-5a',
      choice6: 'choice-6a',
    });
    engine.skipToEndOfNode();
    engine.choose('choice-7c');
    expect(engine.getCurrentNode().id).toBe('ch-final-side');
    engine.skipToEndOfNode();
    engine.advanceAutoNext();

    expect(engine.getCurrentNode().id).toBe('end-3-perfect');
    expect(engine.getCurrentNode().endingId).toBe('end-3-perfect');
    expect(engine.getState().unlockedEndings).toContain('end-3-perfect');
  });

  it('routes Choice 7D to END 4 (Zero)', () => {
    const engine = playToFinalChapter({
      choice1: 'choice-1a',
      choice2: 'choice-2a',
      choice5: 'choice-5c',
      choice6: 'choice-6c',
    });
    engine.skipToEndOfNode();
    engine.choose('choice-7d');
    expect(engine.getCurrentNode().id).toBe('ch-final-sabotage');
    engine.skipToEndOfNode();
    engine.advanceAutoNext();

    expect(engine.getCurrentNode().id).toBe('end-4-zero');
    expect(engine.getCurrentNode().endingId).toBe('end-4-zero');
    expect(engine.getState().unlockedEndings).toContain('end-4-zero');
  });
});
