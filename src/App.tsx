/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { usePokerTimer } from './hooks/usePokerTimer';
import { DEFAULT_LEVELS } from './constants';
import { TournamentConfig } from './types';
import { useTheme } from './theme';
import { ThemeViewProps } from './themes/types';
import { ClassicApp } from './themes/classic/ClassicApp';
import { LedgerApp } from './themes/ledger/LedgerApp';
import { FlapApp } from './themes/flap/FlapApp';
import { SwissApp } from './themes/swiss/SwissApp';
import { FeltApp } from './themes/felt/FeltApp';

const DEFAULT_STATS: TournamentConfig = {
  buyIn: 100,
  startingStack: 10000,
  rebuyCost: 100,
  rebuyStack: 10000,
  addonCost: 50,
  addonStack: 15000,
  totalEntries: 10,
  playersRemaining: 10,
  rebuys: 0,
  addons: 0,
  payouts: "1:50%\n2:30%\n3:20%"
};

export default function App() {
  const timer = usePokerTimer(DEFAULT_LEVELS);
  const { theme, setTheme } = useTheme();

  const [showSidebar, setShowSidebar] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [tournamentStats, setTournamentStats] = useState<TournamentConfig>(DEFAULT_STATS);
  const [isNativeFullScreen, setIsNativeFullScreen] = useState(false);
  const [isSimulatedFullScreen, setIsSimulatedFullScreen] = useState(false);

  const isFullScreen = isNativeFullScreen || isSimulatedFullScreen;

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsNativeFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
  }, []);

  const toggleFullScreen = async () => {
    if (isSimulatedFullScreen) {
      setIsSimulatedFullScreen(false);
      return;
    }

    if (!document.fullscreenElement) {
      try {
        // Try native fullscreen first
        await document.documentElement.requestFullscreen();
      } catch (err) {
        console.log("Native fullscreen not supported, falling back to simulated mode");
        // Fallback for iOS Safari and others
        setIsSimulatedFullScreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    }
  };

  const handleStatsUpdate = (updates: Partial<TournamentConfig>) => {
    setTournamentStats(prev => ({ ...prev, ...updates }));
  };

  const viewProps: ThemeViewProps = {
    timer,
    tournamentStats,
    onStatsUpdate: handleStatsUpdate,
    onSaveStats: setTournamentStats,
    isFullScreen,
    toggleFullScreen,
    showSidebar,
    setShowSidebar,
    showSettings,
    setShowSettings,
    theme,
    setTheme,
  };

  switch (theme) {
    case 'classic':
      return <ClassicApp {...viewProps} />;
    case 'flap':
      return <FlapApp {...viewProps} />;
    case 'swiss':
      return <SwissApp {...viewProps} />;
    case 'felt':
      return <FeltApp {...viewProps} />;
    default:
      return <LedgerApp {...viewProps} />;
  }
}
