import { useEffect, useLayoutEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function storedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function preferredTheme() {
  return storedTheme() || (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light');
}

export default function useTheme(isAdmin) {
  const [theme, setTheme] = useState(preferredTheme);
  // An explicit choice also survives route changes when browser storage is blocked.
  const [hasPreference, setHasPreference] = useState(() => !!storedTheme());

  useLayoutEffect(() => {
    const pageTheme = isAdmin ? 'dark' : theme;
    document.documentElement.dataset.theme = pageTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', pageTheme === 'dark' ? '#141414' : '#f7f6f0'
    );
  }, [theme, isAdmin]);

  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const handleSystemChange = () => {
      if (!hasPreference) setTheme(media.matches ? 'dark' : 'light');
    };
    const handleStorageChange = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setHasPreference(!!storedTheme());
        setTheme(preferredTheme());
      }
    };
    media.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      media.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [hasPreference]);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    setHasPreference(true);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // The current session still works in browsers that disallow storage.
    }
  }

  return { theme, toggleTheme };
}
