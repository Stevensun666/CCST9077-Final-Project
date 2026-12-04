import type { SceneNode } from '@/types/story';

export const CHAPTER_1_NODES: Record<string, SceneNode> = {
  'ch1-magic-boxes': {
    id: 'ch1-magic-boxes',
    chapter: 'Chapter 1',
    chapterTitle: 'The Box of God',
    title: 'The Magic Boxes',
    type: 'scene',
    backdrop: 'lab',
    transition: 'chapter-curtain',
    transitionSubtitle: 'Chapter 1 — The Box of God',
    scienceNoteId: 'magic-box-superposition',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'The laboratory smells of hot metal and old paper. In the center of the room, under a bare bulb, Einstein stands over a steel table, and on the table sit two sets of small, matte-black boxes. Each has a single brass dial and a faint seam where a lid might open.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Magic Boxes.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'He says it without looking up. He taps the first set.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'These contain particles prepared in a certain state, one that quantum theory calls a superposition, a qubit that is, supposedly, neither zero nor one until you look.',
      },
      {
        type: 'narration',
        text: 'He taps the second set.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'These contain particles that I prepared by a coin toss. Each is either zero or one, with equal probability, and I simply do not know which.',
      },
      {
        type: 'narration',
        text: 'He finally meets your eyes.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: "When you open any box, it gives zero or one at random. Your 'collapse' is merely the moment my ignorance ends. The qubit was never undecided. We were.",
      },
      {
        type: 'narration',
        text: 'Alice stands near the door.',
        stage: {
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
      {
        type: 'thought',
        text: "I remember Professor Yang's voice. A qubit is not a coin that has been tossed and covered; it is something stranger. If I cannot show the difference, Einstein has no reason to doubt that a deterministic universe is within reach.",
        stage: {
          left: { character: 'you', expression: 'determined' },
          right: { character: 'einstein', expression: 'calm' },
          activeSpeaker: 'left',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Prove it. Show me that I am the one who is blind.',
        stage: { activeSpeaker: 'right' },
      },
    ],
    choices: [
      {
        id: 'choice-2a',
        text: 'Open both sets of boxes directly.',
        subtitle: 'Measure immediately without rotating',
        targetNodeId: 'ch1-2a-direct',
      },
      {
        id: 'choice-2b',
        text: 'Perform the specified Magic Shake first, then measure.',
        subtitle: 'Turn the brass dial in a unitary rotation before opening',
        targetNodeId: 'ch1-2b-shake',
        effects: [{ flag: 'BOX_EVIDENCE', value: true }],
      },
      {
        id: 'choice-2c',
        text: 'Pretend to agree with Einstein.',
        subtitle: 'Play along with his hidden-variable explanation',
        targetNodeId: 'ch1-2c-agree',
        effects: [{ flag: 'EINSTEIN_TRUST', value: true }],
      },
    ],
  },

  'ch1-2a-direct': {
    id: 'ch1-2a-direct',
    chapter: 'Chapter 1',
    chapterTitle: 'The Box of God',
    title: 'Indistinguishable Outcomes',
    type: 'scene',
    backdrop: 'lab',
    transition: 'crossfade',
    scienceNoteId: 'magic-box-superposition',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You lift a lid. A zero. You open another box from the same set, a one, then a one, then a zero. You turn to the second set and the pattern is the same: zero, zero, one, zero. Box after box, the two sets look exactly alike.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'thought',
        text: 'I understand too late: the superposition collapses the instant I look, so it tells me no more than the coin toss does.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'There. You see? Chance, and ignorance, and nothing more.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'He scoops the boxes into a drawer.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Your quantum mechanics is a very elegant way of not knowing.',
      },
      {
        type: 'system',
        text: 'No evidence gained. Direct measurement collapsed the superposition.',
        tone: 'warning',
      },
      {
        type: 'narration',
        text: 'But his gaze drifts to the ink on your fingers, then to Alice by the wall.',
        stage: {
          right: { character: 'einstein', expression: 'manic' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Eleven weeks, and no one has asked about my theory. Only about my purpose.',
      },
      {
        type: 'narration',
        text: 'His calm frightens you.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'You came to stop it.',
      },
      {
        type: 'narration',
        text: 'He presses a button. Guards seize you both and drag Alice away. You are locked in a windowless concrete cell, and somewhere above you, DEUS begins to hum.',
        stage: {
          shake: true,
          left: { character: 'you', expression: 'worried' },
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-cell-intro',
      label: 'Continue to Chapter 2',
    },
  },

  'ch1-2b-shake': {
    id: 'ch1-2b-shake',
    chapter: 'Chapter 1',
    chapterTitle: 'The Box of God',
    title: 'The Magic Shake',
    type: 'scene',
    backdrop: 'lab',
    transition: 'crossfade',
    scienceNoteId: 'magic-box-superposition',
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
        text: 'Before I open anything, may I shake the boxes?',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: "Einstein's eyebrow lifts.",
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Shake them? They are boxes.',
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'Not like that. A specific, careful shake.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: "You turn the brass dial through the exact sequence that Prof Yang's lecture taught you, a quiet, deliberate operation that does not look at the qubit but turns it. You perform it on the first set, then the second, and then you open the lids.",
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'narration',
        text: 'The first set answers with perfect discipline: zero, zero, zero, zero, zero. Every box, every time. The second set scatters across zeros and ones as if nothing had happened to it.',
      },
      {
        type: 'thought',
        text: 'A superposition is not a hidden coin, because ignorance cannot be rotated into certainty. Only a state that is genuinely, physically both could be turned so that all its randomness vanishes. The first boxes are not uncertain. They are prepared, in a way no ordinary probability can imitate.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'system',
        text: 'Acquired [Magic Box Trial Record]. Experimental proof separating quantum superposition from classical ignorance.',
        itemAcquired: 'BOX_EVIDENCE',
        tone: 'item',
      },
      {
        type: 'narration',
        text: 'Einstein picks up one of the boxes and turns it over in his hands.',
        stage: {
          right: { character: 'einstein', expression: 'weary' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'Again.',
      },
      {
        type: 'narration',
        text: 'He says it at last, very quietly. You repeat the test, and the same pattern returns.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'Impossible.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'But the word sounds less like denial than like fear. Then he lowers the box, and his eyes move from you to the faint, anxious shape of Alice by the wall.',
        stage: {
          right: { character: 'einstein', expression: 'manic' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Eleven weeks, and today one mysterious visitor asks nothing about my work and everything about its purpose. You did not come to study my theory. You came to stop it.',
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'worried',
        text: 'Professor—',
        stage: {
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Do not. I have been patient with doubt. I will not be patient with interference.',
        stage: {
          right: { character: 'einstein', expression: 'manic' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'narration',
        text: 'He presses a button. Guards seize you both and drag Alice away. You are locked in a windowless concrete cell, and somewhere above you, DEUS begins to hum.',
        stage: {
          shake: true,
          left: { character: 'you', expression: 'worried' },
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-cell-intro',
      label: 'Continue to Chapter 2',
    },
  },

  'ch1-2c-agree': {
    id: 'ch1-2c-agree',
    chapter: 'Chapter 1',
    chapterTitle: 'The Box of God',
    title: 'False Concession',
    type: 'scene',
    backdrop: 'lab',
    transition: 'crossfade',
    scienceNoteId: 'magic-box-superposition',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'calm',
        text: 'Perhaps you are right, Professor. Perhaps the randomness is only ignorance.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'The change in his face is immediate. The tension drains from his shoulders, and he looks, for a moment, like a man who has finally found a listener. He talks about hidden variables and the certainty he has carried for thirty years. You nod and ask questions that please him. He pours you tea.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'system',
        text: "You gained Einstein's brief trust, but left the table with no scientific evidence.",
        tone: 'info',
      },
      {
        type: 'narration',
        text: 'But as you rise to leave, his smile fades.',
        stage: {
          right: { character: 'einstein', expression: 'manic' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Agreement from a student of quantum mechanics is the one thing I could never trust.',
      },
      {
        type: 'narration',
        text: 'He looks at Alice, then back at you.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Eleven weeks, and you ask nothing about my work, only about its purpose. You came to stop it.',
      },
      {
        type: 'narration',
        text: 'He presses a button. Guards seize you both and drag Alice away. You are locked in a windowless concrete cell, and somewhere above you, DEUS begins to hum.',
        stage: {
          shake: true,
          left: { character: 'you', expression: 'worried' },
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-cell-intro',
      label: 'Continue to Chapter 2',
    },
  },
};
