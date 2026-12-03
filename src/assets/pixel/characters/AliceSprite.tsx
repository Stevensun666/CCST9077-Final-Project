import React from 'react';
import type { CharacterExpression } from '../../../types/story';
import { PixelSvg, renderPixelRows } from '../pixelUtils';
import type { CharacterSpriteProps } from './YouSprite';

const PALETTE: Record<string, string> = {
  o: '#0e101a', // dark outline
  H: '#1b1d2b', // dark tied-back hair
  h: '#2f334a', // hair mid
  l: '#4b5270', // hair highlight
  r: '#8a3c4e', // hair ribbon / tie
  s: '#ebbfa2', // skin base
  S: '#c99779', // skin shadow
  p: '#f8dac3', // skin highlight
  e: '#181c2b', // eye pupil
  w: '#f5f8ff', // eye white
  m: '#a8605c', // mouth
  L: '#eef1f6', // crisp off-white lab coat
  c: '#c8d1e0', // lab coat shadow
  B: '#35435e', // inner blouse
  b: '#232c40', // blouse shadow
  k: '#2a3040', // ink smudge / pen
  d: '#9e754a', // clipboard wood
  P: '#f4ebd4', // clipboard paper
};

const BASE_TOP: readonly string[] = [
  '................................',
  '...........oooooooooo...........',
  '.........ooHHHHHHHHHHoo.........',
  '........oHHHHhllllhHHHHo........',
  '.......oHHHhllhhhhllhHHHo.......',
  '......oHHHhHHHHHHHHHHhHHHo......',
  '.....oHHrHHHHHHHHHHHHHHrHHo.....',
  '....oHHrrHssssssssssssHrrHHo....',
  '....oHHHosspsssssssspssoHHHo....',
  '.....ooossssssssssssssssooo.....',
];

const FACE_NEUTRAL: readonly string[] = [
  '.....oHosssHHssssssHHsssoHo.....',
  '.....oHossswessssssewsssoHo.....',
  '......oossswessssssewsssoo......',
  '......oSsssssssSSsssssssSo......',
  '......oSssssssssssssssssSo......',
  '.......oSsssssmmmmsssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const FACE_WORRIED: readonly string[] = [
  '.....oHossssHHssssHHssssoHo.....',
  '.....oHossswwessssewwsssoHo.....',
  '......oossswwessssewwsssoo......',
  '......oSsssssssSSsssssssSo......',
  '......oSssssssmmmmssssssSo......',
  '.......oSssssmSSSSmssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const FACE_DETERMINED: readonly string[] = [
  '.....oHossHHssssssssHHssoHo.....',
  '.....oHossHHwessssewHHssoHo.....',
  '......oossswessssssewsssoo......',
  '......oSsssssssSSsssssssSo......',
  '......oSssssssssssssssssSo......',
  '.......oSssssmmmmmmssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const BASE_TORSO: readonly string[] = [
  '.........oooSSssssSSooo.........',
  '.......ooLLooSSSSSSooLLoo.......',
  '......oLLLLLoBBBBBBooLLLLo......',
  '.....oLLLLLcoBBbbBBoocLLLLo.....',
  '....oLLLLLLcoBBBBBBooLLLLLLo....',
  '...oLLLLLLccoBBBBBBoccLLLLLLo...',
  '..oLLLLLLcccoBBbbBBoLLcLLLLLLo..',
  '..oLLLLLLcLLoBBBBBBooLcLLLLLLo..',
  '.oLLLLLLcLLkoBBBBBBooLcdddddLLo.',
  '.oLLLLLLcLLkoBBBBBBooLcdPPPddLo.',
  '.oLLLLLLcLLLoBBBBBBooLcdPkPddLo.',
  '.oLLLLLLcLLLoBBBBBBooLcdPPPddLo.',
  '.oLLLLLLcLLLoBBBBBBooLcdPPPddLo.',
  '.oLLLLLLcLLLoBBBBBBooLcddddddLo.',
  '.oLLLLLLcLLLoBBBBBBooLcLLLLLLLo.',
  '.oooooooooooooooooooooooooooooo.',
];

function getFaceRows(expression: CharacterExpression): readonly string[] {
  switch (expression) {
    case 'worried':
    case 'weary':
      return FACE_WORRIED;
    case 'determined':
    case 'manic':
      return FACE_DETERMINED;
    case 'neutral':
    case 'calm':
    case 'default':
    default:
      return FACE_NEUTRAL;
  }
}

export const AliceSprite: React.FC<CharacterSpriteProps> = ({
  expression = 'neutral',
  flip = false,
  className,
}) => {
  const rows = [...BASE_TOP, ...getFaceRows(expression), ...BASE_TORSO];

  return (
    <PixelSvg width={32} height={34} flip={flip} className={className} label="Alice">
      {renderPixelRows(rows, PALETTE)}
    </PixelSvg>
  );
};
