import type { ScienceNote } from '@/types/story';

export const SCIENCE_NOTES: Record<string, ScienceNote> = {
  'magic-box-superposition': {
    id: 'magic-box-superposition',
    chapter: 'Chapter 1',
    title: 'Qubit Superposition vs. Classical Ignorance',
    subtitle: 'Why a Qubit Is Not a Covered Coin Toss',
    summary:
      'Opening a box performs a direct measurement—collapsing a qubit superposition into 0 or 1 at 50/50, superficially matching a classical coin toss. Applying a unitary rotation ("Magic Shake") before measuring reveals the physical difference.',
    details: [
      'A classical coin hidden under a cup is already definitively 0 or 1; the 50/50 randomness reflects only our ignorance of which state is inside.',
      'A qubit prepared in an equal superposition such as |+⟩ = (|0⟩ + |1⟩) / √2 holds a coherent quantum phase relationship between |0⟩ and |1⟩ before measurement.',
      'Applying a unitary rotation (like a Hadamard gate / Magic Shake) rotates |+⟩ deterministically to |0⟩—giving 0 every single time—whereas shaking a classical 50/50 mixture leaves it 50/50.',
      'Measuring immediately without rotating destroys phase coherence via wavefunction collapse, hiding the distinction between superposition and ignorance.',
    ],
    takeaway:
      'Quantum superposition is a physically distinct state carrying interference and phase—never reducible to classical uncertainty over hidden pre-existing values.',
    courseReference: 'CCST9077 — Qubits, Superposition & Unitary Transformations',
  },
  'no-signaling-entanglement': {
    id: 'no-signaling-entanglement',
    chapter: 'Chapter 2',
    title: 'Quantum Entanglement & The No-Signaling Theorem',
    subtitle: 'Spooky Correlations Without Faster-Than-Light Communication',
    summary:
      "Quantum entanglement creates remarkable correlations—and quantum steering—but it cannot transmit information. Even quantum mechanics obeys Einstein's limit: no faster-than-light communication.",
    details: [
      'When Alice and you measure entangled photons in matching bases (H/V or +/-), your outcomes are strictly correlated across space.',
      "Alice's choice of measurement basis steers the conditional state of your photon—relative to her known basis and outcome.",
      'Locally, however, your detector alone always produces an unbiased 50/50 stream of 0s and 1s regardless of whether or how Alice measures.',
      'Without a classical signal (like Morse taps through cast-iron heating pipes) revealing Alice’s basis or bits, entanglement yields unreadable static.',
    ],
    takeaway:
      'Entanglement links measurement statistics non-locally, yet local marginals stay completely random—preserving relativistic causality and preventing FTL messaging.',
    courseReference: 'CCST9077 — Quantum Entanglement, Steering & No-Signaling',
  },
  'bell-chsh-inequality': {
    id: 'bell-chsh-inequality',
    chapter: 'Chapter 3',
    title: "Bell's Theorem & The CHSH Game",
    subtitle: 'Testing Local Realism Against Quantum Indeterminacy',
    summary:
      'In 1935, Einstein, Podolsky, and Rosen (EPR) argued quantum theory is incomplete and governed by local hidden variables. John Bell turned that philosophy into an experimental test—the CHSH game—where entanglement beats every possible classical limit.',
    details: [
      'Local realism combines two classical assumptions: pre-existing definite properties before measurement (realism) and no faster-than-light influence (locality).',
      'In the CHSH game, two isolated stations receive random questions (1 or 2) and must output different answers when both get Question 1, and identical answers otherwise.',
      'Any local realistic strategy can satisfy at most 3 of the 4 question pairs—bounding the maximum classical win rate at exactly 75% (Bell’s inequality).',
      'Using entangled photon pairs measured at optimal relative angles, quantum mechanics achieves a win rate of cos²(π/8) ≈ 85.4%, decisively violating the 75% bound.',
    ],
    takeaway:
      'Surpassing the 75% CHSH ceiling proves no local realistic theory can reproduce quantum physics—nature is genuinely non-local or irreducibly probabilistic.',
    courseReference: 'CCST9077 — EPR Paradox, Bell’s Inequality & CHSH Game',
  },
};
