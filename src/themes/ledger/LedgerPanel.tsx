import { Coffee, X } from 'lucide-react';
import { StructureProps } from '../types';
import { LedgerStructure } from './LedgerStructure';

/** Ledger's structure column: header with Edit, the level list, support link. */
export function LedgerPanel({ levels, currentLevelIndex, onEdit, onClose }: StructureProps) {
  return (
    <>
      <div className="flex items-center justify-between h-14 shrink-0 px-4 border-b border-rule">
        <h2 className="label !text-paper">Structure</h2>
        <div className="flex items-center gap-2">
          <button onClick={onEdit} className="btn h-8 px-3" title="Edit structure & tournament settings">
            Edit
          </button>
          {onClose && (
            <button onClick={onClose} className="btn w-8 h-8 flex items-center justify-center lg:hidden" title="Close">
              <X size={14} />
            </button>
          )}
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
    </>
  );
}
