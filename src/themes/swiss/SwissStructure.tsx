import { useEffect, useRef } from 'react';
import { Coffee } from 'lucide-react';
import { StructureProps } from '../types';

/** The whole level plan as one horizontal strip under the clock; the current level stays centred. */
export function SwissStructure({ levels, currentLevelIndex, onEdit }: StructureProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const list = listRef.current;
    const item = itemRefs.current[currentLevelIndex];
    if (!list || !item) return;
    list.scrollTo({ left: item.offsetLeft - list.clientWidth / 2 + item.clientWidth / 2, behavior: 'smooth' });
  }, [currentLevelIndex, levels.length]);

  return (
    <div className="swiss-strip-inner">
      <div className="flex items-center justify-between h-11 px-4 sm:px-6 border-b border-rule">
        <h2 className="label !text-paper">Structure · {levels.length} levels</h2>
        <div className="flex items-center gap-2">
          <a
            href="https://buymeacoffee.com/pokertimerpro"
            target="_blank"
            rel="noopener noreferrer"
            className="btn h-8 px-3 flex items-center gap-2"
            title="Buy me a coffee"
          >
            <Coffee size={14} />
            <span className="hidden sm:inline">Buy me a coffee</span>
          </a>
          <button onClick={onEdit} className="btn h-8 px-3" title="Edit structure & tournament settings">Edit</button>
        </div>
      </div>
      <ol ref={listRef} className="flex overflow-x-auto scrollbar">
        {levels.map((level, index) => {
          const isCurrent = index === currentLevelIndex;
          const isPast = index < currentLevelIndex;
          return (
            <li
              key={level.id}
              ref={el => { itemRefs.current[index] = el; }}
              aria-current={isCurrent ? 'step' : undefined}
              className={`swiss-cell shrink-0 w-[8.75rem] sm:w-[9.5rem] px-3 py-2.5 border-r border-rule flex flex-col gap-0.5 ${
                isCurrent ? 'is-current' : ''
              } ${isPast ? 'opacity-45' : ''} ${level.isBreak ? 'is-break' : ''}`}
            >
              <span className="label !text-current opacity-70">{String(index + 1).padStart(2, '0')}</span>
              {level.isBreak ? (
                <span className="font-display text-xl uppercase leading-tight">Break</span>
              ) : (
                <span className="font-display text-xl leading-tight tabular-nums whitespace-nowrap">
                  {level.smallBlind.toLocaleString()}/{level.bigBlind.toLocaleString()}
                </span>
              )}
              <span className="font-plexmono text-xs opacity-70 tabular-nums">
                {level.isBreak ? '' : level.ante ? `ante ${level.ante.toLocaleString()} · ` : ''}
                {level.duration} min
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
