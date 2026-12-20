import { BlindLevel } from '../../types';

interface LedgerStructureProps {
  levels: BlindLevel[];
  currentLevelIndex: number;
}

export function LedgerStructure({ levels, currentLevelIndex }: LedgerStructureProps) {
  return (
    <div className="h-full flex flex-col min-h-0">
      <div className="grid grid-cols-[2.25rem_1fr_3.5rem_2.75rem] gap-2 px-3 pb-2 border-b border-rule label !text-[10px]">
        <span>#</span>
        <span>Blinds</span>
        <span className="text-right">Ante</span>
        <span className="text-right">Min</span>
      </div>
      <ol className="flex-1 overflow-y-auto scrollbar">
        {levels.map((level, index) => {
          const isCurrent = index === currentLevelIndex;
          const isPast = index < currentLevelIndex;
          return (
            <li
              key={level.id}
              aria-current={isCurrent ? 'step' : undefined}
              className={`grid grid-cols-[2.25rem_1fr_3.5rem_2.75rem] gap-2 px-3 py-2.5 border-b border-rule/60 items-baseline font-plexmono text-sm ${
                isCurrent ? 'bg-paper text-ink' : isPast ? 'text-faint' : 'text-paper'
              }`}
            >
              <span className={isCurrent ? 'text-ink' : 'text-faint'}>{String(index + 1).padStart(2, '0')}</span>
              {level.isBreak ? (
                <span className={`col-span-2 uppercase tracking-[0.14em] text-xs ${isCurrent ? 'text-ink font-semibold' : isPast ? '' : 'text-felt'}`}>
                  — Break —
                </span>
              ) : (
                <>
                  <span className={`tabular-nums ${isCurrent ? 'font-semibold' : ''} ${isPast ? 'line-through decoration-faint/60' : ''}`}>
                    {level.smallBlind.toLocaleString()} / {level.bigBlind.toLocaleString()}
                  </span>
                  <span className="text-right tabular-nums">{level.ante ? level.ante.toLocaleString() : ''}</span>
                </>
              )}
              <span className="text-right tabular-nums">{level.duration}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
