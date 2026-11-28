import { useEffect, useLayoutEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';
// Every first-time visitor sees the light theme, regardless of their OS setting.
// The navbar toggle switches to dark, and that choice is remembered in localStorage.
const DEFAULT_THEME = 'light';

function storedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function preferredTheme() {
  return storedTheme() || DEFAULT_THEME;
}

export default function useTheme(isAdmin) {
  const [theme, setTheme] = useState(preferredTheme);

  useLayoutEffect(() => {
    const pageTheme = isAdmin ? 'dark' : theme;
    document.documentElement.dataset.theme = pageTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', pageTheme === 'dark' ? '#141414' : '#f7f6f0'
    );
  }, [theme, isAdmin]);

  // Keep other open tabs in sync when the theme is toggled in one of them.
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) setTheme(preferredTheme());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // The current session still works in browsers that disallow storage.
    }
  }

  return { theme, toggleTheme };
}
