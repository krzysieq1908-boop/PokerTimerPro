import { Minus, Plus } from 'lucide-react';
import { TournamentConfig } from '../../types';
import { computeTournamentNumbers } from '../../lib/tournament';

interface LedgerStatsProps {
  stats: TournamentConfig;
  onUpdate: (updates: Partial<TournamentConfig>) => void;
}

function Counter({ label, value, onDec, onInc }: { label: string; value: number; onDec: () => void; onInc: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-plexmono text-sm text-muted uppercase tracking-[0.1em]">{label}</span>
      <div className="flex items-center">
        <button onClick={onDec} disabled={value === 0} className="btn w-9 h-9 flex items-center justify-center" aria-label={`Remove ${label}`}>
          <Minus size={14} />
        </button>
        <span className="num text-2xl w-12 text-center">{value}</span>
        <button onClick={onInc} className="btn w-9 h-9 flex items-center justify-center" aria-label={`Add ${label}`}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export function LedgerStats({ stats, onUpdate, compact = false }: LedgerStatsProps & { compact?: boolean }) {
  const pad = compact ? 'py-3' : 'py-4';
  const { totalChips, avgStack, prizePool, payouts } = computeTournamentNumbers(stats);

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-rule">
      {/* Players */}
      <section className={`${pad} sm:pr-5 border-b border-rule sm:border-r xl:border-b-0 flex flex-col justify-between gap-3`}>
        <div className="label">Players</div>
        <div className="flex items-baseline gap-2">
          <span className="num stat-num">{stats.playersRemaining}</span>
          <span className="font-plexmono text-faint">/ {stats.totalEntries}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onUpdate({ playersRemaining: stats.playersRemaining + 1, totalEntries: stats.totalEntries + 1 })}
            className="btn h-9"
            title="Add Player"
          >
            + Entry
          </button>
          <button
            onClick={() => stats.playersRemaining > 0 && onUpdate({ playersRemaining: stats.playersRemaining - 1 })}
            className="btn h-9 hover:!text-signal hover:!border-signal"
            title="Bust Player"
          >
            − Bust
          </button>
        </div>
      </section>

      {/* Average stack */}
      <section className={`${pad} sm:pl-5 xl:pr-5 border-b border-rule xl:border-r xl:border-b-0 flex flex-col justify-between gap-3`}>
        <div className="label">Avg stack</div>
        <div className="num stat-num">{avgStack.toLocaleString()}</div>
        <div className="font-plexmono text-xs text-faint uppercase tracking-[0.1em]">
          Total chips {(totalChips / 1000).toFixed(1)}k
        </div>
      </section>

      {/* Prize pool */}
      <section className={`${pad} sm:pr-5 xl:pl-5 border-b border-rule sm:border-b-0 sm:border-r flex flex-col gap-3 min-w-0`}>
        <div className="label">Prize pool</div>
        <div className="num stat-num text-signal">${prizePool.toLocaleString()}</div>
        <div className="max-h-[84px] overflow-y-auto scrollbar pr-1">
          {payouts.length > 0 ? (
            <ol className="flex flex-col gap-1">
              {payouts.map((p, i) => (
                <li key={i} className="flex items-baseline gap-2 font-plexmono text-sm">
                  <span className="text-muted">{p.place}</span>
                  <span className="flex-1 border-b border-dotted border-rule translate-y-[-3px]" />
                  <span className="text-paper tabular-nums">${p.amount.toLocaleString()}</span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="font-plexmono text-xs text-faint italic">{stats.payouts || 'Winner takes all'}</div>
          )}
        </div>
      </section>

      {/* Extras */}
      <section className={`${pad} sm:pl-5 flex flex-col justify-between gap-3`}>
        <div className="label">Extras</div>
        <Counter
          label="Rebuy"
          value={stats.rebuys}
          onDec={() => stats.rebuys > 0 && onUpdate({ rebuys: stats.rebuys - 1 })}
          onInc={() => onUpdate({ rebuys: stats.rebuys + 1 })}
        />
        <Counter
          label="Add-on"
          value={stats.addons}
          onDec={() => stats.addons > 0 && onUpdate({ addons: stats.addons - 1 })}
          onInc={() => onUpdate({ addons: stats.addons + 1 })}
        />
      </section>
    </div>
  );
}
