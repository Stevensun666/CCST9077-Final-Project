import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ITEM_IDS } from '../types/story';
import type { ItemId, ItemMetadata, StoryFlags } from '../types/story';

export interface InventoryBarProps {
  items: Record<ItemId, ItemMetadata>;
  flags: Pick<StoryFlags, ItemId>;
  renderItemIcon: (itemId: ItemId, size?: number) => ReactNode;
}

export function InventoryBar({ items, flags, renderItemIcon }: InventoryBarProps) {
  const [selectedItemId, setSelectedItemId] = useState<ItemId | null>(null);

  useEffect(() => {
    if (!selectedItemId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItemId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemId]);

  const selectedItem = selectedItemId ? items[selectedItemId] : null;

  return (
    <>
      <section className="inventory-bar" aria-label="Evidence and items">
        <span className="inventory-bar__label">Key Evidence</span>

        <div className="inventory-bar__slots">
          {ITEM_IDS.map((itemId) => {
            const acquired = Boolean(flags[itemId]);
            const meta = items[itemId];

            if (!acquired) {
              return (
                <div
                  key={itemId}
                  className="inventory-slot inventory-slot--locked"
                  title="Unacquired evidence"
                  aria-label={`${meta.shortLabel}: not yet acquired`}
                >
                  <span className="inventory-slot__silhouette" aria-hidden="true">
                    ?
                  </span>
                  <span>Unacquired</span>
                </div>
              );
            }

            return (
              <button
                key={itemId}
                type="button"
                className="inventory-slot inventory-slot--acquired"
                onClick={() => setSelectedItemId(itemId)}
                title={`Inspect ${meta.name}`}
              >
                <span className="inventory-slot__icon">{renderItemIcon(itemId, 20)}</span>
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {selectedItem && (
        <div
          className="vn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItemId(null);
          }}
        >
          <div className="vn-modal vn-modal--sm">
            <div className="vn-modal__header">
              <div className="item-detail-head">
                <div className="item-detail-icon">{renderItemIcon(selectedItem.id, 32)}</div>
                <div>
                  <h2 id="item-detail-title" className="vn-modal__title">
                    {selectedItem.name}
                  </h2>
                  <p className="vn-modal__subtitle">Found in: {selectedItem.chapterFound}</p>
                </div>
              </div>
              <button
                type="button"
                className="retro-btn retro-btn--sm"
                onClick={() => setSelectedItemId(null)}
              >
                Close
              </button>
            </div>

            <div className="vn-modal__body">
              <p style={{ margin: 0 }}>{selectedItem.description}</p>
              <div className="item-detail-effect">
                <strong>Timeline Effect:</strong> {selectedItem.effectSummary}
              </div>
            </div>

            <div className="vn-modal__footer">
              <button
                type="button"
                className="retro-btn retro-btn--primary"
                onClick={() => setSelectedItemId(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
