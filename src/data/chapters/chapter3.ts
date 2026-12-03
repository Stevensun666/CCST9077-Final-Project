import type { SceneNode } from '@/types/story';

export const CHAPTER_3_NODES: Record<string, SceneNode> = {
  'ch3-gods-dice': {
    id: 'ch3-gods-dice',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'The CHSH Challenge',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'chapter-curtain',
    transitionSubtitle: "Chapter 3 — God's Dice",
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: "Einstein's question echoes through the laboratory. Behind him, DEUS hums with growing intensity.",
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: "In 1935, you, Podolsky, and Rosen said that quantum mechanics wasn't complete. But in the future, John Bell develops a way to test your belief in local realism.",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Einstein arches an eyebrow.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Then show me what the future knows that I do not.',
      },
      {
        type: 'narration',
        text: 'You propose the CHSH Game: two isolated experimental stations will randomly and independently receive either Question 1 or Question 2; they should return one of two answers without communicating with each other. When both get Question 1, their answers must be different. In every other case, their answers must be the same.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Einstein looks over the game rules, then nods.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: "An interesting game. But surely nothing beyond classical physics is necessary. I am pretty sure you can't beat me.",
      },
    ],
    choices: [
      {
        id: 'choice-6a',
        text: 'Use a classical strategy.',
        subtitle: 'Program both stations to always return identical answers',
        targetNodeId: 'ch3-6a-classical',
      },
      {
        id: 'choice-6b',
        text: 'Use quantum entanglement with suitable settings of measurement.',
        subtitle: 'Share entangled photon pairs with optimal measurement angles',
        targetNodeId: 'ch3-6b-quantum',
        effects: [{ flag: 'BELL_EVIDENCE', value: true }],
      },
      {
        id: 'choice-6c',
        text: 'Reject the challenge and confront Einstein directly.',
        subtitle: 'Refuse the experiment while lives hang in the balance',
        targetNodeId: 'ch3-6c-reject',
      },
    ],
  },

  'ch3-6a-classical': {
    id: 'ch3-6a-classical',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'Classical Limit: 75%',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Both stations are programmed to always answer identically. You initiate the CHSH trial series to measure the overall win rate.',
      },
    ],
    minigame: {
      type: 'chsh-chart',
      mode: 'classical',
      classicalRate: 75,
      quantumRate: 85,
      summary:
        'Classical local realistic strategy capped at ~75%—matching Bell’s theoretical ceiling.',
      nextNodeId: 'ch3-6a-result',
    },
    choices: [],
  },

  'ch3-6a-result': {
    id: 'ch3-6a-result',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'Within Classical Bounds',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'none',
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'It turns out that the percentage of winning after numerous trials stabilizes at about 75%, a number which is the maximum theoretically possible for any local realistic strategy.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'narration',
        text: 'Einstein looks content.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'So this is what you travelled seventy years to teach me?',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'You drop your head. You have gained no evidence against his theory.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'system',
        text: 'No Bell violation demonstrated (BELL_EVIDENCE remains false).',
        tone: 'warning',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch3-deus-ignition',
      label: 'Continue',
    },
  },

  'ch3-6b-quantum': {
    id: 'ch3-6b-quantum',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'Breaking Bell’s Inequality',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Entangled photon pairs are made ready, and the two stations, depending on the nature of their questions, are configured to conduct the appropriate measurements.',
      },
    ],
    minigame: {
      type: 'chsh-chart',
      mode: 'quantum',
      classicalRate: 75,
      quantumRate: 85,
      summary:
        'Quantum entanglement strategy reached ~85% win rate—decisively violating the 75% local realism limit!',
      nextNodeId: 'ch3-6b-result',
    },
    choices: [],
  },

  'ch3-6b-result': {
    id: 'ch3-6b-result',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: '85% — Proof Beyond Local Realism',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'none',
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'weary' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'The outcome: 76%, 81%, 84%... After sufficient controlled trials, the winning rate approaches 85%, a value that is substantially higher than the classical limit of 75%.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'system',
        text: "Acquired [CHSH Quantum Violation Log] (BELL_EVIDENCE). Experimental proof violating Bell's inequality.",
        itemAcquired: 'BELL_EVIDENCE',
        tone: 'item',
      },
      {
        type: 'narration',
        text: 'Einstein is nearly speechless after this display.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'This cannot be.',
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: "That means it violates Bell's inequality. No local realistic theory can reproduce these correlations. Nature's randomness cannot simply be explained away by unknown local properties.",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'For the first time, Einstein appears afraid.',
        stage: {
          right: { character: 'einstein', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch3-deus-ignition',
      label: 'Continue',
    },
  },

  'ch3-6c-reject': {
    id: 'ch3-6c-reject',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'Conviction Without Proof',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    scienceNoteId: 'bell-chsh-inequality',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'There is no time for the game. Thousands of millions of lives are at stake.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Einstein looks away from you.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Then you offer conviction, not evidence.',
      },
      {
        type: 'system',
        text: 'CHSH experiment skipped (BELL_EVIDENCE remains false).',
        tone: 'warning',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch3-deus-ignition',
      label: 'Continue',
    },
  },

  'ch3-deus-ignition': {
    id: 'ch3-deus-ignition',
    chapter: 'Chapter 3',
    chapterTitle: "God's Dice",
    title: 'Ignition',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'shake',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'manic' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Einstein starts to move towards the console.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'If this universe refuses to obey reason, then I shall create one that does.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'He turns on DEUS.',
      },
      {
        type: 'narration',
        text: 'The entire lab is trembling violently. The clock above the doorway stops. Cracks spread across the walls, and memories of your own existence begin to fade. The countdown begins.',
        stage: { shake: true, activeSpeaker: 'none' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch-final-genesis',
      label: 'Continue to Final Chapter',
    },
  },
};
