import { useState, useEffect, useCallback } from "react";
import TodoList from "./components/TodoList";
import GardenCanvas from "./canvas/GardenCanvas";
import SeedBank from "./components/SeedBank";
import SurpriseBox from "./components/SurpriseBox";
import MissingCollectibles from "./components/MissingCollectibles";
import TodoDetailModal from "./components/TodoDetailModal";
import CollectibleNotification from "./components/CollectibleNotification";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [todosRaw, setTodosRaw] = useLocalStorage("todos", [], 1);
  const [completedTodosRaw, setCompletedTodosRaw] = useLocalStorage("completedTodos", [], 1);
  const [collectedItemsRaw, setCollectedItemsRaw] = useLocalStorage("collectedItems", [], 1);
  const [showSeedBank, setShowSeedBank] = useState(false);
  const [showSurpriseBox, setShowSurpriseBox] = useState(false);
  const [showMissing, setShowMissing] = useState(false);
  const [selectedTodoId, setSelectedTodoId] = useState(null);
  const [lastCollected, setLastCollected] = useState(null);

  // Ensure todos and collectibles are always arrays
  const todos = Array.isArray(todosRaw) ? todosRaw : [];
  const completedTodos = Array.isArray(completedTodosRaw) ? completedTodosRaw : [];
  const collectedItems = Array.isArray(collectedItemsRaw) ? collectedItemsRaw : [];

  const setTodos = useCallback((newTodos) => {
    if (typeof newTodos === 'function') {
      // Handle functional updates - get current value and apply function
      const currentTodos = Array.isArray(todosRaw) ? todosRaw : [];
      const updatedTodos = newTodos(currentTodos);
      const safeTodos = Array.isArray(updatedTodos) ? updatedTodos : [];
      setTodosRaw(safeTodos);
    } else {
      // Handle direct value updates
      const safeTodos = Array.isArray(newTodos) ? newTodos : [];
      setTodosRaw(safeTodos);
    }
  }, [setTodosRaw, todosRaw]);

  const setCompletedTodos = useCallback((newCompletedTodos) => {
    if (typeof newCompletedTodos === 'function') {
      const current = Array.isArray(completedTodosRaw) ? completedTodosRaw : [];
      const updated = newCompletedTodos(current);
      const safe = Array.isArray(updated) ? updated : [];
      setCompletedTodosRaw(safe);
    } else {
      const safe = Array.isArray(newCompletedTodos) ? newCompletedTodos : [];
      setCompletedTodosRaw(safe);
    }
  }, [setCompletedTodosRaw, completedTodosRaw]);

  const setCollectedItems = useCallback((newCollectedItems) => {
    if (typeof newCollectedItems === 'function') {
      const current = Array.isArray(collectedItemsRaw) ? collectedItemsRaw : [];
      const updated = newCollectedItems(current);
      const safe = Array.isArray(updated) ? updated : [];
      setCollectedItemsRaw(safe);
    } else {
      const safe = Array.isArray(newCollectedItems) ? newCollectedItems : [];
      setCollectedItemsRaw(safe);
    }
  }, [setCollectedItemsRaw, collectedItemsRaw]);

  function addTodo(title) {
    const newTodo = {
      id: Date.now(),
      title,
      growth: 1,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setShowSeedBank(false);
  }

  function completeTodo(id) {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    
    // Remove from active todos
    setTodos(todos.filter((t) => t.id !== id));
    
    // Add to completed todos (for surprise box)
    setCompletedTodos([...completedTodos, {
      id: todo.id,
      title: todo.title,
      completedAt: Date.now()
    }]);
  }

  function openSurprise(todoId, collectible) {
    // Remove the completed todo from the box
    setCompletedTodos(completedTodos.filter(t => t.id !== todoId));
    
    // Add the collectible to collection
    const newItem = {
      id: Date.now(),
      collectibleId: collectible.id,
      name: collectible.name,
      emoji: collectible.emoji,
      rarity: collectible.rarity,
      obtainedAt: Date.now()
    };
    setCollectedItems([...collectedItems, newItem]);
    
    // Show notification
    setLastCollected(collectible);
  }

  function removePlant(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  // Auto-increment growth periodically
  useEffect(() => {
    if (todos.length === 0) return; // Don't run if no todos
    
    const interval = setInterval(() => {
      setTodos(currentTodos => {
        if (!Array.isArray(currentTodos) || currentTodos.length === 0) return currentTodos || [];
        return currentTodos.map(todo => ({
          ...todo,
          growth: Math.min((todo.growth || 1) + 0.1, 8)
        }));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [setTodos, todos.length]);

  const plants = todos.map((t) => ({
    id: t.id,
    growth: t.growth ?? 1,
  }));

  const selectedTodo = todos.find(t => t.id === selectedTodoId);

  const maxPlants = 15;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌱 Productivity Garden</h1>
        <nav className="header-nav">
          <button 
            className="nav-button seed-bank-button"
            onClick={() => setShowSeedBank(true)}
            disabled={todos.length >= maxPlants}
          >
            🌱 Seed Bank
          </button>
          <button 
            className="nav-button surprise-box-button"
            onClick={() => setShowSurpriseBox(true)}
          >
            🎁 Surprise Box
            {completedTodos.length > 0 && (
              <span className="badge">{completedTodos.length}</span>
            )}
          </button>
        </nav>
      </header>

      <div className="plant-counter">
        Plants: {todos.length}/{maxPlants}
      </div>

      <div className="garden-container">
        <GardenCanvas 
          plants={plants} 
          todos={todos}
          onPlantClick={setSelectedTodoId}
        />
      </div>

      <div className="main-content">
        <TodoList 
          todos={todos} 
          onComplete={completeTodo}
          onRemove={removePlant}
        />
      </div>

      {showSurpriseBox && (
        <SurpriseBox
          completedTodos={completedTodos}
          onOpenSurprise={openSurprise}
          collectedItems={collectedItems}
          onShowMissing={() => {
            setShowSurpriseBox(false);
            setShowMissing(true);
          }}
          onClose={() => setShowSurpriseBox(false)}
        />
      )}

      {showSeedBank && (
        <SeedBank 
          onClose={() => setShowSeedBank(false)}
          onPlant={addTodo}
        />
      )}

      {showMissing && (
        <MissingCollectibles
          collectedItems={collectedItems}
          onClose={() => setShowMissing(false)}
        />
      )}

      {selectedTodoId && (
        <TodoDetailModal 
          todo={selectedTodo}
          onClose={() => setSelectedTodoId(null)}
        />
      )}

      {lastCollected && (
        <CollectibleNotification
          collectible={lastCollected}
          onClose={() => setLastCollected(null)}
        />
      )}
    </div>
  );
}
