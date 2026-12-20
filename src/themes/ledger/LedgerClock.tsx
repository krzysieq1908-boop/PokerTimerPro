import React, { useRef, useState } from 'react';
import { BlindLevel } from '../../types';

interface LedgerClockProps {
  timeLeft: number;
  currentLevel: BlindLevel;
  nextLevel?: BlindLevel;
  currentLevelIndex: number;
  totalLevels: number;
  isRunning: boolean;
  isFullScreen: boolean;
  onTimeChange: (seconds: number) => void;
}

export const pad = (n: number) => n.toString().padStart(2, '0');

export function ClockDigits({ value }: { value: string }) {
  return (
    <>
      {value.split('').map((ch, i) =>
        ch === ':' ? (
          <span key={i} className="c">:</span>
        ) : (
          <span key={i} className="d">{ch}</span>
        )
      )}
    </>
  );
}

/**
 * Linear "time rail": the filled part is the time left in the level.
 * Press or drag anywhere on it to set the remaining time
 * (same job as the draggable handle on the classic ring).
 */
export function TimeRail({ timeLeft, total, isWarning, onTimeChange }: { timeLeft: number; total: number; isWarning: boolean; onTimeChange: (s: number) => void }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const safeTotal = total || 1;
  const pct = Math.min(1, Math.max(0, timeLeft / safeTotal));

  const setFromX = (clientX: number) => {
    const rect = railRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onTimeChange(Math.round(p * safeTotal));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setFromX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging) setFromX(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const minutes = Math.round(safeTotal / 60);
  const tickEvery = minutes > 60 ? 10 : minutes > 30 ? 5 : 1;
  const ticks: number[] = [];
  for (let m = tickEvery; m < minutes; m += tickEvery) ticks.push(m);

  const accent = isWarning ? 'var(--color-signal)' : 'var(--color-paper)';

  return (
    <div className="w-full select-none">
      <div
        ref={railRef}
        role="slider"
        aria-label="Time left in level"
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={timeLeft}
        aria-valuetext={`${Math.floor(timeLeft / 60)} minutes ${timeLeft % 60} seconds`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative h-9 cursor-ew-resize touch-none"
      >
        {/* baseline */}
        <div className="absolute left-0 right-0 bottom-0 h-px bg-rule" />
        {/* minute ticks */}
        {ticks.map(m => (
          <div
            key={m}
            className="absolute bottom-0 w-px bg-rule"
            style={{ left: `${(m * 60 / safeTotal) * 100}%`, height: m % 5 === 0 ? 12 : 6 }}
          />
        ))}
        {/* remaining */}
        <div
          className="absolute left-0 bottom-0 h-[5px]"
          style={{ width: `${pct * 100}%`, background: accent }}
        />
        {/* thumb */}
        <div
          className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
          style={{ left: `${pct * 100}%` }}
        >
          <div className={`w-[3px] ${dragging ? 'h-9' : 'h-7'} transition-[height] duration-100`} style={{ background: accent }} />
        </div>
      </div>
      <div className="flex justify-between mt-2 label !text-faint !tracking-[0.08em]">
        <span>0:00</span>
        <span>{Math.floor(safeTotal / 60)}:{pad(safeTotal % 60)}</span>
      </div>
    </div>
  );
}

export function NextLevelText({ level }: { level: BlindLevel }) {
  if (level.isBreak) {
    return <span className="font-plexmono text-felt text-base sm:text-lg">Break ({level.duration}m)</span>;
  }
  return (
    <span className="font-plexmono text-paper text-base sm:text-lg">
      {level.smallBlind.toLocaleString()} / {level.bigBlind.toLocaleString()}
      {level.ante ? <span className="text-muted"> · ante {level.ante.toLocaleString()}</span> : null}
      <span className="text-faint"> · {level.duration}m</span>
    </span>
  );
}

export function LedgerClock({ timeLeft, currentLevel, nextLevel, currentLevelIndex, totalLevels, isRunning, isFullScreen, onTimeChange }: LedgerClockProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 60 && timeLeft > 0;
  const total = currentLevel.duration * 60;

  let status: { text: string; color: string; dot: boolean };
  if (currentLevel.isBreak) status = { text: isRunning ? 'On break' : 'Break · paused', color: 'var(--color-felt)', dot: isRunning };
  else if (isRunning) status = { text: 'Running', color: 'var(--color-signal)', dot: true };
  else status = { text: 'Paused', color: 'var(--color-muted)', dot: false };

  return (
    <div className="clock-col w-full">
      {/* Level line */}
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-rule">
        <div className="flex items-baseline gap-3 min-w-0">
          <span className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wide truncate">
            {currentLevel.label}
          </span>
          <span className="label !text-faint whitespace-nowrap">
            {pad(currentLevelIndex + 1)} / {pad(totalLevels)}
          </span>
        </div>
        <div className="label flex items-center gap-2 whitespace-nowrap" style={{ color: status.color }}>
          <span className={`inline-block w-2 h-2 ${status.dot ? 'live-dot' : ''}`} style={{ background: 'currentColor' }} />
          <span>{status.text}</span>
        </div>
      </div>

      {/* Clock */}
      <div
        className={`clock tabular-nums whitespace-nowrap mt-4 sm:mt-6 transition-colors duration-300 ${isWarning ? 'text-signal' : 'text-paper'}`}
        aria-live="off"
      >
        <ClockDigits value={`${pad(minutes)}:${pad(seconds)}`} />
      </div>

      <div className="mt-3 sm:mt-5">
        <TimeRail timeLeft={timeLeft} total={total} isWarning={isWarning} onTimeChange={onTimeChange} />
      </div>

      {/* Blinds, ante and (on wide screens) what's next */}
      <div className={`grid gap-6 lg:gap-10 border-t border-rule pt-4 ${isFullScreen ? 'mt-4' : 'mt-5 sm:mt-6'} ${currentLevel.isBreak ? 'grid-cols-1 lg:grid-cols-[1fr_auto]' : 'grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_auto]'}`}>
        {currentLevel.isBreak ? (
          <div>
            <div className="label mb-2">Break</div>
            <div className="blinds text-felt uppercase">Break time</div>
          </div>
        ) : (
          <>
            <div className="min-w-0">
              <div className="label mb-2">Blinds</div>
              <div className="blinds whitespace-nowrap">
                {currentLevel.smallBlind.toLocaleString()}
                <span className="text-faint font-medium px-[0.12em]">/</span>
                {currentLevel.bigBlind.toLocaleString()}
              </div>
            </div>
            <div className="text-right lg:text-left">
              <div className="label mb-2">Ante</div>
              {currentLevel.ante ? (
                <div className="blinds text-paper">{currentLevel.ante.toLocaleString()}</div>
              ) : (
                <div className="font-plexmono text-sm text-faint uppercase tracking-[0.12em] pt-2">None</div>
              )}
            </div>
          </>
        )}
        {nextLevel && (
          <div className="hidden lg:block lg:border-l lg:border-rule lg:pl-8 min-w-[11rem]">
            <div className="label mb-2">Up next</div>
            <NextLevelText level={nextLevel} />
          </div>
        )}
      </div>

      {/* Up next (narrow screens) */}
      {nextLevel && (
        <div className="lg:hidden mt-4 flex items-baseline gap-4 border-t border-rule pt-3">
          <span className="label">Up next</span>
          <NextLevelText level={nextLevel} />
        </div>
      )}
    </div>
  );
}
