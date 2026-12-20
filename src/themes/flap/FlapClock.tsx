import React from 'react';
import { ClockProps } from '../types';
import { NextLevelText, TimeRail, pad } from '../ledger/LedgerClock';

/** One split-flap character card. The glyph is keyed so it "flips" whenever it changes. */
const Card: React.FC<{ ch: string }> = ({ ch }) => {
  return (
    <span className="flap-card" aria-hidden>
      <span key={ch} className="flap-glyph">{ch}</span>
    </span>
  );
};

/** A string rendered as flap cards. Punctuation sits between cards without one. */
export function FlapText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`flap-text ${className}`} aria-label={text} role="img">
      {text.split('').map((ch, i) => {
        if (ch === ' ') return <span key={i} className="flap-gap" aria-hidden />;
        if (ch === ',' || ch === '/' || ch === '·' || ch === '—') return <span key={i} className="flap-sep" aria-hidden>{ch}</span>;
        return <Card key={i} ch={ch} />;
      })}
    </span>
  );
}

export function FlapClock({ timeLeft, currentLevel, nextLevel, currentLevelIndex, totalLevels, isRunning, onTimeChange }: ClockProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 60 && timeLeft > 0;
  const total = currentLevel.duration * 60;

  let status: { text: string; color: string };
  if (currentLevel.isBreak) status = { text: isRunning ? 'On break' : 'Break · paused', color: 'var(--color-felt)' };
  else if (isRunning) status = { text: 'Running', color: 'var(--color-paper)' };
  else status = { text: 'Paused', color: 'var(--color-muted)' };

  return (
    <div className="flap-col w-full">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-rule">
        <div className="flex items-baseline gap-3 min-w-0">
          <span className="font-display font-semibold text-2xl sm:text-3xl uppercase tracking-[0.08em] truncate">{currentLevel.label}</span>
          <span className="label whitespace-nowrap !text-faint">{pad(currentLevelIndex + 1)} / {pad(totalLevels)}</span>
        </div>
        <div className="label flex items-center gap-2 whitespace-nowrap" style={{ color: status.color }}>
          <span className={`inline-block w-2.5 h-2.5 ${isRunning ? 'live-dot' : ''}`} style={{ background: 'currentColor' }} />
          <span>{status.text}</span>
        </div>
      </div>

      <div
        className={`clock flap-clock mt-5 ${isWarning ? 'is-warning' : ''}`}
        aria-label={`${pad(minutes)}:${pad(seconds)}`}
      >
        <Card ch={pad(minutes)[0]} />
        <Card ch={pad(minutes)[1]} />
        <span className="flap-colon" aria-hidden>:</span>
        <Card ch={pad(seconds)[0]} />
        <Card ch={pad(seconds)[1]} />
      </div>

      <div className="mt-5">
        <TimeRail timeLeft={timeLeft} total={total} isWarning={isWarning} onTimeChange={onTimeChange} />
      </div>

      <div className="mt-5 grid gap-x-8 gap-y-4 grid-cols-1 sm:grid-cols-[auto_auto_1fr] items-end border-t border-rule pt-4">
        {currentLevel.isBreak ? (
          <div className="sm:col-span-2">
            <div className="label mb-2">Break</div>
            <div className="blinds"><FlapText text="BREAK TIME" /></div>
          </div>
        ) : (
          <>
            <div>
              <div className="label mb-2">Blinds</div>
              <div className="blinds">
                <FlapText text={`${currentLevel.smallBlind.toLocaleString()} / ${currentLevel.bigBlind.toLocaleString()}`} />
              </div>
            </div>
            <div>
              <div className="label mb-2">Ante</div>
              {currentLevel.ante ? (
                <div className="blinds"><FlapText text={currentLevel.ante.toLocaleString()} /></div>
              ) : (
                <div className="font-display text-2xl text-faint tracking-[0.12em] uppercase pb-1">None</div>
              )}
            </div>
          </>
        )}
        {nextLevel && (
          <div className="sm:text-right sm:justify-self-end">
            <div className="label mb-2">Up next</div>
            <NextLevelText level={nextLevel} />
          </div>
        )}
      </div>
    </div>
  );
}
