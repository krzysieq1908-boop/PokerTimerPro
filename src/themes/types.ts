import { usePokerTimer } from '../hooks/usePokerTimer';
import { TournamentConfig } from '../types';
import { ThemeId } from '../theme';

/** Everything a theme needs to render the full app. Themes only decide looks. */
export interface ThemeViewProps {
  timer: ReturnType<typeof usePokerTimer>;
  tournamentStats: TournamentConfig;
  onStatsUpdate: (updates: Partial<TournamentConfig>) => void;
  onSaveStats: (stats: TournamentConfig) => void;
  isFullScreen: boolean;
  toggleFullScreen: () => void;
  showSidebar: boolean;
  setShowSidebar: (show: boolean) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}
