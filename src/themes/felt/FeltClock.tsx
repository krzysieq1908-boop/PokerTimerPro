import { ClockProps } from '../types';
import { ClockDigits, NextLevelText, TimeRail, pad } from '../ledger/LedgerClock';

/** The clock sits on an oval "table" with a brass double rule, like the rail of a poker table. */
export function FeltClock({ timeLeft, currentLevel, nextLevel, currentLevelIndex, totalLevels, isRunning, onTimeChange }: ClockProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 60 && timeLeft > 0;
  const total = currentLevel.duration * 60;

  let status: string;
  if (currentLevel.isBreak) status = isRunning ? 'On break' : 'Break · paused';
  else status = isRunning ? 'Running' : 'Paused';

  return (
    <div className="felt-wrap w-full">
      <div className="felt-table">
        <div className="felt-inner">
          <div className="felt-top">
            <span className="felt-level">{currentLevel.label}</span>
            <span className="label !text-faint">
              {pad(currentLevelIndex + 1)} / {pad(totalLevels)} · <span className={isRunning ? 'live-dot' : ''}>{status}</span>
            </span>
          </div>

          <div className={`clock ${isWarning ? 'text-signal' : 'text-paper'}`} aria-live="off">
            <ClockDigits value={`${pad(minutes)}:${pad(seconds)}`} />
          </div>

          <div className="felt-rail">
            <TimeRail timeLeft={timeLeft} total={total} isWarning={isWarning} onTimeChange={onTimeChange} />
          </div>

          {currentLevel.isBreak ? (
            <div className="blinds felt-blinds felt-break text-felt">Break time</div>
          ) : (
            <div className="felt-blindrow">
              <div className="blinds felt-blinds">
                {currentLevel.smallBlind.toLocaleString()}
                <span className="felt-slash">/</span>
                {currentLevel.bigBlind.toLocaleString()}
              </div>
              {currentLevel.ante ? (
                <div className="felt-ante">
                  <span className="label !text-felt">Ante</span>
                  <span className="felt-ante-num">{currentLevel.ante.toLocaleString()}</span>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {nextLevel && (
        <div className="felt-next">
          <span className="label">Up next</span>
          <NextLevelText level={nextLevel} />
        </div>
      )}
    </div>
  );
}
