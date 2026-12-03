import React from 'react';
import type { ItemId } from '../../../types/story';
import { renderPixelRows } from '../pixelUtils';

export interface SingleItemIconProps {
  size?: number;
  className?: string;
}

export interface ItemIconProps extends SingleItemIconProps {
  itemId: ItemId;
}

function ItemSvg({
  size = 32,
  className,
  label,
  children,
}: {
  size?: number;
  className?: string;
  label: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// 1. LAB_INFO — vintage leather-bound ledger with cyan DEUS diagram & red underline
// ---------------------------------------------------------------------------

const LAB_INFO_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  L: '#7a442a', // leather cover
  l: '#542c1a', // leather spine / shadow
  h: '#a15d3b', // leather highlight
  P: '#f2e8cf', // aged parchment page
  p: '#d6c8a8', // page shadow
  c: '#38e8ff', // glowing cyan DEUS diagram
  d: '#1888a8', // cyan mid
  r: '#e04f5f', // red underline
  g: '#e6b84c', // brass corner clasp
};

const LAB_INFO_ROWS: readonly string[] = [
  '....................',
  '....oooooooooooo....',
  '...oLLLLLLLLLLhgo...',
  '..olLLLLPPPPPPpLgo..',
  '..olLLLPPdcccPPPLo..',
  '..olLLLPPcPPcPPPLo..',
  '..olLLLPPdcccPPPLo..',
  '..olLLLPPPPPPPPPLo..',
  '..olLLLPPrrrrrPPLo..',
  '..olLLLPPPPPPPPPLo..',
  '..olLLLPPcPcPcPPLo..',
  '..olLLLPPPcPcPPPLo..',
  '..olLLLPPrrrrrPPLo..',
  '..olLLLPPPPPPPPPLo..',
  '..olLLLLPPPPPPpLLo..',
  '..olLLLLLLLLLLLLgo..',
  '...ooooooooooooooo..',
  '....................',
  '....................',
  '....................',
];

export const LabInfoIcon: React.FC<SingleItemIconProps> = ({ size = 32, className }) => (
  <ItemSvg size={size} className={className} label="Lab Ledger (DEUS Blueprint)">
    {renderPixelRows(LAB_INFO_ROWS, LAB_INFO_PALETTE, 0, 1)}
  </ItemSvg>
);

// ---------------------------------------------------------------------------
// 2. BOX_EVIDENCE — matte-black "Magic Box" with brass dial & quantum glow
// ---------------------------------------------------------------------------

const BOX_EVIDENCE_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  B: '#1d2230', // matte black box body
  b: '#12151f', // box shadow
  h: '#384159', // bevel highlight
  G: '#f2c14e', // brass dial / trim
  g: '#b58428', // brass shadow
  c: '#38e8ff', // quantum superposition cyan glow
  v: '#9b6dff', // violet superposition aura
};

const BOX_EVIDENCE_ROWS: readonly string[] = [
  '......c......v......',
  '....v..........c....',
  '...oooooooooooooo...',
  '..oBhhhhhhhhhhhhBo..',
  '..oBccccccccccccBo..',
  '..oBhBBBBBBBBBBhBo..',
  '..oBhBBooGGooBBhBo..',
  '..oBhBBoGGGGooBhBo..',
  '..oBhBBoGgGgooBhBo..',
  '..oBhBBooGGooBBhBo..',
  '..oBhBBBBBBBBBBhBo..',
  '..oBhBBccBBvvBBhBo..',
  '..oBhBccccvvvvBhBo..',
  '..oBhBBccBBvvBBhBo..',
  '..oBbbbbbbbbbbbbBo..',
  '...oooooooooooooo...',
  '....c..........v....',
  '......v......c......',
  '....................',
  '....................',
];

export const BoxEvidenceIcon: React.FC<SingleItemIconProps> = ({ size = 32, className }) => (
  <ItemSvg size={size} className={className} label="Magic Box Evidence">
    {renderPixelRows(BOX_EVIDENCE_ROWS, BOX_EVIDENCE_PALETTE, 0, 1)}
  </ItemSvg>
);

