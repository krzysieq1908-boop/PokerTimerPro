import { usePokerTimer } from '../hooks/usePokerTimer';
import { BlindLevel, TournamentConfig } from '../types';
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


/** Props every theme's big clock receives. */
export interface ClockProps {
  timeLeft: number;
  currentLevel: BlindLevel;
  nextLevel?: BlindLevel;
  currentLevelIndex: number;
  totalLevels: number;
  isRunning: boolean;
  isFullScreen: boolean;
  onTimeChange: (seconds: number) => void;
}

/** Props every theme's structure panel (list of levels, Edit button, support link) receives. */
export interface StructureProps {
  levels: BlindLevel[];
  currentLevelIndex: number;
  onEdit: () => void;
  /** only set when the panel is shown as a mobile drawer */
  onClose?: () => void;
}
