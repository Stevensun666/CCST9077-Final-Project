import React from 'react';
import type { BackdropId } from '../../../types/story';

export interface StageBackdropProps {
  backdrop: BackdropId;
  className?: string;
}

const BACKDROP_LABELS: Record<BackdropId, string> = {
  'lecture-hall': '2026 Physics Lecture Hall',
  'princeton-campus': '1955 Princeton Campus at Dusk',
  lab: '1955 Basement Laboratory',
  cell: 'Concrete Basement Cell',
  'central-deus': 'Central DEUS Chamber',
  illusion: 'Quantum Illusion Void',
};

// ---------------------------------------------------------------------------
// 1. lecture-hall — 2026 dark tiered lecture hall + chalkboard |ψ⟩ = α|0⟩ + β|1⟩
// ---------------------------------------------------------------------------

const LectureHallScene: React.FC = () => (
  <g>
    {/* Dark ceiling & upper wall */}
    <rect x={0} y={0} width={160} height={90} fill="#101420" />
    <rect x={0} y={0} width={160} height={14} fill="#0b0e17" />
    {/* Ceiling recessed LED strips */}
    <rect x={24} y={5} width={28} height={2} fill="#38e8ff" opacity={0.55} />
    <rect x={66} y={5} width={28} height={2} fill="#38e8ff" opacity={0.75} />
    <rect x={108} y={5} width={28} height={2} fill="#38e8ff" opacity={0.55} />

    {/* Back acoustic wall panels */}
    <rect x={0} y={14} width={160} height={46} fill="#171d2e" />
    <rect x={4} y={16} width={20} height={40} fill="#131826" />
    <rect x={136} y={16} width={20} height={40} fill="#131826" />

    {/* Chalkboard / smart-projector screen */}
    <rect x={28} y={14} width={104} height={42} fill="#2b3347" />
    <rect x={30} y={16} width={100} height={38} fill="#142422" />
    {/* Subtle projector glow */}
    <rect x={31} y={17} width={98} height={36} fill="#182e2b" />
    <rect x={30} y={52} width={100} height={2} fill="#46526b" />
    {/* Chalk & marker tray */}
    <rect x={62} y={51} width={6} height={1} fill="#e8eef7" />
    <rect x={72} y={51} width={5} height={1} fill="#38e8ff" />

    {/* Quantum superposition formula & Bloch/wave diagram */}
    <text
      x={80}
      y={32}
      textAnchor="middle"
      fill="#7cf2ff"
      fontSize="7"
      fontFamily="monospace"
      fontWeight="bold"
      letterSpacing="0.3"
    >
      |ψ⟩ = α|0⟩ + β|1⟩
    </text>
    <rect x={44} y={37} width={72} height={1} fill="#2f6b68" />
    <text
      x={80}
      y={46}
      textAnchor="middle"
      fill="#a8d8d0"
      fontSize="4.5"
      fontFamily="monospace"
    >
      |α|² + |β|² = 1  //  CCST9077
    </text>

    {/* Lectern */}
    <rect x={71} y={53} width={18} height={14} fill="#252d42" />
    <rect x={69} y={52} width={22} height={2} fill="#3a4666" />
    <rect x={76} y={55} width={8} height={3} fill="#38e8ff" opacity={0.45} />

    {/* Tiered lecture seating rows */}
    <rect x={0} y={64} width={160} height={26} fill="#0d111b" />
    <rect x={0} y={65} width={160} height={3} fill="#1c2336" />
    <rect x={0} y={71} width={160} height={3} fill="#222a40" />
    <rect x={0} y={78} width={160} height={4} fill="#29334d" />
    <rect x={0} y={85} width={160} height={5} fill="#161b29" />
    {/* Seat backs */}
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <rect x={8 + i * 13} y={68} width={9} height={3} fill="#2e3954" />
        <rect x={4 + i * 13} y={74} width={10} height={4} fill="#364363" />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------------------
// 2. princeton-campus — 1955 misty dusk red-brick Gothic, clock tower, wet grass
// ---------------------------------------------------------------------------

const PrincetonCampusScene: React.FC = () => (
  <g>
    {/* Misty twilight sky bands */}
    <rect x={0} y={0} width={160} height={20} fill="#14172b" />
    <rect x={0} y={20} width={160} height={16} fill="#1f223d" />
    <rect x={0} y={36} width={160} height={14} fill="#2d2947" />
    <rect x={0} y={50} width={160} height={12} fill="#3e334f" />

    {/* Pale moon behind mist */}
    <rect x={22} y={10} width={8} height={8} fill="#e6e1d3" opacity={0.85} />
    <rect x={20} y={12} width={12} height={4} fill="#e6e1d3" opacity={0.3} />

    {/* Distant Gothic roofline & clock tower */}
    <rect x={68} y={14} width={22} height={48} fill="#241c2b" />
    {/* Tower spire */}
    <rect x={76} y={4} width={6} height={10} fill="#1c1522" />
    <rect x={78} y={1} width={2} height={4} fill="#1c1522" />
    {/* Illuminated tower clock */}
    <rect x={75} y={20} width={8} height={8} fill="#f2c464" />
    <rect x={78} y={21} width={1} height={3} fill="#1c1522" />
    <rect x={78} y={24} width={3} height={1} fill="#1c1522" />

    {/* Red-brick Gothic wings */}
    <rect x={6} y={32} width={52} height={32} fill="#4a262c" />
    <rect x={96} y={28} width={58} height={36} fill="#422127" />
    {/* Gables & battlements */}
    <rect x={14} y={26} width={12} height={6} fill="#572d34" />
    <rect x={36} y={28} width={10} height={4} fill="#572d34" />
    <rect x={112} y={22} width={14} height={6} fill="#4f282f" />
    {/* Warm arched Gothic windows */}
    {[16, 26, 40, 104, 116, 130, 142].map((wx, idx) => (
      <g key={idx}>
        <rect x={wx} y={38} width={4} height={9} fill="#f2b857" opacity={0.85} />
        <rect x={wx + 1} y={36} width={2} height={2} fill="#f2b857" opacity={0.85} />
      </g>
    ))}

    {/* Mist bank */}
    <rect x={0} y={56} width={160} height={8} fill="#6c758c" opacity={0.25} />
    <rect x={0} y={60} width={160} height={5} fill="#8a94ad" opacity={0.22} />

    {/* Wet grass & cobblestone path */}
    <rect x={0} y={64} width={160} height={26} fill="#182924" />
    <rect x={0} y={64} width={160} height={3} fill="#223830" />
    {/* Cobblestone walkway */}
    <rect x={58} y={64} width={44} height={26} fill="#292d38" />
    <rect x={64} y={67} width={32} height={2} fill="#373c4a" />
    <rect x={60} y={73} width={40} height={2} fill="#373c4a" />
    <rect x={56} y={80} width={48} height={2} fill="#373c4a" />

    {/* Vintage streetlamp */}
    <rect x={52} y={40} width={2} height={26} fill="#141820" />
    <rect x={50} y={37} width={6} height={4} fill="#ffcf6e" />
    <rect x={46} y={35} width={14} height={9} fill="#ffcf6e" opacity={0.18} />

    {/* Falling twilight newspaper */}
    <rect x={118} y={71} width={9} height={6} fill="#d9d2c0" />
    <rect x={120} y={72} width={5} height={1} fill="#3a3d45" />
    <rect x={120} y={74} width={6} height={1} fill="#5c616e" />
  </g>
);

// ---------------------------------------------------------------------------
// 3. lab — 1955 basement laboratory, hanging warm bulb, steel bench & Magic Boxes
// ---------------------------------------------------------------------------

const LabScene: React.FC = () => (
  <g>
    {/* Concrete & brick basement wall */}
    <rect x={0} y={0} width={160} height={90} fill="#181920" />
    <rect x={0} y={0} width={160} height={60} fill="#21222b" />

    {/* Shelves of notebooks on left */}
    <rect x={8} y={16} width={38} height={40} fill="#16171f" />
    <rect x={8} y={26} width={38} height={2} fill="#4d3b2c" />
    <rect x={8} y={40} width={38} height={2} fill="#4d3b2c" />
    <rect x={8} y={54} width={38} height={2} fill="#4d3b2c" />
    {/* Notebook spines */}
    <rect x={11} y={18} width={4} height={8} fill="#7a3e32" />
    <rect x={16} y={19} width={3} height={7} fill="#3a526b" />
    <rect x={21} y={18} width={5} height={8} fill="#6b5638" />
    <rect x={28} y={20} width={4} height={6} fill="#485c4a" />
    <rect x={12} y={31} width={5} height={9} fill="#5c4738" />
    <rect x={19} y={32} width={4} height={8} fill="#2c3e50" />
    <rect x={26} y={31} width={6} height={9} fill="#8a6c46" />

    {/* Chalkboard / notes on right wall */}
    <rect x={108} y={16} width={44} height={28} fill="#2b2620" />
    <rect x={110} y={18} width={40} height={24} fill="#1a2422" />
    <rect x={114} y={22} width={22} height={1} fill="#8cd9c8" opacity={0.7} />
    <rect x={114} y={26} width={30} height={1} fill="#e6c47a" opacity={0.7} />
    <rect x={114} y={30} width={18} height={1} fill="#8cd9c8" opacity={0.6} />

    {/* Bare hanging warm bulb & cone of light */}
    <rect x={79} y={0} width={2} height={18} fill="#101116" />
    <rect x={77} y={18} width={6} height={3} fill="#3b3e4a" />
    <rect x={78} y={21} width={4} height={4} fill="#ffe48f" />
    <polygon points="78,25 82,25 112,64 48,64" fill="#ffcf6b" opacity={0.1} />

    {/* Steel workbench */}
    <rect x={24} y={60} width={112} height={4} fill="#5c6678" />
    <rect x={24} y={64} width={112} height={2} fill="#3b4252" />
    <rect x={30} y={66} width={6} height={24} fill="#2c3240" />
    <rect x={124} y={66} width={6} height={24} fill="#2c3240" />

    {/* Black Magic Boxes on bench */}
    <rect x={54} y={50} width={16} height={10} fill="#12151f" />
    <rect x={55} y={51} width={14} height={1} fill="#3a435c" />
    <rect x={60} y={54} width={4} height={3} fill="#f2c14e" />
    <rect x={58} y={57} width={2} height={1} fill="#38e8ff" />

    <rect x={86} y={48} width={18} height={12} fill="#12151f" />
    <rect x={87} y={49} width={16} height={1} fill="#3a435c" />
    <rect x={93} y={53} width={4} height={3} fill="#f2c14e" />
    <rect x={90} y={56} width={3} height={1} fill="#9b6dff" />

    {/* Floor */}
    <rect x={0} y={84} width={160} height={6} fill="#11131a" />
  </g>
);

// ---------------------------------------------------------------------------
// 4. cell — concrete cell, steel door + red keypad, heating pipes, blue photon beam
// ---------------------------------------------------------------------------

const CellScene: React.FC = () => (
  <g>
    {/* Concrete walls */}
    <rect x={0} y={0} width={160} height={90} fill="#1d2129" />
    <rect x={0} y={64} width={160} height={26} fill="#14171d" />
    {/* Concrete block lines */}
    <rect x={0} y={20} width={160} height={1} fill="#151820" />
    <rect x={0} y={40} width={160} height={1} fill="#151820" />

    {/* Cast-iron heating pipes along left wall */}
    <rect x={0} y={14} width={72} height={3} fill="#4a505e" />
    <rect x={0} y={15} width={72} height={1} fill="#6e778a" />
    <rect x={0} y={24} width={72} height={3} fill="#424754" />
    <rect x={14} y={12} width={3} height={52} fill="#3d424f" />
    <rect x={12} y={32} width={7} height={3} fill="#8c433e" />

    {/* Heavy steel door + glowing red keypad */}
    <rect x={106} y={10} width={36} height={54} fill="#2c323d" />
    <rect x={108} y={12} width={32} height={52} fill="#38404f" />
    <rect x={114} y={18} width={20} height={8} fill="#1b2029" />
    {/* Keypad */}
    <rect x={96} y={34} width={7} height={10} fill="#171b24" />
    <rect x={98} y={36} width={3} height={2} fill="#ff3b4e" />
    <rect x={98} y={39} width={3} height={3} fill="#788499" />

    {/* Optical bench with blue entangled photon beam */}
    <rect x={18} y={56} width={72} height={8} fill="#252c38" />
    <rect x={24} y={64} width={4} height={22} fill="#1a1f28" />
    <rect x={80} y={64} width={4} height={22} fill="#1a1f28" />
    {/* Emitter & crystal */}
    <rect x={24} y={50} width={8} height={6} fill="#3f4a5e" />
    <rect x={50} y={51} width={6} height={5} fill="#66d9ff" opacity={0.7} />
    <rect x={76} y={50} width={8} height={6} fill="#3f4a5e" />
    {/* Entangled photon beam */}
    <rect x={32} y={52} width={44} height={2} fill="#38e8ff" />
    <rect x={32} y={51} width={44} height={4} fill="#38e8ff" opacity={0.25} />
  </g>
);

// ---------------------------------------------------------------------------
// 5. central-deus — massive copper-coil & glass ring DEUS machine + cyan/violet arcs
// ---------------------------------------------------------------------------

const CentralDeusScene: React.FC = () => (
  <g>
    {/* Dark vault chamber */}
    <rect x={0} y={0} width={160} height={90} fill="#0b0d17" />
    <rect x={0} y={68} width={160} height={22} fill="#111524" />

    {/* Surveillance monitors along left & right walls */}
    {[10, 26, 120, 136].map((mx, i) => (
      <g key={i}>
        <rect x={mx} y={22} width={14} height={11} fill="#1d2436" />
        <rect x={mx + 2} y={24} width={10} height={7} fill="#0f2936" />
        <rect x={mx + 3} y={26} width={8} height={1} fill="#38e8ff" />
        <rect x={mx + 3} y={28} width={5} height={1} fill="#9b6dff" />
      </g>
    ))}

    {/* Massive DEUS Copper-Coil & Glass Ring Machine */}
    <rect x={60} y={6} width={40} height={64} fill="#181f33" />
    {/* Copper coils */}
    <rect x={54} y={14} width={8} height={46} fill="#b86b35" />
    <rect x={98} y={14} width={8} height={46} fill="#b86b35" />
    <rect x={55} y={18} width={6} height={2} fill="#e69a5c" />
    <rect x={55} y={26} width={6} height={2} fill="#e69a5c" />
    <rect x={55} y={34} width={6} height={2} fill="#e69a5c" />
    <rect x={55} y={42} width={6} height={2} fill="#e69a5c" />
    <rect x={99} y={18} width={6} height={2} fill="#e69a5c" />
    <rect x={99} y={26} width={6} height={2} fill="#e69a5c" />
    <rect x={99} y={34} width={6} height={2} fill="#e69a5c" />
    <rect x={99} y={42} width={6} height={2} fill="#e69a5c" />

    {/* Glowing glass core ring */}
    <rect x={66} y={16} width={28} height={28} fill="#102438" />
    <rect x={68} y={18} width={24} height={24} fill="#183e5c" />
    <rect x={72} y={22} width={16} height={16} fill="#38e8ff" opacity={0.35} />
    <rect x={76} y={26} width={8} height={8} fill="#aef8ff" />

    {/* Electric cyan / violet arcs */}
    <rect x={44} y={24} width={10} height={1} fill="#38e8ff" />
    <rect x={40} y={25} width={5} height={1} fill="#9b6dff" />
    <rect x={106} y={30} width={10} height={1} fill="#38e8ff" />
    <rect x={115} y={29} width={5} height={1} fill="#9b6dff" />
    <rect x={79} y={44} width={2} height={24} fill="#38e8ff" opacity={0.7} />

    {/* Control console */}
    <rect x={46} y={64} width={68} height={8} fill="#252c40" />
    <rect x={54} y={66} width={10} height={2} fill="#38e8ff" />
    <rect x={70} y={66} width={8} height={2} fill="#ff4f64" />
    <rect x={86} y={66} width={12} height={2} fill="#4bf2a1" />
  </g>
);

// ---------------------------------------------------------------------------
// 6. illusion — surreal dark void, floating polyhedra, grid horizon, phase lines
// ---------------------------------------------------------------------------

const IllusionScene: React.FC = () => (
  <g>
    {/* Deep quantum void */}
    <rect x={0} y={0} width={160} height={90} fill="#080714" />
    <rect x={0} y={54} width={160} height={36} fill="#0d0a1f" />

    {/* Quantum phase wave lines */}
    <rect x={0} y={18} width={160} height={1} fill="#38e8ff" opacity={0.22} />
    <rect x={0} y={32} width={160} height={1} fill="#9b6dff" opacity={0.25} />
    <rect x={0} y={46} width={160} height={1} fill="#38e8ff" opacity={0.2} />

    {/* Horizon grid */}
    <rect x={0} y={54} width={160} height={1} fill="#38e8ff" opacity={0.65} />
    <rect x={0} y={60} width={160} height={1} fill="#38e8ff" opacity={0.35} />
    <rect x={0} y={68} width={160} height={1} fill="#9b6dff" opacity={0.35} />
    <rect x={0} y={78} width={160} height={1} fill="#9b6dff" opacity={0.4} />
    {[20, 40, 60, 80, 100, 120, 140].map((gx, i) => (
      <rect key={i} x={gx} y={54} width={1} height={36} fill="#38e8ff" opacity={0.22} />
    ))}

    {/* Floating geometric polyhedra */}
    <polygon points="34,16 44,24 34,34 24,24" fill="#182b47" stroke="#38e8ff" strokeWidth="1" />
    <polygon points="124,14 136,22 130,36 116,28" fill="#281847" stroke="#b078ff" strokeWidth="1" />
    <rect x={74} y={20} width={12} height={12} fill="#142d3d" stroke="#7cf2ff" strokeWidth="1" />
    <rect x={78} y={24} width={4} height={4} fill="#38e8ff" />
  </g>
);

export const StageBackdrop: React.FC<StageBackdropProps> = ({ backdrop, className }) => {
  const renderScene = () => {
    switch (backdrop) {
      case 'lecture-hall':
        return <LectureHallScene />;
      case 'princeton-campus':
        return <PrincetonCampusScene />;
      case 'lab':
        return <LabScene />;
      case 'cell':
        return <CellScene />;
      case 'central-deus':
        return <CentralDeusScene />;
      case 'illusion':
        return <IllusionScene />;
    }
  };

  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={BACKDROP_LABELS[backdrop]}
    >
      {renderScene()}
    </svg>
  );
};
