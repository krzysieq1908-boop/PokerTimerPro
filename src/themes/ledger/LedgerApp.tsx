import { Maximize2, Minimize2, Menu, X, Coffee } from 'lucide-react';
import { ThemeViewProps } from '../types';
import { THEMES } from '../../theme';
import { LedgerClock } from './LedgerClock';
import { LedgerControls } from './LedgerControls';
import { LedgerStats } from './LedgerStats';
import { LedgerStructure } from './LedgerStructure';
import { LedgerSettingsModal } from './LedgerSettingsModal';

export function ThemeSwitch({ theme, setTheme }: Pick<ThemeViewProps, 'theme' | 'setTheme'>) {
  return (
    <div className="flex border border-rule" role="radiogroup" aria-label="Appearance">
      {THEMES.map(t => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          onClick={() => setTheme(t.id)}
          className={`px-2.5 h-8 font-plexmono text-[11px] uppercase tracking-[0.12em] transition-colors ${
            theme === t.id ? 'bg-paper text-ink' : 'text-muted hover:text-paper'
          }`}
          title={`Appearance: ${t.label}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function LedgerApp({
  timer,
  tournamentStats,
  onStatsUpdate,
  onSaveStats,
  isFullScreen,
  toggleFullScreen,
  showSidebar,
  setShowSidebar,
  showSettings,
  setShowSettings,
  theme,
  setTheme,
}: ThemeViewProps) {
  const {
    currentLevel,
    nextLevel,
    currentLevelIndex,
    timeLeft,
    isRunning,
    levels,
    toggleTimer,
    resetTimer,
    skipLevel,
    prevLevel,
    adjustTime,
    setTime,
    setAllLevels,
    isLevelChangeAnimating,
  } = timer;

  return (
    <div className={`ledger h-[100dvh] flex flex-col ${isFullScreen ? 'is-fullscreen' : ''}`}>
      {/* Level change flash */}
      {isLevelChangeAnimating && (
        <div className="level-flash fixed inset-0 z-[200] pointer-events-none border-[10px] border-signal bg-signal/15" />
      )}

      {/* Header */}
      <header
        className={`h-14 shrink-0 px-4 sm:px-6 flex items-center justify-between border-b border-rule bg-ink z-50 transition-opacity duration-300 ${
          isFullScreen && !showSidebar ? 'absolute top-0 left-0 right-0 opacity-0 hover:opacity-100 has-[:focus-visible]:opacity-100' : ''
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 bg-signal" aria-hidden />
          <h1 className="font-plexmono font-semibold text-[12px] sm:text-[13px] uppercase tracking-[0.16em] sm:tracking-[0.22em] whitespace-nowrap">
            Poker Timer<span className="hidden sm:inline text-muted"> Pro</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitch theme={theme} setTheme={setTheme} />
          <button
            onClick={toggleFullScreen}
            className="btn w-8 h-8 flex items-center justify-center !border-transparent hover:!border-rule"
            title={isFullScreen ? 'Exit Full Screen' : 'Enter Full Screen'}
          >
            {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="btn w-8 h-8 flex items-center justify-center lg:hidden !border-transparent hover:!border-rule"
            title="Tournament structure"
          >
            <Menu size={16} />
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Clock column */}
        <div className={`flex-1 min-w-0 min-h-0 overflow-y-auto scrollbar`}>
          <div className={`mx-auto w-full flex flex-col ${isFullScreen ? 'max-lg:landscape:grid max-lg:landscape:grid-cols-[3fr_2fr] max-lg:landscape:gap-8 max-lg:landscape:items-center min-h-full justify-center max-w-[1400px] px-5 sm:px-10 py-4' : 'max-w-[1100px] px-4 sm:px-8 pt-5 sm:pt-8'}`}>
            <LedgerClock
              timeLeft={timeLeft}
              currentLevel={currentLevel}
              nextLevel={nextLevel}
              currentLevelIndex={currentLevelIndex}
              totalLevels={levels.length}
              isRunning={isRunning}
              isFullScreen={isFullScreen}
              onTimeChange={setTime}
            />
            <div className={isFullScreen ? 'mt-5 max-lg:landscape:mt-0' : 'mt-6'}>
              <LedgerControls
                isRunning={isRunning}
                onToggle={toggleTimer}
                onReset={resetTimer}
                onNext={skipLevel}
                onPrev={prevLevel}
                onAdjustTime={adjustTime}
              />
            </div>
            <div className={`${isFullScreen ? 'hidden lg:block mt-5' : 'mt-10 mb-8'}`}>
              <LedgerStats stats={tournamentStats} onUpdate={onStatsUpdate} compact={isFullScreen} />
            </div>
          </div>
        </div>

        {/* Structure sidebar */}
        <aside
          className={`fixed inset-y-0 right-0 w-[19rem] sm:w-80 bg-ink-2 border-l border-rule z-40 flex flex-col transform transition-transform duration-300 ease-out
            lg:static lg:transform-none lg:w-[22rem] lg:bg-ink
            pt-14 ${isFullScreen ? '' : 'lg:pt-0'}
            ${showSidebar ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}
        >
          <div className="flex items-center justify-between h-14 shrink-0 px-4 border-b border-rule">
            <h2 className="label !text-paper">Structure</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowSettings(true)} className="btn h-8 px-3" title="Edit structure & tournament settings">
                Edit
              </button>
              <button
                onClick={() => setShowSidebar(false)}
                className="btn w-8 h-8 flex items-center justify-center lg:hidden"
                title="Close"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 pt-3">
            <LedgerStructure levels={levels} currentLevelIndex={currentLevelIndex} />
          </div>

          <a
            href="https://buymeacoffee.com/pokertimerpro"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-3 px-4 py-4 border-t border-rule group hover:bg-ink-3 transition-colors"
            title="Buy me a coffee"
          >
            <span className="w-9 h-9 flex items-center justify-center bg-paper text-ink">
              <Coffee size={18} strokeWidth={2.25} />
            </span>
            <span className="flex flex-col">
              <span className="font-plexmono text-xs uppercase tracking-[0.12em] text-paper group-hover:text-signal transition-colors">Buy me a coffee</span>
              <span className="text-xs text-faint">Enjoying the app? Support it.</span>
            </span>
          </a>
        </aside>
      </main>

      {/* Mobile drawer overlay */}
      {showSidebar && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setShowSidebar(false)} />
      )}

      <LedgerSettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        levels={levels}
        onSave={setAllLevels}
        tournamentStats={tournamentStats}
        onSaveStats={onSaveStats}
      />
    </div>
  );
}
