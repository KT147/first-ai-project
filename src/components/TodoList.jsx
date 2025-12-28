import React from "react";

export default function TodoList({ todos, onComplete, onRemove }) {
  return (
    <div className="todo-list">
      <h2>Growing Tasks</h2>
      {todos.length === 0 ? (
        <p className="empty-message">No tasks planted yet. Use the Seed Bank to plant a new task!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span className="todo-title">{todo.title}</span>
              <div className="todo-actions">
                <button 
                  className="complete-button"
                  onClick={() => onComplete(todo.id)}
                >
                  Complete Task
                </button>
                <button 
                  className="remove-button"
                  onClick={() => onRemove(todo.id)}
                >
                  Remove Plant
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
