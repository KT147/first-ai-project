export default function Plantdex({ onClose, collectibles }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content plantdex-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Plantdex</h2>
        {collectibles.length === 0 ? (
          <p className="empty-message">No plants harvested yet. Complete tasks to grow your collection!</p>
        ) : (
          <div className="plantdex-grid">
            {collectibles.map((item) => (
              <div key={item.id} className="plantdex-item">
                <div className="plant-icon">🌱</div>
                <div className="plant-info">
                  <h3>{item.name}</h3>
                  <p>Times Grown: <strong>{item.timesGrown || 1}</strong></p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}




