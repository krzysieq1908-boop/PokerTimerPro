import { useEffect, useState } from 'react';

export type ThemeId = 'ledger' | 'classic';

export const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'ledger', label: 'Ledger' },
  { id: 'classic', label: 'Classic' },
];

const STORAGE_KEY = 'pokertimerpro:theme';

function readStoredTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'ledger' || stored === 'classic') return stored;
  } catch {
    // localStorage unavailable (private mode etc.)
  }
  return 'ledger';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeId>(readStoredTheme);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return { theme, setTheme };
}
