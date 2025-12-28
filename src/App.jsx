// App.jsx
import GardenCanvas from './canvas/GardenCanvas';
import TodoList from './components/TodoList';
import { AppStateProvider } from './context/AppStateContext';

const App = () => {
  return (
    <AppStateProvider>
      <div className="app">
        <h1>Productivity Garden</h1>
        <TodoList />
        <GardenCanvas />
      </div>
    </AppStateProvider>
  );
};

export default App;