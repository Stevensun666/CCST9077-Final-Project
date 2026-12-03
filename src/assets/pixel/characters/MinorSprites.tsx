import React from 'react';
import { PixelSvg, renderPixelRows } from '../pixelUtils';
import type { CharacterSpriteProps } from './YouSprite';

// ---------------------------------------------------------------------------
// Prof. Yang — 2026 physics professor (glasses, blazer/shirt, scholarly look)
// ---------------------------------------------------------------------------

const YANG_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  H: '#272a36', // salt-and-pepper hair dark
  g: '#7b8499', // silver temple streak
  s: '#e3b896', // skin
  S: '#bf9070', // skin shadow
  p: '#f2cfb2', // skin highlight
  G: '#b8c7dc', // glasses frame
  l: '#5dd4f0', // glasses lens glint
  e: '#161a29', // eyes
  m: '#9a6256', // mouth
  B: '#2d374c', // blazer
  b: '#1f2636', // blazer shadow
  W: '#e4eaf2', // crisp shirt
  T: '#7c2d3b', // burgundy tie
};

const YANG_ROWS: readonly string[] = [
  '................................',
  '..........oooooooooooo..........',
  '........ooHHHHHHHHHHHHoo........',
  '.......oHHHHHgggggHHHHHHo.......',
  '......oHHHHgggggggggHHHHo.......',
  '......oHHHhHHHHHHHHHhHHHo.......',
  '.....oHHgosssssssssssogHHo......',
  '.....oHHgosspssssspssogHHo......',
  '.....oHHoossssssssssssooHo......',
  '......oHosHHHHHHHHHHHHsoHo......',
  '......oHoGGGGGGooGGGGGGoHo......',
  '......oHoGlleGossGelleGoHo......',
  '......oHoGGGGGoSSoGGGGGoHo......',
  '......oSssssssssssssssssSo......',
  '.......oSsssssmmmmsssssSo.......',
  '.......ooSssssSSSSssssSoo.......',
  '........ooSSssssssssSSoo........',
  '.........oooSSssssSSooo.........',
  '.......ooBBoWWWWWWWWoBBoo.......',
  '......oBBBBBoWWTTWWoBBBBBo......',
  '.....oBBBBbBBoWTTWoBBbBBBBo.....',
  '....oBBBBBbBBoWTTWoBBbBBBBBo....',
  '...oBBBBBBbBBoWTTWoBBbBBBBBBoo..',
  '..oBBBBBBBbBBoWTTWoBBbBBBBBBBBo.',
  '..oBBBBBBBbBBoWTTWoBBbBBBBBBBBo.',
  '.oBBBBBBBBbBBoWTTWoBBbBBBBBBBBBo',
  '.oBBBBBBBBbBBoWWWWoBBbBBBBBBBBBo',
  '.oBBBBBBBBbBBoWWWWoBBbBBBBBBBBBo',
  '.oBBBBBBBBbBBoWWWWoBBbBBBBBBBBBo',
  '.oBBBBBBBBbBBoWWWWoBBbBBBBBBBBBo',
  '.oBBBBBBBBbBBoWWWWoBBbBBBBBBBBBo',
  '.oooooooooooooooooooooooooooooo.',
];

export const ProfYangSprite: React.FC<CharacterSpriteProps> = ({
  flip = false,
  className,
}) => {
  return (
    <PixelSvg width={32} height={32} flip={flip} className={className} label="Professor Yang">
      {renderPixelRows(YANG_ROWS, YANG_PALETTE)}
    </PixelSvg>
  );
};

// ---------------------------------------------------------------------------
// Classmate — friendly 2026 classmate (casual jacket, concerned/friendly)
// ---------------------------------------------------------------------------

const CLASSMATE_PALETTE: Record<string, string> = {
  o: '#0e101a', // outline
  H: '#3c2a24', // warm brown hair
  h: '#594037', // hair mid
  l: '#78584b', // hair highlight
  s: '#eac0a2', // skin
  S: '#c79777', // skin shadow
  p: '#f7d8c0', // skin highlight
  e: '#181c2b', // eyes
  w: '#f4f8ff', // eye white
  m: '#a8655a', // mouth
  J: '#3e5c76', // casual denim/varsity jacket
  j: '#2b4154', // jacket shadow
  C: '#d8dee9', // jacket collar / stripe
  T: '#e2a43b', // warm amber tee underneath
};

const CLASSMATE_ROWS: readonly string[] = [
  '................................',
  '.........oooooooooooooo.........',
  '.......ooHHHHHHHHHHHHHHoo.......',
  '......oHHHhhllllllhhHHHHHo......',
  '.....oHHHhlhhhhhhhhhlHHHHHo.....',
  '.....oHHHhHHHHHHHHHHHhHHHHo.....',
  '....oHHHoHsssssssssssHoHHHo.....',
  '....oHHosspsssssssspsssoHHo.....',
  '....oHHossssssssssssssssoHo.....',
  '.....oHossHHssssssHHsssoHo......',
  '.....oHosswessssssewsssoHo......',
  '......oosswessssssewsssoo.......',
  '......oSssssssSSsssssssSo.......',
  '......oSsssssssssssssssSo.......',
  '.......oSssssmmmmmmsssSo........',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
  '.........oooSSssssSSooo.........',
  '.......ooCCooSSSSSSooCCoo.......',
  '......oJCCJJoTTTTTToJJCCJo......',
  '.....oJJCCJJoTTTTTToJJCCJJo.....',
  '....oJJJjJJJoTTTTTToJJJjJJJo....',
  '...oJJJJjJJJoTTTTTToJJJjJJJJo...',
  '..oJJJJJjJJJoTTTTTToJJJjJJJJJo..',
  '..oJJJJJjJJJoTTTTTToJJJjJJJJJo..',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oJJJJJJjJJJoTTTTTToJJJjJJJJJJo.',
  '.oooooooooooooooooooooooooooooo.',
];

export const ClassmateSprite: React.FC<CharacterSpriteProps> = ({
  flip = false,
  className,
}) => {
  return (
    <PixelSvg width={32} height={32} flip={flip} className={className} label="Classmate">
      {renderPixelRows(CLASSMATE_ROWS, CLASSMATE_PALETTE)}
    </PixelSvg>
  );
};
