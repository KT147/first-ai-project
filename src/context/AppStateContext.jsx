// AppStateContext.jsx
import React, { createContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export const AppStateContext = createContext();

export const AppStateProvider = ({ children }) => {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [plants, setPlants] = useLocalStorage('plants', []); // Ensure it's initialized as an empty array
  const [collectibles, setCollectibles] = useLocalStorage('collectibles', []);

  return (
    <AppStateContext.Provider value={{ todos, setTodos, plants, setPlants, collectibles, setCollectibles }}>
      {children}
    </AppStateContext.Provider>
  );
};