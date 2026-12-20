import { ThemeViewProps } from '../types';
import { SkinShell, SkinConfig } from '../shell/SkinShell';
import { LedgerClock } from './LedgerClock';
import { LedgerPanel } from './LedgerPanel';

const config: SkinConfig = {
  skin: 'skin-ledger',
  placement: 'side',
  brand: (
    <div className="flex items-center gap-3">
      <span className="w-3 h-3 bg-signal" aria-hidden />
      <h1 className="font-plexmono font-semibold text-[12px] sm:text-[13px] uppercase tracking-[0.16em] sm:tracking-[0.22em] whitespace-nowrap">
        Poker Timer<span className="hidden sm:inline text-muted"> Pro</span>
      </h1>
    </div>
  ),
  Clock: LedgerClock,
  Structure: LedgerPanel,
};

export function LedgerApp(props: ThemeViewProps) {
  return <SkinShell config={config} {...props} />;
}
