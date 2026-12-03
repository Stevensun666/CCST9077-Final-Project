import type { QuizQuestion } from '@/types/story';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-q1-superposition',
    topic: 'Superposition vs. Classical Ignorance',
    prompt:
      'In the Magic Box test, why does performing the "Magic Shake" (a unitary rotation) before opening the boxes distinguish a quantum superposition from a classical coin-toss mixture?',
    options: [
      'Shaking physically forces a classical coin to settle onto its heavier face.',
      'A unitary rotation transforms a coherent superposition deterministically into |0⟩, whereas a classical 50/50 mixture remains 50/50 random.',
      'Quantum particles borrow energy from the box lid when shaken, changing 1s into 0s.',
      'Classical boxes lose their hidden state unless they are opened within five seconds.',
    ],
    correctIndex: 1,
    explanation:
      'A qubit in an equal superposition (|+⟩) carries coherent phase between |0⟩ and |1⟩, so a matching unitary gate rotates it back to |0⟩ with 100% certainty. Ignorance over a classical 50/50 coin toss has no phase coherence and stays 50/50 under rotation.',
  },
  {
    id: 'quiz-q2-measurement-collapse',
    topic: 'Measurement Collapse',
    prompt:
      'Why does opening the superposition Magic Boxes directly—without performing the Magic Shake first—fail to prove Einstein wrong?',
    options: [
      'Direct observation triggers wavefunction collapse into 0 or 1 with 50/50 odds, erasing phase information and mimicking a coin toss.',
      'Each box outputs both 0 and 1 at the same time on the detector screen.',
      'Superposition only occurs inside macroscopic objects, never inside single particles.',
      'Measuring a qubit directly reverses time inside the laboratory.',
    ],
    correctIndex: 0,
    explanation:
      'Projective measurement in the computational basis collapses |+⟩ to |0⟩ or |1⟩ with equal 50% probability. Without rotating into the interference basis first, single-shot outcomes look statistically identical to classical ignorance.',
  },
  {
    id: 'quiz-q3-no-signaling',
    topic: 'Entanglement & No-Signaling Theorem',
    prompt:
      'In the basement cell, Alice could steer your photon’s conditional state by choosing H/V or +/- bases—yet she still could not send you her 4-digit password through the entangled photon beam. Why?',
    options: [
      'Concrete walls and cast-iron pipes block quantum entanglement.',
      'Entangled photons lose all correlation once separated by more than a few meters.',
      'By the No-Signaling Theorem, without a classical message revealing Alice’s basis and outcomes, your local detector always sees an unbiased 50/50 random stream.',
      'Quantum steering only transmits letters, never four-digit numbers.',
    ],
    correctIndex: 2,
    explanation:
      'While entanglement produces perfect correlations when two parties compare results in matching bases, each party’s marginal outcomes alone are always 50/50 random. No information can be transmitted faster than light without a classical channel.',
  },
  {
    id: 'quiz-q4-bell-chsh',
    topic: "Bell's Theorem & CHSH Game",
    prompt:
      'In the two-station CHSH Game without communication, what maximum win rate can any local realistic strategy achieve compared with an optimal entangled quantum strategy?',
    options: [
      '50% for local realism vs. 100% for quantum entanglement.',
      '75% for local realism vs. ~85.4% (cos²(π/8)) for quantum entanglement.',
      '85% for local realism vs. 75% for quantum entanglement.',
      '60% for local realism vs. 75% for quantum entanglement.',
    ],
    correctIndex: 1,
    explanation:
      'Any classical local hidden-variable strategy can satisfy at most 3 out of the 4 CHSH input combinations, capping its success at 75%. Entangled qubits measured at optimal angles reach cos²(π/8) ≈ 85.4%, violating Bell’s inequality.',
  },
  {
    id: 'quiz-q5-local-realism',
    topic: 'Local Realism vs. Quantum Indeterminacy',
    prompt:
      'What core assumption of Einstein, Podolsky, and Rosen (EPR, 1935) is ruled out by experimental violations of Bell’s inequality?',
    options: [
      'That classical radio waves travel no faster than the speed of light.',
      'That energy is conserved when an entangled photon pair is emitted.',
      'That measurement outcomes are completely determined in advance by local hidden variables.',
      'That two scientists in separate rooms can agree on a measurement schedule beforehand.',
    ],
    correctIndex: 2,
    explanation:
      'EPR’s local realism posited that every measurement outcome is pre-determined by local properties carried by each particle. Bell tests above the 75% CHSH bound prove no local hidden-variable model can explain quantum correlations.',
  },
];
