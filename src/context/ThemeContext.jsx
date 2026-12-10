import { createContext, useEffect, useReducer } from 'react';
export const ThemeContext = createContext();

const reducer = (theme, action) =>
  action.type === 'toggle' ? (theme === 'light' ? 'dark' : 'light') : theme;

const saved = () => {
  try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
};

export default function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(reducer, undefined, saved);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ }
  }, [theme]);
  return <ThemeContext.Provider value={{ theme, dispatch }}>{children}</ThemeContext.Provider>;
}
