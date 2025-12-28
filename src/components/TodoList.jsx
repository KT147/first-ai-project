// TodoList.jsx
import { useContext, useState } from 'react';
import { AppStateContext } from '../context/AppStateContext';
import Button from './Button';

const TodoList = () => {
  const { todos, setTodos } = useContext(AppStateContext);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo) {
      setTodos([...todos, { text: newTodo, completed: false }]);
      setNewTodo('');
    }
  };

  return (
    <div>
      <input 
        type="text" 
        value={newTodo} 
        onChange={(e) => setNewTodo(e.target.value)} 
      />
      <Button onClick={addTodo}>Add Todo</Button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;