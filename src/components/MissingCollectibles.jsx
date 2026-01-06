import { COLLECTIBLES } from "../data/collectibles";

export default function MissingCollectibles({ collectedItems, onClose }) {
  // Get collected item IDs
  const collectedIds = new Set(
    collectedItems.map(item => item.collectibleId)
  );

  // Find missing items
  const missingItems = COLLECTIBLES.filter(
    item => !collectedIds.has(item.id)
  );

  // Group collected items by rarity
  const collectedByRarity = {
    common: COLLECTIBLES.filter(item => 
      item.rarity === 'common' && collectedIds.has(item.id)
    ).length,
    uncommon: COLLECTIBLES.filter(item => 
      item.rarity === 'uncommon' && collectedIds.has(item.id)
    ).length,
    rare: COLLECTIBLES.filter(item => 
      item.rarity === 'rare' && collectedIds.has(item.id)
    ).length,
    epic: COLLECTIBLES.filter(item => 
      item.rarity === 'epic' && collectedIds.has(item.id)
    ).length,
  };

  const totalByRarity = {
    common: COLLECTIBLES.filter(item => item.rarity === 'common').length,
    uncommon: COLLECTIBLES.filter(item => item.rarity === 'uncommon').length,
    rare: COLLECTIBLES.filter(item => item.rarity === 'rare').length,
    epic: COLLECTIBLES.filter(item => item.rarity === 'epic').length,
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content missing-collectibles-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Missing Collectibles</h2>
        
        <div className="collection-stats">
          <div className="stat-item">
            <span className="stat-label">Total Collected:</span>
            <span className="stat-value">{collectedIds.size} / {COLLECTIBLES.length}</span>
          </div>
          <div className="rarity-stats">
            <div className="rarity-stat">
              <span className="rarity-label common">Common:</span>
              <span>{collectedByRarity.common}/{totalByRarity.common}</span>
            </div>
            <div className="rarity-stat">
              <span className="rarity-label uncommon">Uncommon:</span>
              <span>{collectedByRarity.uncommon}/{totalByRarity.uncommon}</span>
            </div>
            <div className="rarity-stat">
              <span className="rarity-label rare">Rare:</span>
              <span>{collectedByRarity.rare}/{totalByRarity.rare}</span>
            </div>
            <div className="rarity-stat">
              <span className="rarity-label epic">Epic:</span>
              <span>{collectedByRarity.epic}/{totalByRarity.epic}</span>
            </div>
          </div>
        </div>

        {missingItems.length === 0 ? (
          <div className="complete-message">
            <h3>🎉 Congratulations!</h3>
            <p>You've collected all {COLLECTIBLES.length} items!</p>
          </div>
        ) : (
          <>
            <h3>Missing Items ({missingItems.length})</h3>
            <div className="missing-items-grid">
              {missingItems.map(item => (
                <div key={item.id} className="missing-item">
                  <div className="missing-emoji">❓</div>
                  <div className="missing-name">{item.name}</div>
                  <div className={`rarity-badge ${item.rarity}`}>{item.rarity}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}




