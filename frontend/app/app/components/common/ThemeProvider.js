'use client';

import { useEffect } from 'react';
import { useTheme } from '@/app/lib/hooks/useTheme';

export default function ThemeProvider({ children }) {
  const { isLoading } = useTheme();

  useEffect(() => {
    // This ensures Tailwind respects the dark mode preference
    if (typeof window !== 'undefined') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  if (isLoading) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
