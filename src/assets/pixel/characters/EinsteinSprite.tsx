import React from 'react';
import type { CharacterExpression } from '../../../types/story';
import { PixelSvg, renderPixelRows } from '../pixelUtils';
import type { CharacterSpriteProps } from './YouSprite';

const PALETTE: Record<string, string> = {
  o: '#0e101a', // dark outline
  W: '#f0f4fa', // wild white hair bright
  w: '#cfd8e6', // white hair mid
  g: '#9aa7bd', // white hair shadow
  s: '#e2b696', // aged skin base
  S: '#bf8d6d', // wrinkle / skin shadow
  p: '#f2cfb4', // skin highlight
  e: '#181c2b', // pupil / dark eye
  i: '#e8eef8', // sclera
  c: '#38e8ff', // DEUS cyan glint (manic)
  B: '#7a889e', // brow / shadow
  M: '#eef2f8', // bushy mustache bright
  m: '#c4cede', // mustache shadow
  L: '#d6dce6', // vintage lab coat
  l: '#aeb9cc', // lab coat shadow
  K: '#2e3442', // dark grey sweater
  k: '#1f232e', // sweater shadow
  t: '#465066', // sweater knit highlight
};

const BASE_TOP: readonly string[] = [
  '........oooo........oooo........',
  '......ooWWWWoo....ooWWWWoo......',
  '....ooWWWWWWWWooooWWWWWWWWoo....',
  '...oWWWWwwWWWWWWWWWWWWwwWWWWo...',
  '..oWWWwwWWWWppppppppWWWWwwWWWo..',
  '.oWWWwWWWWpsssssssssspWWWWwWWWo.',
  '.oWWwWWWWpsSSssssssSSspWWWWwWWo.',
  'oWWwWWWppssssssssssssssppWWWwWWo',
  'oWWgWWWpsssSSssssssSSssspWWWgWWo',
];

const FACE_CALM: readonly string[] = [
  'oWggWWpssBBBBssssssBBBBsspWWggWo',
  'oWggWWpssiiesssssssseiisspWWggWo',
  '.oWgWWpsssSssssssssssSssspWWgWo.',
  '.oWgWWpsssssssSssSssssssspWWgWo.',
  '..oggWpssssssMMMMMMsssssspWggo..',
  '...oWWpsssMMMMMMMMMMMMssspWWo...',
  '....ooossMMmmmmmmmmmMMMssooo....',
  '......ossssssSSSSSSsssssso......',
  '.......oSSssssssssssssSSo.......',
];

const FACE_MANIC: readonly string[] = [
  'oWggWWpsBBBBssssssssBBBBspWWggWo',
  'oWggWWpsiceissssssssieicspWWggWo',
  'oWggWWpsiiiesSSssSSseiiispWWggWo',
  '.oWgWWpsssssssSssSssssssspWWgWo.',
  '..oggWpsssssMMMMMMMMssssspWggo..',
  '...oWWpsssMMMMMMMMMMMMssspWWo...',
  '....ooossMMmmoooooomMMMssooo....',
  '......ossssssSSSSSSsssssso......',
  '.......oSSssssssssssssSSo.......',
];

const FACE_WEARY: readonly string[] = [
  'oWggWWpsssBBBBssssBBBBssspWWggWo',
  'oWggWWpssSSSSssssssSSSSsspWWggWo',
  '.oWgWWpsssBesssssssseBssspWWgWo.',
  '.oWgWWpsssssssSssSssssssspWWgWo.',
  '..oggWpssssssMMMMMMsssssspWggo..',
  '...oWWpsssMMMMMMMMMMMMssspWWo...',
  '....ooossMMmmmmmmmmmMMMssooo....',
  '......ossssSSSSSSSSSSsssso......',
  '.......oSSssssssssssssSSo.......',
];

const BASE_TORSO: readonly string[] = [
  '........ooSSssssssssSSoo........',
  '......ooLLooSSSSSSSSooLLoo......',
  '.....oLLLLLoKKKKKKKKoLLLLLo.....',
  '....oLLLLLLoKKtkkktKoLLLLLLo....',
  '...oLLLLLlLoKKKKKKKKoLlLLLLLo...',
  '..oLLLLLLlLoKKkkkkkKoLlLLLLLLo..',
  '..oLLLLLLlLoKKtkkktKoLlLLLLLLo..',
  '.oLLLLLLllLoKKKKKKKKoLllLLLLLLo.',
  '.oLLLLLLllLoKKkkkkkKoLllLLLLLLo.',
  '.oLLLLLLllLoKKtkkktKoLllLLLLLLo.',
  '.oLLLLLLllLoKKKKKKKKoLllLLLLLLo.',
  '.oLLLLLLllLoKKkkkkkKoLllLLLLLLo.',
  '.oLLLLLLllLoKKKKKKKKoLllLLLLLLo.',
  '.oLLLLLLllLoKKKKKKKKoLllLLLLLLo.',
  '.oLLLLLLllLoKKKKKKKKoLllLLLLLLo.',
  '.oooooooooooooooooooooooooooooo.',
];

function getFaceRows(expression: CharacterExpression): readonly string[] {
  switch (expression) {
    case 'manic':
    case 'determined':
      return FACE_MANIC;
    case 'weary':
    case 'worried':
      return FACE_WEARY;
    case 'calm':
    case 'neutral':
    case 'default':
    default:
      return FACE_CALM;
  }
}

export const EinsteinSprite: React.FC<CharacterSpriteProps> = ({
  expression = 'calm',
  flip = false,
  className,
}) => {
  const rows = [...BASE_TOP, ...getFaceRows(expression), ...BASE_TORSO];

  return (
    <PixelSvg width={32} height={34} flip={flip} className={className} label="Albert Einstein">
      {renderPixelRows(rows, PALETTE)}
    </PixelSvg>
  );
};
