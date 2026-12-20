import { ComponentType, ReactNode } from 'react';
import { Maximize2, Minimize2, Menu } from 'lucide-react';
import { ClockProps, StructureProps, ThemeViewProps } from '../types';
import { ThemePicker } from '../ThemePicker';
import { LedgerControls } from '../ledger/LedgerControls';
import { LedgerStats } from '../ledger/LedgerStats';
import { LedgerSettingsModal } from '../ledger/LedgerSettingsModal';

export interface SkinConfig {
  /** CSS class that carries the theme's colour tokens, fonts and overrides */
  skin: string;
  /** side: structure in a column on the right (drawer on phones). bottom: a strip under the clock. */
  placement: 'side' | 'bottom';
  brand: ReactNode;
  Clock: ComponentType<ClockProps>;
  Structure: ComponentType<StructureProps>;
}

/**
 * Layout and wiring shared by every non-classic theme. A theme decides the colours (CSS tokens),
 * the clock, the structure panel and where the structure goes; everything else is identical.
 */
export function SkinShell({ config, ...view }: ThemeViewProps & { config: SkinConfig }) {
  const {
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
  } = view;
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
  const { Clock, Structure } = config;
  const side = config.placement === 'side';

  return (
    <div className={`ledger ${config.skin} h-[100dvh] flex flex-col ${isFullScreen ? 'is-fullscreen' : ''}`}>
      {/* Level change flash */}
      {isLevelChangeAnimating && (
        <div className="level-flash fixed inset-0 z-[200] pointer-events-none border-[10px] border-signal bg-signal/15" />
      )}

      {/* Header */}
      <header
        className={`skin-header h-14 shrink-0 px-4 sm:px-6 flex items-center justify-between z-50 transition-opacity duration-300 ${
          isFullScreen && !showSidebar ? 'absolute top-0 left-0 right-0 opacity-0 hover:opacity-100 has-[:focus-visible]:opacity-100' : ''
        }`}
      >
        {config.brand}
        <div className="flex items-center gap-2">
          <ThemePicker theme={theme} setTheme={setTheme} tone="skin" />
          <button
            onClick={toggleFullScreen}
            className="btn w-8 h-8 flex items-center justify-center !border-transparent hover:!border-rule"
            title={isFullScreen ? 'Exit Full Screen' : 'Enter Full Screen'}
          >
            {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          {side && (
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="btn w-8 h-8 flex items-center justify-center lg:hidden !border-transparent hover:!border-rule"
              title="Tournament structure"
            >
              <Menu size={16} />
            </button>
          )}
        </div>
      </header>

      <main className={`flex-1 min-h-0 flex flex-col ${side ? 'lg:flex-row' : ''}`}>
        {/* Clock column */}
        <div className="flex-1 min-w-0 min-h-0 overflow-y-auto scrollbar">
          <div
            className={`mx-auto w-full flex flex-col ${
              isFullScreen
                ? 'max-lg:landscape:grid max-lg:landscape:grid-cols-[3fr_2fr] max-lg:landscape:gap-8 max-lg:landscape:items-center min-h-full max-w-[1400px] px-5 sm:px-10 py-4 before:flex-1 after:flex-1 max-lg:landscape:before:hidden max-lg:landscape:after:hidden'
                : 'max-w-[1100px] px-4 sm:px-8 pt-5 sm:pt-8'
            }`}
          >
            <Clock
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
            <div className={isFullScreen ? 'hidden lg:block mt-5' : 'mt-10 mb-8'}>
              <LedgerStats stats={tournamentStats} onUpdate={onStatsUpdate} compact={isFullScreen} />
            </div>
          </div>
        </div>

        {/* Structure: column on the right */}
        {side && (
          <aside
            className={`skin-aside fixed inset-y-0 right-0 w-[19rem] sm:w-80 z-40 flex flex-col transform transition-transform duration-300 ease-out bg-ink-2 border-l border-rule
              lg:static lg:transform-none lg:w-[22rem] lg:bg-ink
              pt-14 ${isFullScreen ? '' : 'lg:pt-0'}
              ${showSidebar ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}
          >
            <Structure
              levels={levels}
              currentLevelIndex={currentLevelIndex}
              onEdit={() => setShowSettings(true)}
              onClose={() => setShowSidebar(false)}
            />
          </aside>
        )}

        {/* Structure: strip under the clock */}
        {!side && (
          <section className="skin-strip shrink-0">
            <Structure levels={levels} currentLevelIndex={currentLevelIndex} onEdit={() => setShowSettings(true)} />
          </section>
        )}
      </main>

      {/* Mobile drawer overlay */}
      {side && showSidebar && (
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