// ---------------------------------------------------------------------------
// 3. ALICE_SUPPORT — cast-iron pipe wrench + warm amber Morse signal
// ---------------------------------------------------------------------------

const ALICE_SUPPORT_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  M: '#7a879c', // cast-iron metal
  m: '#4e586b', // iron shadow
  h: '#b4c0d4', // iron highlight
  r: '#b83b48', // red wrench handle grip
  a: '#ffbe42', // warm amber Morse signal
  A: '#fff0a8', // bright amber core
};

const ALICE_SUPPORT_ROWS: readonly string[] = [
  '...........aa.......',
  '..........aAAa......',
  '...........aa.......',
  '.....oooo.....aa....',
  '....oMhhMo...aAAa...',
  '...oMhMMhMo...aa....',
  '...oMhMMooo.........',
  '...oMhhMo...........',
  '....ooMMMo..........',
  '......oMMMo.........',
  '.......oMMMo........',
  '........orrrMo......',
  '.........orrrMo.....',
  '..........orrrMo....',
  '...........orrrMo...',
  '......aa....orrrMo..',
  '.....aAAa....orrmo..',
  '......aa......ooo...',
  '....................',
  '....................',
];

export const AliceSupportIcon: React.FC<SingleItemIconProps> = ({ size = 32, className }) => (
  <ItemSvg size={size} className={className} label="Alice's Support (Wrench & Morse)">
    {renderPixelRows(ALICE_SUPPORT_ROWS, ALICE_SUPPORT_PALETTE, 0, 1)}
  </ItemSvg>
);

// ---------------------------------------------------------------------------
// 4. BELL_EVIDENCE — dual entangled photon rings + glowing 85% waveform card
// ---------------------------------------------------------------------------

const BELL_EVIDENCE_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  C: '#1a2338', // dark data card
  h: '#2c3c5c', // card border
  c: '#38e8ff', // photon ring 1 / waveform cyan
  b: '#1888c8', // deep cyan
  v: '#b078ff', // photon ring 2 violet
  w: '#eef8ff', // bright peak
  g: '#4bf2a1', // 85% green waveform accent
};

const BELL_EVIDENCE_ROWS: readonly string[] = [
  '....................',
  '..oooooooooooooooo..',
  '.oChhhhhhhhhhhhhhCo.',
  '.oChCCcccCCvvvCCChCo',
  '.oChCcwwwcvwwwvCChCo',
  '.oChCcwbwcvbvbvCChCo',
  '.oChCCcccCCvvvCCChCo',
  '.oChCCCCCCCCCCCCChCo',
  '.oChCCggggCCCCCCChCo',
  '.oChCgCCCCgCCCCCChCo',
  '.oChCCggggCCCCCCChCo',
  '.oChCgCCCCgCCggCChCo',
  '.oChCCggggCCgCCgChCo',
  '.oChCCCCCCCggCCgChCo',
  '.oChhhccccccccchhhCo',
  '..oooooooooooooooo..',
  '....................',
  '....................',
  '....................',
  '....................',
];

export const BellEvidenceIcon: React.FC<SingleItemIconProps> = ({ size = 32, className }) => (
  <ItemSvg size={size} className={className} label="Bell Inequality Evidence (85%)">
    {renderPixelRows(BELL_EVIDENCE_ROWS, BELL_EVIDENCE_PALETTE, 0, 1)}
  </ItemSvg>
);

// ---------------------------------------------------------------------------
// Unified ItemIcon dispatcher
// ---------------------------------------------------------------------------

export const ItemIcon: React.FC<ItemIconProps> = ({ itemId, size = 32, className }) => {
  switch (itemId) {
    case 'LAB_INFO':
      return <LabInfoIcon size={size} className={className} />;
    case 'BOX_EVIDENCE':
      return <BoxEvidenceIcon size={size} className={className} />;
    case 'ALICE_SUPPORT':
      return <AliceSupportIcon size={size} className={className} />;
    case 'BELL_EVIDENCE':
      return <BellEvidenceIcon size={size} className={className} />;
  }
};
