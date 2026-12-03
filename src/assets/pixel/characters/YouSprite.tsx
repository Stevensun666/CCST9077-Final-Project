import React from 'react';
import type { CharacterExpression } from '../../../types/story';
import { PixelSvg, renderPixelRows, type PixelSpriteBaseProps } from '../pixelUtils';

export interface CharacterSpriteProps extends PixelSpriteBaseProps {
  expression?: CharacterExpression;
}

const PALETTE: Record<string, string> = {
  o: '#0e101a', // dark outline
  H: '#1f2433', // hair dark
  h: '#343c54', // hair mid
  l: '#4d5878', // hair highlight
  s: '#e8bfa0', // skin base
  S: '#c99878', // skin shadow
  p: '#f6d7be', // skin highlight
  e: '#161b2e', // eye dark
  w: '#f4f7ff', // eye white
  m: '#9e6354', // mouth / lip
  c: '#2a3248', // coat outer
  C: '#3c4866', // coat highlight / lapel
  d: '#191d2b', // hoodie shadow
  D: '#252b3d', // hoodie mid
  b: '#38e8ff', // cyan badge / pen glint
  a: '#d9e3f0', // silver badge / zip
};

const BASE_TOP: readonly string[] = [
  '................................',
  '..........oooooooooooo..........',
  '........ooHHHHHHHHHHHHoo........',
  '.......oHHHHhhllllhhHHHho.......',
  '......oHHHhhllhhhhllhhHHHo......',
  '.....oHHHhhlhhhhhhhhhlhHHHo.....',
  '.....oHHHhHHHHHHHHHHHHhHHHo.....',
  '....oHHHhHHssssssssssHHhHHHo....',
  '....oHHHoHsspsssssspssHoHHHo....',
  '....oHHHoossssssssssssooHHHo....',
];

const FACE_DEFAULT: readonly string[] = [
  '....oHHosssHHssssssHHsssoHHo....',
  '.....oHossswessssssewsssoHo.....',
  '.....oHossseesssssseesssoHo.....',
  '......oosssssssSSsssssssoo......',
  '......oSssssssssssssssssSo......',
  '.......oSsssssmmmmsssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const FACE_CALM: readonly string[] = [
  '....oHHossshhsssssshhsssoHHo....',
  '.....oHosssHHssssssHHsssoHo.....',
  '.....oHossseesssssseesssoHo.....',
  '......oosssssssSSsssssssoo......',
  '......oSssssssssssssssssSo......',
  '.......oSsssssmmmmsssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const FACE_DETERMINED: readonly string[] = [
  '....oHHossHHssssssssHHssoHHo....',
  '.....oHossHHwessssewHHssoHo.....',
  '.....oHossseesssssseesssoHo.....',
  '......oosssssssSSsssssssoo......',
  '......oSssssssssssssssssSo......',
  '.......oSssssmmmmmmssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const FACE_WORRIED: readonly string[] = [
  '....oHHossssHHssssHHssssoHHo....',
  '.....oHossswessssssewsssoHo.....',
  '.....oHossswessssssewsssoHo.....',
  '......oosssssssSSsssssssoo......',
  '......oSssssssmmmmssssssSo......',
  '.......oSssssmSSSSmssssSo.......',
  '.......ooSssssssssssssSoo.......',
  '........ooSSssssssssSSoo........',
];

const BASE_TORSO: readonly string[] = [
  '.........oooSSssssSSooo.........',
  '.......oocCCoSSSSSSoCCcoo.......',
  '......ocCCCCoDDDDDDoCCCCco......',
  '.....occCCCDoDDaaDDoDCCCcco.....',
  '....occcCCDDDoDaaDoDDDCCCcco....',
  '...occcccDDDDDDDDDDDDDDccccco...',
  '..occccccDDDDddaaaddDDDcccccc...',
  '..occcccCDDDDdddddddDDDCCCCCCo..',
  '.occccccCDDDbbddddddDDDCCCCCCco.',
  '.occccccCDDDaaddddddDDDCCCCCCco.',
  '.occcccCCDDDDdddddddDDDDCCCCCco.',
  '.occcccCCDDDDdddddddDDDDCCCCCco.',
  '.occcccCCDDDDdddddddDDDDCCCCCco.',
  '.occcccCCDDDDdddddddDDDDCCCCCco.',
  '.occcccCCDDDDdddddddDDDDCCCCCco.',
  '.oooooooooooooooooooooooooooooo.',
];

function getFaceRows(expression: CharacterExpression): readonly string[] {
  switch (expression) {
    case 'determined':
    case 'manic':
      return FACE_DETERMINED;
    case 'worried':
    case 'weary':
      return FACE_WORRIED;
    case 'calm':
    case 'neutral':
      return FACE_CALM;
    case 'default':
    default:
      return FACE_DEFAULT;
  }
}

export const YouSprite: React.FC<CharacterSpriteProps> = ({
  expression = 'default',
  flip = false,
  className,
}) => {
  const rows = [...BASE_TOP, ...getFaceRows(expression), ...BASE_TORSO];

  return (
    <PixelSvg width={32} height={34} flip={flip} className={className} label="You">
      {renderPixelRows(rows, PALETTE)}
    </PixelSvg>
  );
};
