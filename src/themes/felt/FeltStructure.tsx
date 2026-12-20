import { Coffee, X } from 'lucide-react';
import { StructureProps } from '../types';

/** The structure as a printed tournament card: cream paper, dotted leaders, ink text. */
export function FeltStructure({ levels, currentLevelIndex, onEdit, onClose }: StructureProps) {
  return (
    <div className="felt-card flex flex-col min-h-0 h-full">
      <div className="flex items-start justify-between gap-2 px-5 pt-5 pb-3">
        <div>
          <h2 className="felt-card-title">Blind schedule</h2>
          <div className="label mt-1">{levels.length} levels</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onEdit} className="btn h-8 px-3" title="Edit structure & tournament settings">Edit</button>
          {onClose && (
            <button onClick={onClose} className="btn w-8 h-8 flex items-center justify-center lg:hidden" title="Close">
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div className="felt-card-rule mx-5" />

      <ol className="flex-1 min-h-0 overflow-y-auto scrollbar px-5 py-2">
        {levels.map((level, index) => {
          const isCurrent = index === currentLevelIndex;
          const isPast = index < currentLevelIndex;
          return (
            <li
              key={level.id}
              aria-current={isCurrent ? 'step' : undefined}
              className={`felt-line ${isCurrent ? 'is-current' : ''} ${isPast ? 'is-past' : ''}`}
            >
              <span className="felt-mark" aria-hidden>{isCurrent ? '◆' : ''}</span>
              {level.isBreak ? (
                <span className="felt-what is-break">Break</span>
              ) : (
                <span className="felt-what">
                  {level.smallBlind.toLocaleString()} / {level.bigBlind.toLocaleString()}
                  {level.ante ? <span className="felt-ante-tag"> ante {level.ante.toLocaleString()}</span> : null}
                </span>
              )}
              <span className="felt-leader" aria-hidden />
              <span className="felt-mins">{level.duration} min</span>
            </li>
          );
        })}
      </ol>

      <div className="felt-card-rule mx-5" />
      <a
        href="https://buymeacoffee.com/pokertimerpro"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 flex items-center gap-3 px-5 py-4 group hover:bg-ink-3 transition-colors"
        title="Buy me a coffee"
      >
        <span className="w-8 h-8 rounded-full flex items-center justify-center bg-paper text-ink"><Coffee size={16} strokeWidth={2.25} /></span>
        <span className="flex flex-col">
          <span className="felt-card-title !text-base group-hover:text-signal transition-colors">Buy me a coffee</span>
          <span className="text-xs text-faint">Enjoying the app? Support it.</span>
        </span>
      </a>
    </div>
  );
}
