import type { EndingId, EndingMetadata, SceneNode } from '@/types/story';

export const ENDINGS_META: Record<EndingId, EndingMetadata> = {
  'end-1-reality': {
    id: 'end-1-reality',
    number: 1,
    title: 'Reality',
    subtitle: 'True Scientific Resolution',
    summary:
      'Armed with both the Magic Box and Bell/CHSH experimental proof, you persuade Einstein to shut down DEUS and return safely to 2026.',
    nodeId: 'end-1-reality',
    isDraftPlaceholder: false,
  },
  'end-2-genius': {
    id: 'end-2-genius',
    number: 2,
    title: 'Death of the Genius',
    subtitle: 'Shattering the Illusion',
    summary:
      'You conquer Einstein’s quantum illusion challenge, breaking his neural link to DEUS at a tragic cost.',
    nodeId: 'end-2-genius',
    isDraftPlaceholder: true,
  },
  'end-3-perfect': {
    id: 'end-3-perfect',
    number: 3,
    title: 'The Perfect Universe',
    subtitle: 'A Deterministic Dawn',
    summary:
      'Whether by joining Einstein or failing to escape his illusion, DEUS completes compilation and overwrites reality with absolute determinism.',
    nodeId: 'end-3-perfect',
    isDraftPlaceholder: true,
  },
  'end-4-zero': {
    id: 'end-4-zero',
    number: 4,
    title: 'Zero',
    subtitle: 'Total Annihilation',
    summary:
      'Smashing the containment regulators triggers an unrecoverable DEUS overload, erasing matter, light, and time alike.',
    nodeId: 'end-4-zero',
    isDraftPlaceholder: true,
  },
};

export const ENDING_NODES: Record<string, SceneNode> = {
  'end-1-reality': {
    id: 'end-1-reality',
    chapter: 'Ending 1',
    chapterTitle: 'Reality',
    title: 'END 1 — Reality',
    type: 'ending',
    endingId: 'end-1-reality',
    endingTitle: 'Reality',
    isDraftPlaceholder: false,
    backdrop: 'central-deus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'weary' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: "Professor Einstein, look at this. In the future, we proved that quantum indeterminacy is a part of nature’s fundamental rules. What you are doing right now isn't the pursuit of truth—it is an escape. After everything you have dedicated your life to, have you forgotten why you turned to science in the first place? Whether the universe is probabilistic or deterministic, human lives will remain nearly the same. All you are doing is forcing your own philosophical conviction onto billions of people. Is that truly the duty of a scientist?",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Einstein falls silent. For a long moment, his eyes remain locked on the simulated world inside DEUS. Finally, just one second before the machine completes its world compilation, he lets out a heavy sigh and pulls the override switch, shutting the system down.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'You are right. The purpose of science is to understand reality as it is, not to rewrite it to suit our prejudices. On this point, you win.',
      },
      {
        type: 'narration',
        text: 'As the fractured world outside begins to mend itself, a sudden but irresistible pull touches your consciousness—the future is calling you back.',
        stage: {
          left: { character: 'you', expression: 'calm' },
          activeSpeaker: 'none',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'It is time to say goodbye, my young friend. I only hope that in your era, they do not remember me as a madman who tried to destroy the world.',
        stage: {
          right: { character: 'einstein', expression: 'calm' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'calm',
        text: "They won't. To us, you are still one of the greatest minds that humanity has ever produced. Goodbye, Professor.",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'A blinding flash swallows the room. When your vision clears, you are sitting back in your 2026 lecture hall, surrounded by the concerned faces of your professor and classmates.',
        stage: {
          backdrop: 'lecture-hall',
          left: { character: 'you', expression: 'default' },
          right: { character: 'classmate', expression: 'worried' },
          activeSpeaker: 'none',
        },
      },
      {
        type: 'dialogue',
        speaker: 'classmate',
        expression: 'worried',
        text: 'Hey, are you alright? You just passed out cold at your desk.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'You blink against the kind-hearted classmate and manage a faint smile.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'calm',
        text: "I'm fine. I think I just had a very vivid dream.",
        stage: { activeSpeaker: 'left' },
      },
    ],
    choices: [],
  },

  'end-2-genius': {
    id: 'end-2-genius',
    chapter: 'Ending 2',
    chapterTitle: 'Death of the Genius',
    title: 'END 2 — Death of the Genius',
    type: 'ending',
    endingId: 'end-2-genius',
    endingTitle: 'Death of the Genius',
    isDraftPlaceholder: true,
    backdrop: 'central-deus',
    transition: 'whiteout',
    transitionSubtitle: 'Illusion Shattered',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'weary' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You finally break the illusion and came out. You find that Einstein is laying on the ground in pain.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'This illusion is connected to my brain, breaking it also means the end of my life.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'Einstein says weakly.',
      },
      {
        type: 'system',
        text: '[DRAFT PLACEHOLDER] Ending 2 epilogue is currently using the team’s draft copy and is awaiting final expanded narrative prose.',
        tone: 'info',
      },
    ],
    choices: [],
  },

  'end-3-perfect': {
    id: 'end-3-perfect',
    chapter: 'Ending 3',
    chapterTitle: 'The Perfect Universe',
    title: 'END 3 — The Perfect Universe',
    type: 'ending',
    endingId: 'end-3-perfect',
    endingTitle: 'The Perfect Universe',
    isDraftPlaceholder: true,
    backdrop: 'illusion',
    transition: 'dimension-warp',
    transitionSubtitle: 'Deterministic World Compiled',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'DEUS finishes compiling the new cosmos. Every probabilistic branch collapses into a single rigid trajectory—an orderly, deterministic universe free of chance, where the world you knew is quietly overwritten.',
      },
      {
        type: 'system',
        text: '[DRAFT PLACEHOLDER] Ending 3 (The Perfect Universe) is reachable and awaiting final team prose in src/data/endings.ts.',
        tone: 'info',
      },
    ],
    choices: [],
  },

  'end-4-zero': {
    id: 'end-4-zero',
    chapter: 'Ending 4',
    chapterTitle: 'Zero',
    title: 'END 4 — Zero',
    type: 'ending',
    endingId: 'end-4-zero',
    endingTitle: 'Zero',
    isDraftPlaceholder: true,
    backdrop: 'illusion',
    transition: 'whiteout',
    transitionSubtitle: 'Zero',
    initialStage: {
      left: null,
      right: null,
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Without its containment regulators, the DEUS core consumes spacetime itself—leaving behind absolute zero: no particles, no observers, no history.',
      },
      {
        type: 'system',
        text: '[DRAFT PLACEHOLDER] Ending 4 (Zero) is reachable and awaiting final team prose in src/data/endings.ts.',
        tone: 'warning',
      },
    ],
    choices: [],
  },
};
