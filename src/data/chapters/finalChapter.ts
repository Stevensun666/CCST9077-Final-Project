import type { SceneNode } from '@/types/story';

export const FINAL_CHAPTER_NODES: Record<string, SceneNode> = {
  'ch-final-genesis': {
    id: 'ch-final-genesis',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'Genesis',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'chapter-curtain',
    transitionSubtitle: 'Final Chapter — Genesis',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'manic' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'The real world has already started to fall apart. Across the bank of surveillance monitors lining the laboratory walls, you watch civilization collapse in real time. London’s Tower Bridge shears apart and plunges into the Thames. Off the coast of Japan, a wall of water rises dozens of meters into the sky. Spiderweb fractures race across the Statue of Liberty before she shatters like a dropped porcelain vase, while unprecedented earthquakes tear through the plains of China.',
        stage: { shake: true },
      },
      {
        type: 'narration',
        text: 'You stand before DEUS and look at Albert Einstein. A manic light burns in his eyes.',
      },
      {
        type: 'dialogue',
        speaker: 'you',
        expression: 'determined',
        text: 'Is this your ideal world?',
        stage: {
          left: { character: 'you', expression: 'determined' },
          activeSpeaker: 'left',
        },
      },
      {
        type: 'narration',
        text: 'Einstein seems to dismiss your rage, gesturing toward the primary display of DEUS. Inside the screen spins a mini but fully deterministic simulation of the universe.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'Before you create new things, the old must be swept away. Look closely. In my world, from the first instant of the Big Bang, every outcome has been fixed. From the quantum leap of a single electron to the decrees of world leaders, nothing can deviate from its certain fortune trajectory. This—a universe governed by absolute order—is what reality was always meant to be.',
      },
      {
        type: 'narration',
        text: 'You turn your gaze to DEUS as its core hums louder, steadily compiling the new reality. You know it’s time to make your final choice.',
        stage: { activeSpeaker: 'none' },
      },
    ],
    choices: [
      {
        id: 'choice-7a',
        text: 'Try to reason with Einstein.',
        subtitle: 'Present your experimental proof of quantum randomness',
        targetNodeId: 'ch-final-reason-fail',
        conditionalRoutes: [
          {
            conditions: [
              { flag: 'BOX_EVIDENCE', equals: true },
              { flag: 'BELL_EVIDENCE', equals: true },
            ],
            targetNodeId: 'ch-final-reason-success',
          },
        ],
      },
      {
        id: 'choice-7b',
        text: 'Confront Einstein directly.',
        subtitle: 'Rush the console and challenge his quantum illusion',
        targetNodeId: 'ch-final-confront',
      },
      {
        id: 'choice-7c',
        text: 'Side with Einstein.',
        subtitle: 'Join him in building a deterministic universe',
        targetNodeId: 'ch-final-side',
      },
      {
        id: 'choice-7d',
        text: 'Sabotage the machine.',
        subtitle: 'Smash directly into DEUS’s primary control shell',
        targetNodeId: 'ch-final-sabotage',
      },
    ],
  },

  'ch-final-reason-success': {
    id: 'ch-final-reason-success',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'The Weight of Proof',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'manic' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Standing before one of the greatest scientists in human history, you hesitate for a second before deciding to reach him through reason.',
      },
      {
        type: 'narration',
        text: 'You step forward and present the scientific evidence of quantum randomness you gathered earlier.',
      },
      {
        type: 'system',
        text: 'Evidence presented: [Magic Box Trial Record] (BOX_EVIDENCE) + [CHSH Quantum Violation Log] (BELL_EVIDENCE).',
        tone: 'item',
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'end-1-reality',
      label: 'Deliver your final plea',
    },
  },

  'ch-final-reason-fail': {
    id: 'ch-final-reason-fail',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'Words Without Proof',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'worried' },
      right: { character: 'einstein', expression: 'manic' },
      activeSpeaker: 'left',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Standing before one of the greatest scientists in human history, you make every effort to search for scientific evidence that can present quantum randomness in your mind. But you fail completely. You realize you have no concrete proof to back your claims—nothing to demonstrate that quantum randomness actually exists.',
      },
      {
        type: 'narration',
        text: 'Einstein looks at you with cold disdain.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'manic',
        text: 'You claim to come from the future, yet you offer nothing about the advanced theory from the future. It’s impossible to convince me to stop all this by only talking about empty discourse. Do you truly believe you can overturn the foundations of physics—and stop me—with mere words?',
      },
      {
        type: 'thought',
        text: 'The realization hits you immediately: he is beyond persuasion. If you are going to stop him, you will have to do it by force.',
        stage: {
          left: { character: 'you', expression: 'determined' },
          activeSpeaker: 'left',
        },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'ch-final-confront',
      label: 'Rush the console',
    },
  },

  'ch-final-confront': {
    id: 'ch-final-confront',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'The Quantum Illusion',
    type: 'scene',
    backdrop: 'illusion',
    transition: 'dimension-warp',
    transitionSubtitle: 'Entering the Quantum Illusion',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'manic' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Violence is the only option left. You rush toward Einstein to reach the console, but with a sharp sweep of his hand, the laboratory warps and dissolves around you.',
        stage: { shake: true },
      },
      {
        type: 'narration',
        text: 'You find yourself stranded in an unfamiliar dimension, surrounded by floating geometric constructs and encoded riddles. To break free and return to the lab, you must solve your way out.',
        stage: { right: null, activeSpeaker: 'left' },
      },
      {
        type: 'system',
        text: 'Illusion Challenge: Solve Einstein’s quantum riddles to break out (base requirement: 5/5; LAB_INFO and ALICE_SUPPORT each reduce the required score by 1).',
        tone: 'info',
      },
    ],
    minigame: {
      type: 'illusion-quiz',
      baseRequired: 5,
      reductionFlags: ['LAB_INFO', 'ALICE_SUPPORT'],
      passTargetNodeId: 'end-2-genius',
      failTargetNodeId: 'end-3-perfect',
    },
    choices: [],
  },

  'ch-final-side': {
    id: 'ch-final-side',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'The Hand Extended',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'crossfade',
    initialStage: {
      left: { character: 'you', expression: 'calm' },
      right: { character: 'einstein', expression: 'calm' },
      activeSpeaker: 'right',
    },
    blocks: [
      {
        type: 'narration',
        text: 'You fall silent, staring into the perfection spinning inside DEUS. You suddenly realize that the world Einstein is building is not inherently evil—it is simply free of chaos, uncertainty, and regret.',
        stage: { activeSpeaker: 'none' },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'calm',
        text: 'Help me build this new world, my child. I need a mind from the future.',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'thought',
        text: 'Your resolve wavers. Standing beside one of the greatest physicists in history to architect a brand-new universe sounds infinitely more compelling than returning to an ordinary life as an undergraduate physics student.',
        stage: { activeSpeaker: 'left' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'end-3-perfect',
      label: 'Accept his offer',
    },
  },

  'ch-final-sabotage': {
    id: 'ch-final-sabotage',
    chapter: 'Final Chapter',
    chapterTitle: 'Genesis',
    title: 'Core Overload',
    type: 'scene',
    backdrop: 'central-deus',
    transition: 'whiteout',
    transitionSubtitle: 'CRITICAL CONTAINMENT FAILURE',
    initialStage: {
      left: { character: 'you', expression: 'determined' },
      right: { character: 'einstein', expression: 'worried' },
      activeSpeaker: 'none',
    },
    blocks: [
      {
        type: 'narration',
        text: 'Watching Einstein stepping further into obsession, you realize there is no time left to talk. You rush forward and slam your weight into DEUS, smashing through its primary control shell.',
        stage: { shake: true },
      },
      {
        type: 'narration',
        text: 'Instead of powering down, the machine violently surges. Warning sirens shriek across the lab as the core spins wildly out of control.',
        stage: { shake: true },
      },
      {
        type: 'dialogue',
        speaker: 'einstein',
        expression: 'worried',
        text: 'What have you done?! You destroyed the containment regulators! Without them, the core will overload—everything will be annihilated!',
        stage: { activeSpeaker: 'right' },
      },
      {
        type: 'narration',
        text: 'This manic scientist shows his fear for the first time. Before you can utter a single word, a blinding flash erupts from the console. In the next instant, sound, light, and matter vanish into absolute silence, as if the universe had never existed at all.',
        stage: { left: null, right: null, activeSpeaker: 'none' },
      },
    ],
    choices: [],
    autoNext: {
      targetNodeId: 'end-4-zero',
      label: 'Into absolute silence',
    },
  },
};
