import { useState } from "react";
import { getRandomCollectible } from "../data/collectibles";

export default function SurpriseBox({ completedTodos, onOpenSurprise, collectedItems, onShowMissing, onClose }) {
  const [openingId, setOpeningId] = useState(null);

  function handleClick(todo) {
    if (openingId) return; // Prevent multiple clicks
    
    setOpeningId(todo.id);
    
    // Get random collectible
    const collectible = getRandomCollectible();
    
    // Small delay for animation
    setTimeout(() => {
      onOpenSurprise(todo.id, collectible);
      setOpeningId(null);
    }, 300);
  }

  // Group collected items by id
  const groupedItems = {};
  collectedItems.forEach(item => {
    if (!groupedItems[item.collectibleId]) {
      groupedItems[item.collectibleId] = {
        ...item,
        count: 0
      };
    }
    groupedItems[item.collectibleId].count++;
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content surprise-box-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <div className="surprise-box-header">
          <h2>🎁 Surprise Box</h2>
          <button className="missing-button" onClick={onShowMissing}>
            Show Missing Items
          </button>
        </div>
      
      {completedTodos.length === 0 ? (
        <p className="empty-message">Complete tasks to add them to the surprise box!</p>
      ) : (
        <div className="completed-todos-grid">
          {completedTodos.map(todo => (
            <div
              key={todo.id}
              className={`completed-todo-item ${openingId === todo.id ? 'opening' : ''}`}
              onClick={() => handleClick(todo)}
            >
              <div className="todo-box">
                <div className="box-icon">📦</div>
                <div className="todo-name">{todo.title}</div>
                <div className="click-hint">Click to open!</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {Object.keys(groupedItems).length > 0 && (
        <div className="collected-items-section">
          <h3>Your Collection</h3>
          <div className="collected-items-grid">
            {Object.values(groupedItems).map(item => (
              <div key={item.collectibleId} className="collected-item">
                <div className="item-emoji">{item.emoji}</div>
                <div className="item-name">{item.name}</div>
                <div className="item-count">×{item.count}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

