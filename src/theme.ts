import { useEffect, useState } from 'react';

export type ThemeId = 'ledger' | 'classic' | 'flap' | 'swiss' | 'felt';

export interface ThemeInfo {
  id: ThemeId;
  label: string;
  note: string;
  /** background, foreground, accent: shown as a small swatch in the picker */
  swatch: [string, string, string];
}

export const THEMES: ThemeInfo[] = [
  { id: 'ledger', label: 'Ledger', note: 'Printed scoreboard, dark', swatch: ['#13110f', '#ece4d3', '#ff5b35'] },
  { id: 'flap', label: 'Flap', note: 'Departure board, amber', swatch: ['#0b0a08', '#ffb73a', '#ff4d3a'] },
  { id: 'swiss', label: 'Swiss', note: 'Light, poster style', swatch: ['#f4f2ec', '#15130f', '#e2371a'] },
  { id: 'felt', label: 'Felt', note: 'Green baize and brass', swatch: ['#0f3a2b', '#f1e6c9', '#e3c070'] },
  { id: 'classic', label: 'Classic', note: 'The original look', swatch: ['#0a0a0a', '#ffffff', '#6366f1'] },
];

const STORAGE_KEY = 'pokertimerpro:theme';

function readStoredTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (THEMES.some(t => t.id === stored)) return stored as ThemeId;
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
