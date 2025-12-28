import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue, version = 1) {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return { version, data: initialValue };
    }

    const parsed = JSON.parse(raw);
    if (parsed.version !== version) {
      return { version, data: initialValue };
    }

    return parsed;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state.data, (data) => setState({ version, data })];
}
