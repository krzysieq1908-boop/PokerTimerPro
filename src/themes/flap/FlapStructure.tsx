import { Coffee, X } from 'lucide-react';
import { StructureProps } from '../types';

/** Structure rendered like the rows of a departures board, with a status column. */
export function FlapStructure({ levels, currentLevelIndex, onEdit, onClose }: StructureProps) {
  return (
    <>
      <div className="flex items-center justify-between h-14 shrink-0 px-4 border-b border-rule">
        <h2 className="label !text-paper">Level schedule</h2>
        <div className="flex items-center gap-2">
          <button onClick={onEdit} className="btn h-8 px-3" title="Edit structure & tournament settings">Edit</button>
          {onClose && (
            <button onClick={onClose} className="btn w-8 h-8 flex items-center justify-center lg:hidden" title="Close">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flap-board-head grid grid-cols-[2rem_1fr_3.25rem_2.5rem_3.25rem] gap-2 px-4 py-2 border-b border-rule label !text-[11px]">
        <span>#</span>
        <span>Blinds</span>
        <span className="text-right">Ante</span>
        <span className="text-right">Min</span>
        <span className="text-right">Status</span>
      </div>

      <ol className="flex-1 min-h-0 overflow-y-auto scrollbar">
        {levels.map((level, index) => {
          const isCurrent = index === currentLevelIndex;
          const isPast = index < currentLevelIndex;
          return (
            <li
              key={level.id}
              aria-current={isCurrent ? 'step' : undefined}
              className={`flap-row grid grid-cols-[2rem_1fr_3.25rem_2.5rem_3.25rem] gap-2 px-4 py-2.5 items-baseline border-b border-rule/60 text-[17px] font-semibold tabular-nums ${
                isCurrent ? 'bg-paper text-ink' : isPast ? 'text-faint' : 'text-paper'
              }`}
            >
              <span className={isCurrent ? '' : 'text-faint'}>{String(index + 1).padStart(2, '0')}</span>
              {level.isBreak ? (
                <span className={`col-span-2 uppercase tracking-[0.18em] text-[14px] ${isCurrent || isPast ? '' : 'text-felt'}`}>Break</span>
              ) : (
                <>
                  <span>{level.smallBlind.toLocaleString()} / {level.bigBlind.toLocaleString()}</span>
                  <span className="text-right">{level.ante ? level.ante.toLocaleString() : ''}</span>
                </>
              )}
              <span className="text-right">{level.duration}</span>
              <span className="text-right text-[12px] tracking-[0.14em] uppercase">
                {isCurrent ? 'Now' : isPast ? 'Done' : ''}
              </span>
            </li>
          );
        })}
      </ol>

      <a
        href="https://buymeacoffee.com/pokertimerpro"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 flex items-center gap-3 px-4 py-4 border-t border-rule group hover:bg-ink-3 transition-colors"
        title="Buy me a coffee"
      >
        <span className="w-9 h-9 flex items-center justify-center bg-paper text-ink"><Coffee size={18} strokeWidth={2.25} /></span>
        <span className="flex flex-col">
          <span className="font-display font-semibold text-sm uppercase tracking-[0.14em] text-paper group-hover:text-signal transition-colors">Buy me a coffee</span>
          <span className="text-xs text-faint">Enjoying the app? Support it.</span>
        </span>
      </a>
    </>
  );
}
