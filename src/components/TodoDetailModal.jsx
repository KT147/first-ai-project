export default function TodoDetailModal({ todo, onClose }) {
  if (!todo) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content todo-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <div className="todo-detail-header">
          <span className="plant-icon-large">🌱</span>
          <h2>{todo.title}</h2>
        </div>
        <div className="todo-detail-body">
          <div className="detail-section">
            <strong>Growth Stage:</strong>
            <span className="growth-badge">
              {todo.growth <= 2 ? "🌱 Seedling" : 
               todo.growth <= 4 ? "🌿 Growing" : 
               todo.growth <= 6 ? "🌳 Mature" : "🌸 Flowering"}
            </span>
          </div>
          <div className="detail-section">
            <strong>Growth Progress:</strong>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${Math.min((todo.growth || 1) / 8 * 100, 100)}%` }}
              ></div>
            </div>
            <span className="progress-text">{Math.round((todo.growth || 1) / 8 * 100)}%</span>
          </div>
          {todo.description && (
            <div className="detail-section">
              <strong>Description:</strong>
              <p>{todo.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}




