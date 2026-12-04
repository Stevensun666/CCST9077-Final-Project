import type { SceneNode } from '@/types/story';

export const PROLOGUE_NODES: Record<string, SceneNode> = {
  'prologue-lecture': {
    id: 'prologue-lecture',
    chapter: 'Prologue',
    chapterTitle: 'The Year That Never Was',
    title: '2026 Lecture Hall',
    type: 'scene',
    backdrop: 'lecture-hall',
    transition: 'chapter-curtain',
    transitionSubtitle: 'Prologue — The Year That Never Was',
    initialStage: {
      left: { character: 'you', expression: 'default' },
      right: { character: 'prof-yang', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'It is a Wednesday in 2026, and Professor Yang is explaining why a qubit is not a coin. You are half listening, pen turning between your fingers, when the lecture hall hums.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'Then the floor is gone.',
        stage: {
          shake: true,
          left: { character: 'you', expression: 'worried' },
          right: null,
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'prologue-princeton',
      label: 'Fall through time',
    },
  },

  'prologue-princeton': {
    id: 'prologue-princeton',
    chapter: 'Prologue',
    chapterTitle: 'The Year That Never Was',
    title: 'Princeton, April 1955',
    type: 'scene',
    backdrop: 'princeton-campus',
    transition: 'time-warp',
    transitionSubtitle: 'PRINCETON, N.J. — APRIL 1955',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: null,
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You land on wet grass, gasping. Beyond the trees stand red-brick buildings and a clock tower, and a newspaper tumbles past your feet: PRINCETON, N.J. — APRIL 1955. Albert Einstein is supposed to have died this month. The paper insists he is alive, and that he has not left his laboratory in eleven weeks.',
      },
      {
        type: 'narration',
        text: 'A folded note is wedged in your coat pocket, in handwriting you do not recognize: He has spent thirty years searching for a deterministic universe, and he has not found one. So he has decided to build one. Stop him.',
      },
      {
        type: 'narration',
        text: 'You learn the rest in pieces. The great man cannot accept that nature is random at its core, that a measurement result has no hidden cause behind it, that two distant particles can share a bond no signal explains. Decades of failure have hardened into obsession. If the universe will not obey his theory, then the universe must be changed. He has built a machine called DEUS, designed to rewrite the most basic law of physics and strip every trace of chance from reality.',
      },
      {
        type: 'narration',
        text: 'A perfectly ordered cosmos would rise. Everything that exists now, every person and every star, would be erased to make room for it.',
      },
      {
        type: 'thought',
        text: 'I have, at most, a few days, and a quantum mechanics course behind me.',
        stage: {
          left: { character: 'you', expression: 'determined' },
          activeSpeaker: 'left',
        },
      },
      {
        type: 'narration',
        text: 'A grey stone building stands at the edge of the campus, its basement windows blacked out. You must decide how to approach it.',
        stage: { activeSpeaker: 'none' },
      },
    ],
    choices: [
      {
        id: 'choice-1a',
        text: 'Approach Einstein directly.',
        subtitle: 'Wait outside the side door at dusk',
        targetNodeId: 'prologue-1a-einstein',
        effects: [{ flag: 'EINSTEIN_TRUST', value: true }],
      },
      {
        id: 'choice-1b',
        text: 'Investigate the laboratory in secret.',
        subtitle: 'Slip through the service entrance at midnight',
        targetNodeId: 'prologue-1b-secret',
        effects: [{ flag: 'LAB_INFO', value: true }],
      },
      {
        id: 'choice-1c',
        text: 'Seek help from the laboratory assistant, Alice.',
        subtitle: 'Speak honestly with her near the cafeteria',
        targetNodeId: 'prologue-1c-alice',
        effects: [{ flag: 'ALICE_TRUST', value: true }],
      },
    ],
  },

  'prologue-1a-einstein': {
    id: 'prologue-1a-einstein',
    chapter: 'Prologue',
    chapterTitle: 'The Year That Never Was',
    title: 'An Audience at Dusk',
    type: 'scene',
    backdrop: 'princeton-campus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'weary' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You wait by the side door until a stooped figure appears at dusk.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'Professor Einstein, I need to speak with you about the nature of measurement.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'He studies you for a long moment, and his tired eyes sharpen.',
        stage: {
          right: { character: 'einstein', expression: 'calm' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Measurement.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'He says it almost to himself.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Everyone wants to talk about measurement, and no one wants to talk about what is there before it.',
      },
      {
        type: 'narration',
        text: 'He gestures at the door.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Come. I will show you why you are mistaken.',
      },
      {
        type: 'narration',
        text: 'A young woman with ink-stained fingers, Alice, holds the door and gives you a quick, careful look. She says nothing.',
        stage: {
          right: { character: 'alice', expression: 'neutral' },
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch1-magic-boxes',
      label: 'Continue to Chapter 1',
    },
  },

  'prologue-1b-secret': {
    id: 'prologue-1b-secret',
    chapter: 'Prologue',
    chapterTitle: 'The Year That Never Was',
    title: 'The Midnight Storeroom',
    type: 'scene',
    backdrop: 'lab',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You wait until midnight and slip through a service entrance. In a half-lit storeroom you find a ledger full of calculations. Page after page ends in the same word, underlined twice: DEUS. You memorize what you can: a note in the margin, Core stabilizer requires full calibration before ignition.',
      },
      {
        type: 'system',
        text: 'Acquired [DEUS Calculation Ledger]. Reduces required correct answers in the Final Chapter Illusion Challenge by 1.',
        itemAcquired: 'LAB_INFO',
        tone: 'item',
      },
      {
        type: 'narration',
        text: 'Footsteps. The beam of a lantern finds your face, and it is held by a young woman in a lab coat. Alice stares at you, then at the ledger in your hands, and then, very quietly, she lowers the lantern.',
        stage: {
          left: { character: 'you', expression: 'worried' },
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'worried',
        text: 'Not here. He is awake. He is always awake. Are you here to visit Professor Einstein? I can lead you to his lab.',
        stage: { activeSpeaker: 'right' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch1-magic-boxes',
      label: 'Continue to Chapter 1',
    },
  },

  'prologue-1c-alice': {
    id: 'prologue-1c-alice',
    chapter: 'Prologue',
    chapterTitle: 'The Year That Never Was',
    title: 'A Reluctant Ally',
    type: 'scene',
    backdrop: 'princeton-campus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'alice', expression: 'worried' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You find her near the cafeteria, a lab assistant rumored to have stopped sleeping and stopped smiling, and say the only honest thing you can.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'I think something terrible is being built in that basement, and I think you already suspect it.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Alice goes very still.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'worried',
        text: 'Who sent you?',
      },
      {
        type: 'narration',
        text: 'Then, before you can answer:',
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'determined',
        text: 'No. Do not tell me. Walk with me to see Professor Einstein. I have watched him destroy every notebook he fills. I have wanted to tell someone for months.',
        stage: {
          right: { character: 'alice', expression: 'determined' },
          activeSpeaker: 'right',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch1-magic-boxes',
      label: 'Continue to Chapter 1',
    },
  },
};
