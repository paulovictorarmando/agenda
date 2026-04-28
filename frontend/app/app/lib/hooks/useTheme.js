'use client';

import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '../config';

export function useTheme() {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize theme from localStorage or system preference
    const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME);

    if (storedTheme) {
      const dark = storedTheme === 'dark';
      setIsDark(dark);
      applyTheme(dark);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
      applyTheme(prefersDark);
    }

    setIsLoading(false);
  }, []);

  const applyTheme = (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const newIsDark = !prev;
      localStorage.setItem(STORAGE_KEYS.THEME, newIsDark ? 'dark' : 'light');
      applyTheme(newIsDark);
      return newIsDark;
    });
  }, []);

  return { isDark, toggleTheme, isLoading };
}
