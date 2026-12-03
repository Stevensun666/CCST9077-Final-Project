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
      'You shatter Einstein’s quantum illusion to power down DEUS and save the world, sharing a quiet final farewell before waking back in 2026.',
    nodeId: 'end-2-genius',
    isDraftPlaceholder: false,
  },
  'end-3-perfect': {
    id: 'end-3-perfect',
    number: 3,
    title: 'The Perfect Universe',
    subtitle: 'A Deterministic Dawn',
    summary:
      'DEUS completes its deterministic cosmos. Choosing to stand beside Einstein—or failing to escape his illusion—lets a world of absolute order overwrite reality.',
    nodeId: 'end-3-perfect',
    isDraftPlaceholder: false,
  },
  'end-4-zero': {
    id: 'end-4-zero',
    number: 4,
    title: 'Zero',
    subtitle: 'Total Annihilation',
    summary:
      'Smashing DEUS’s containment regulators triggers an unrecoverable core overload, erasing sound, light, and matter into absolute silence.',
    nodeId: 'end-4-zero',
    isDraftPlaceholder: false,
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
    isDraftPlaceholder: false,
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
        text: 'You finally shatter the illusion and break free. You find Einstein collapsed on the floor, lying in pain.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: 'The illusion is wired directly into my brain. Breaking it... means the end of me.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'You won, though it feels anything but a victory. As DEUS powers down, the light slowly fades from his eyes.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'thought',
        text: 'Standing over one of the greatest minds in human history, the words catch in your throat. A heavy wave of guilt crashes over you, and you force yourself to look away, unable to meet the depth of those dying eyes.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'weary',
        text: "Don't carry this burden, kid. Congratulations... you stopped a madman from destroying the world. You saved everyone.",
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'A faint, wry smile touches his lips.',
        stage: {
          right: { character: 'einstein', expression: 'calm' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'It is time to say goodbye, my young friend. I only hope that in your era, they do not remember me as a madman who tried to destroy the world.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'calm',
        text: "They won't. To us, you are still one of the greatest minds that humanity has ever produced. Goodbye, Professor.",
        stage: {
          left: { character: 'you', expression: 'calm' },
          activeSpeaker: 'left',
        },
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

  'end-3-perfect': {
    id: 'end-3-perfect',
    chapter: 'Ending 3',
    chapterTitle: 'The Perfect Universe',
    title: 'END 3 — The Perfect Universe',
    type: 'ending',
    endingId: 'end-3-perfect',
    endingTitle: 'The Perfect Universe',
    isDraftPlaceholder: false,
    backdrop: 'illusion',
    transition: 'dimension-warp',
    transitionSubtitle: 'Deterministic World Compiled',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Help me build this new world, my child. I need a mind from the future.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'thought',
        text: 'Standing beside one of the greatest physicists in history to architect a brand-new universe sounds infinitely more compelling than returning to an ordinary life as an undergraduate physics student.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: "You make up your final decision—help Einstein build his new world. Honestly, it means the ruin of the old world; however, with a mind as brilliant as Einstein’s, creating a truly perfect world doesn't seem entirely out of reach.",
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'narration',
        text: 'Inside DEUS, every probabilistic branch collapses into a single unbreakable trajectory. The trembling ceases, and a flawless, deterministic universe dawns around you.',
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
    isDraftPlaceholder: false,
    backdrop: 'central-deus',
    transition: 'whiteout',
    transitionSubtitle: 'CRITICAL CONTAINMENT FAILURE',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'worried' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'worried',
        text: 'What have you done?! You destroyed the containment regulators! Without them, the core will overload—everything will be annihilated!',
        stage: { shake: true, activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'This manic scientist shows his fear for the first time.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'Before you can utter a single word, a blinding flash erupts from the console.',
        stage: {
          backdrop: 'illusion',
          shake: true,
          left: null,
          right: null,
          activeSpeaker: 'none',
        },
      },
      {
        type: 'narration',
        text: 'In the next instant, sound, light, and matter vanish into absolute silence, as if the universe had never existed at all.',
        stage: {
          left: null,
          right: null,
          activeSpeaker: 'none',
        },
      },
    ],
    choices: [],
  },
};
