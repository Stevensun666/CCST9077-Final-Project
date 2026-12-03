import type { ItemMetadata } from '../types/story';
import { ItemIcon } from '../assets/pixel';
import { CinematicModal } from './CinematicModal';

export function ItemAcquiredModal({ item, onContinue }: { item: ItemMetadata; onContinue: () => void }) {
  return <CinematicModal titleId="item-acquired-title" onContinue={onContinue} className="reward-cinematic">
    <span className="cinematic-eyebrow">ITEM ACQUIRED</span>
    <div className="reward-aura"><ItemIcon itemId={item.id} size={160} /></div>
    <h2 id="item-acquired-title">{item.name}</h2>
    <p className="reward-description">{item.description}</p>
    <p className="reward-effect">{item.effectSummary}</p>
    <p className="cinematic-caption">Added to your inventory</p>
  </CinematicModal>;
}
