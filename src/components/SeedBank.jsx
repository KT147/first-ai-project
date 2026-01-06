import { useState } from "react";

export default function SeedBank({ onClose, onPlant }) {
  const [taskTitle, setTaskTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (taskTitle.trim()) {
      onPlant(taskTitle.trim());
      setTaskTitle("");
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>What task are you planting?</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter task name..."
            autoFocus
            className="task-input"
          />
          <div className="modal-actions">
            <button type="submit" className="primary-button">Plant</button>
            <button type="button" onClick={onClose} className="secondary-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}




