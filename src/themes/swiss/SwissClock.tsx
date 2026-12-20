import { ClockProps } from '../types';
import { ClockDigits, NextLevelText, TimeRail, pad } from '../ledger/LedgerClock';

/** Poster layout: giant clock on the left, blinds stacked as big numbers on the right. */
export function SwissClock({ timeLeft, currentLevel, nextLevel, currentLevelIndex, totalLevels, isRunning, onTimeChange }: ClockProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 60 && timeLeft > 0;
  const total = currentLevel.duration * 60;

  let status: { text: string; color: string };
  if (currentLevel.isBreak) status = { text: isRunning ? 'On break' : 'Break · paused', color: 'var(--color-felt)' };
  else if (isRunning) status = { text: 'Running', color: 'var(--color-signal)' };
  else status = { text: 'Paused', color: 'var(--color-muted)' };

  return (
    <div className="swiss-grid w-full">
      <div className="swiss-main">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="label mb-1">{pad(currentLevelIndex + 1)} / {pad(totalLevels)}</div>
            <div className="swiss-level truncate">{currentLevel.label}</div>
          </div>
          <div className="label flex items-center gap-2 whitespace-nowrap pt-1" style={{ color: status.color }}>
            <span className={`inline-block w-3 h-3 rounded-full ${isRunning ? 'live-dot' : ''}`} style={{ background: 'currentColor' }} />
            <span>{status.text}</span>
          </div>
        </div>

        <div className={`clock whitespace-nowrap ${isWarning ? 'text-signal' : 'text-paper'}`} aria-live="off">
          <ClockDigits value={`${pad(minutes)}:${pad(seconds)}`} />
        </div>

        <div className="mt-3">
          <TimeRail timeLeft={timeLeft} total={total} isWarning={isWarning} onTimeChange={onTimeChange} />
        </div>
      </div>

      <div className="swiss-side">
        {currentLevel.isBreak ? (
          <div>
            <div className="label mb-1">Break</div>
            <div className="blinds swiss-break">Break time</div>
          </div>
        ) : (
          <div className="blinds swiss-lines">
            <div className="swiss-line"><span className="label">Small</span><span className="swiss-num">{currentLevel.smallBlind.toLocaleString()}</span></div>
            <div className="swiss-line"><span className="label">Big</span><span className="swiss-num">{currentLevel.bigBlind.toLocaleString()}</span></div>
            <div className="swiss-line">
              <span className="label">Ante</span>
              <span className={`swiss-num ${currentLevel.ante ? '' : 'swiss-none'}`}>{currentLevel.ante ? currentLevel.ante.toLocaleString() : 'None'}</span>
            </div>
          </div>
        )}
        {nextLevel && (
          <div className="swiss-next">
            <div className="label mb-1">Up next</div>
            <NextLevelText level={nextLevel} />
          </div>
        )}
      </div>
    </div>
  );
}
