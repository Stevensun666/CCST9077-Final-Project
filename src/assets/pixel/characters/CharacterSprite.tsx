import React from 'react';
import type { CharacterExpression, CharacterId } from '../../../types/story';
import { AliceSprite } from './AliceSprite';
import { EinsteinSprite } from './EinsteinSprite';
import { ClassmateSprite, ProfYangSprite } from './MinorSprites';
import { YouSprite } from './YouSprite';

export interface UnifiedCharacterSpriteProps {
  character: CharacterId;
  expression?: CharacterExpression;
  flip?: boolean;
  className?: string;
}

export const CharacterSprite: React.FC<UnifiedCharacterSpriteProps> = ({
  character,
  expression,
  flip = false,
  className,
}) => {
  switch (character) {
    case 'you':
      return <YouSprite expression={expression} flip={flip} className={className} />;
    case 'einstein':
      return <EinsteinSprite expression={expression} flip={flip} className={className} />;
    case 'alice':
      return <AliceSprite expression={expression} flip={flip} className={className} />;
    case 'prof-yang':
      return <ProfYangSprite expression={expression} flip={flip} className={className} />;
    case 'classmate':
      return <ClassmateSprite expression={expression} flip={flip} className={className} />;
  }
};
