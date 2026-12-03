import type { ItemId, ItemMetadata } from '@/types/story';

export const ITEMS: Record<ItemId, ItemMetadata> = {
  LAB_INFO: {
    id: 'LAB_INFO',
    name: 'DEUS Calculation Ledger',
    shortLabel: 'Lab Notes',
    description:
      'A ledger memorized in Einstein’s midnight storeroom. Every page ends with "DEUS" underlined twice, beside a margin note: "Core stabilizer requires full calibration before ignition."',
    chapterFound: 'Prologue',
    effectSummary:
      'Reduces the required correct answers in the Final Chapter Illusion Challenge by 1.',
  },
  BOX_EVIDENCE: {
    id: 'BOX_EVIDENCE',
    name: 'Magic Box Trial Record',
    shortLabel: 'Box Evidence',
    description:
      'Experimental record of the Magic Shake test: rotated superposition boxes collapsed deterministically to 0 every time, whereas classical coin-toss boxes remained an unpredictable 50/50 mix.',
    chapterFound: 'Chapter 1',
    effectSummary:
      'Proves quantum superposition is not classical ignorance. Required alongside Bell Evidence to persuade Einstein in the Final Chapter.',
  },
  ALICE_SUPPORT: {
    id: 'ALICE_SUPPORT',
    name: "Alice's Cooperation",
    shortLabel: 'Alice Ally',
    description:
      'Secured by decoding Alice’s Morse message (0314) tapped along the cast-iron heating pipes and freeing her from her basement cell before DEUS finished charging.',
    chapterFound: 'Chapter 2',
    effectSummary:
      'Alice joins you in the Central Lab and reduces the required correct answers in the Final Chapter Illusion Challenge by 1.',
  },
  BELL_EVIDENCE: {
    id: 'BELL_EVIDENCE',
    name: 'CHSH Quantum Violation Log',
    shortLabel: 'Bell Evidence',
    description:
      'Trial log from the entangled CHSH game reaching an ~85% win rate—decisively breaking the 75% classical local-realism ceiling and violating Bell’s inequality.',
    chapterFound: 'Chapter 3',
    effectSummary:
      'Proves no local realistic theory can reproduce quantum correlations. Required alongside Box Evidence to persuade Einstein in the Final Chapter.',
  },
};
