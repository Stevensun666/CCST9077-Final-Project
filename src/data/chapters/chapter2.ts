import type { SceneNode } from '@/types/story';

export const CHAPTER_2_NODES: Record<string, SceneNode> = {
  'ch2-cell-intro': {
    id: 'ch2-cell-intro',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'The Locked Basement Cell',
    type: 'scene',
    backdrop: 'cell',
    transition: 'chapter-curtain',
    transitionSubtitle: 'Chapter 2 — Spooky Action at a Distance',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You are in a locked basement cell with a heavy steel door equipped with a four-digit password lock. Old cast-iron heating pipes run along the far wall.',
      },
      {
        type: 'narration',
        text: "An optical bench generates pairs of entangled photons, sending one photon to the detector in your room and the other to Alice's room.",
      },
      {
        type: 'narration',
        text: 'You find a tag bearing the words "ALICE\'S CELL – 1935" and a handwritten note from Einstein. The note says: Alice\'s door password is on your desk, and yours is on hers. Good luck.',
      },
      {
        type: 'thought',
        text: "I've got her code and she's got mine. If we can exchange them, we can leave the cell. Hold on – we share a stream of entangled photons. I have learned about quantum steering: when Alice measures her photon in the H/V or +/- basis, she instantaneously steers the conditional state of mine into that basis. If she switches bases to encode a message, maybe I can read it on my detector.",
        stage: { activeSpeaker: 'left' },
      },
    ],
    choices: [
      {
        id: 'choice-3',
        text: 'Approach the optical bench and turn on the photon detector.',
        targetNodeId: 'ch2-detector-on',
      },
    ],
  },

  'ch2-detector-on': {
    id: 'ch2-detector-on',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Photon Stream Online',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You power on the detector, and entangled photons start to arrive. There are two measurement settings: H/V and +/-. Then the detector can represent outcomes as 0 or 1 and try to translate them into text.',
      },
    ],
    choices: [
      {
        id: 'choice-4',
        text: 'Choose a measurement basis (H/V or +/-) and run a measurement batch. Then switch to the other basis and measure again.',
        targetNodeId: 'ch2-no-signaling',
      },
    ],
  },

  'ch2-no-signaling': {
    id: 'ch2-no-signaling',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'The No-Signaling Limit',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    scienceNoteId: 'no-signaling-entanglement',
    autoPopupScienceNote: true,
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'The screen flashes two sequences of zeroes and ones: 01101001 00110101... 10011100 10100110...',
      },
      {
        type: 'narration',
        text: "The decoder converts the bits into a string of unreadable characters and random digits—nothing makes sense, only featureless static. Under your feet, the concrete floor begins to vibrate as DEUS's capacitors charge deeper in the building.",
        stage: { shake: true },
      },
      {
        type: 'thought',
        text: "Wait... Something is wrong. When Alice and I measure our photons in the same basis, our results are perfectly correlated, and her choice even steers the conditional state of my photon. But her measurement outcomes are completely random, and so are mine. Without knowing which basis she chose, my local results are always a 50/50 split. That is to say, I can't transmit information using this device!",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'system',
        text: "Quantum entanglement creates remarkable correlations—and quantum steering—but it cannot transmit information. Even quantum mechanics obeys Einstein's limit: no faster-than-light communication.",
        tone: 'info',
      },
      {
        type: 'narration',
        text: 'The vibrations from DEUS grow heavier. The overhead light flickers. Time is running out.',
        stage: { shake: true, activeSpeaker: 'none' },
      },
    ],
    choices: [
      {
        id: 'choice-5a',
        text: 'Keep adjusting the quantum detector—there must be a signal hidden in the noise.',
        targetNodeId: 'ch2-5a-retry-quantum',
      },
      {
        id: 'choice-5b',
        text: 'Abandon the quantum channel and look for another way to contact Alice.',
        subtitle: 'Look for a classical communication channel between the cells',
        targetNodeId: 'ch2-5b-pipe-morse',
      },
      {
        id: 'choice-5c',
        text: 'Leave Alice behind and escape on your own before DEUS finishes charging.',
        targetNodeId: 'ch2-5c-escape-alone',
      },
    ],
  },

  'ch2-5a-retry-quantum': {
    id: 'ch2-5a-retry-quantum',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Static in the Detector',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    scienceNoteId: 'no-signaling-entanglement',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You try different methods again and again, running batch after batch. Hoping to find a pattern, you grab a random four-digit code from the screen and rush to test it on the door lock.',
      },
      {
        type: 'system',
        text: 'A harsh buzzer sounds. The lock flashes red.',
        tone: 'warning',
      },
      {
        type: 'thought',
        text: "That wasn't Alice—it was totally random noise.",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Suddenly, a strong vibration from DEUS shakes the room and breaks the machine in a shower of sparks. The shaking loosens an old metal cover on the wall behind the table. You pull it open and crawl through a narrow air vent into the hallway outside.',
        stage: { shake: true, activeSpeaker: 'none' },
      },
      {
        type: 'system',
        text: "You escaped without Alice. She won't be able to help you later.",
        tone: 'warning',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-central-entry',
      label: 'Head to the Central Laboratory',
    },
  },

  'ch2-5b-pipe-morse': {
    id: 'ch2-5b-pipe-morse',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'The Cast-Iron Heating Pipe',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    scienceNoteId: 'no-signaling-entanglement',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You step away from the quantum machine. If entanglement cannot carry a message, only a normal physical channel will. You look at the old metal heating pipe going straight into the next room.',
      },
      {
        type: 'narration',
        text: "You pick up a metal wrench and hit the pipe twice. For five tense seconds, nothing happens. Then, two knocks echo back through the pipe—it's Alice.",
      },
      {
        type: 'narration',
        text: 'Using short taps for dots and slow scrapes for dashes, you send her password (1935) in Morse code. Moments later, she taps your password back along the pipe: ----- ...-- .---- ....-',
      },
    ],
    minigame: {
      type: 'morse-lock',
      targetCode: '0314',
      morseSequence: '----- ...-- .---- ....-',
      prompt:
        'Open the Morse Code number chart (0–9), decode Alice’s four-digit message, and enter it into the door lock.',
      hint: 'Each group of five symbols maps to a digit: 5 dashes = 0, 3 dots + 2 dashes = 3, 1 dot + 4 dashes = 1, 4 dots + 1 dash = 4.',
      nextNodeId: 'ch2-5b-alice-freed',
    },
    choices: [],
  },

  'ch2-5b-alice-freed': {
    id: 'ch2-5b-alice-freed',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Classical Physics Saves the Day',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    onEnterEffects: [{ flag: 'ALICE_SUPPORT', value: true }],
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'alice', expression: 'determined' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: "0314—March 14th, Einstein's birthday. The heavy lock clicks open. Across the hallway, Alice's door swings wide, and the two of you finally meet outside.",
      },
      {
        type: 'system',
        text: "Acquired [Alice's Cooperation]. Alice joins your side and reduces required answers in the Final Chapter Illusion Challenge by 1.",
        itemAcquired: 'ALICE_SUPPORT',
        tone: 'item',
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'worried',
        text: 'So the photons really are connected across space?',
        stage: {
          right: { character: 'alice', expression: 'worried' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'calm',
        text: "Yes. Perfectly correlated. But a connection isn't the same thing as a message—nothing travels faster than light.",
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'determined',
        text: 'And he left that whole machine running just to watch us waste time...',
        stage: {
          right: { character: 'alice', expression: 'determined' },
          activeSpeaker: 'right',
        },
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'Good thing old heating pipes and classical physics still work.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'A heavy shake knocks dust from the ceiling. DEUS is almost fully charged. You look at Alice and run toward the Central Laboratory.',
        stage: { shake: true, activeSpeaker: 'none' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-central-entry',
      label: 'Run toward the Central Laboratory',
    },
  },

  'ch2-5c-escape-alone': {
    id: 'ch2-5c-escape-alone',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Vent Escape',
    type: 'scene',
    backdrop: 'cell',
    transition: 'crossfade',
    scienceNoteId: 'no-signaling-entanglement',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: null,
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Another heavy shake...',
        stage: { shake: true },
      },
      {
        type: 'thought',
        text: 'There is no time left to find Alice. If DEUS finishes charging, none of us will survive anyway. I have to stop Einstein by myself now.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'Ignoring the quantum machine and the pipes, you search the room and find a loose metal vent cover behind the table. You pull it open with a metal bar, crawl through the narrow air shaft, and drop into the hallway outside alone.',
      },
      {
        type: 'narration',
        text: 'Alice is still trapped behind you.',
      },
      {
        type: 'system',
        text: 'You escaped alone.',
        tone: 'warning',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-central-entry',
      label: 'Head to the Central Laboratory',
    },
  },

  'ch2-central-entry': {
    id: 'ch2-central-entry',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'The Central Laboratory',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'In the middle of the huge room stands DEUS—a massive ring of copper coils and glass chambers glowing with blue sparks as it prepares to fire.',
      },
      {
        type: 'narration',
        text: 'Albert Einstein stands calmly beside the main control desk.',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-central-without-alice',
      conditionalRoutes: [
        {
          conditions: [{ flag: 'ALICE_SUPPORT', equals: true }],
          targetNodeId: 'ch2-central-with-alice',
        },
      ],
      label: 'Step inside',
    },
  },

  'ch2-central-with-alice': {
    id: 'ch2-central-with-alice',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Reaching DEUS Together',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'none',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Alice walks into the room beside you. Einstein looks surprised.',
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Interesting. You did not fall for the illusion of spooky signaling—and you managed to bring Alice with you.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'alice',
        expression: 'determined',
        text: "You didn't expect us to make it this far, huh?",
        stage: {
          right: { character: 'alice', expression: 'determined' },
          activeSpeaker: 'right',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-einstein-challenge',
      label: 'Confront Einstein',
    },
  },

  'ch2-central-without-alice': {
    id: 'ch2-central-without-alice',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'Reaching DEUS Alone',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'none',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You walk into the room alone. Einstein looks past you at the empty doorway.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Where is Alice?',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'You stay silent. There is no time to look back now.',
        stage: { activeSpeaker: 'left' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch2-einstein-challenge',
      label: 'Confront Einstein',
    },
  },

  'ch2-einstein-challenge': {
    id: 'ch2-einstein-challenge',
    chapter: 'Chapter 2',
    chapterTitle: 'Spooky Action at a Distance',
    title: 'The Final Test of Local Realism',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'none',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Einstein turns toward you and steps closer to the main switch.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'You understand the limits of entanglement. No signal travels faster than light—my relativity still holds. But you still believe that nature plays dice.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Now, before I remake this flawed universe, answer me one thing. Can you actually prove that my local realism is wrong?',
      },
      {
        type: 'thought',
        text: 'Local realism. Looks like that is the last challenge.',
        stage: { activeSpeaker: 'left' },
      },
      {
        type: 'narration',
        text: 'You step forward and face Einstein.',
        stage: { activeSpeaker: 'none' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch3-gods-dice',
      label: 'Continue to Chapter 3',
    },
  },
};
