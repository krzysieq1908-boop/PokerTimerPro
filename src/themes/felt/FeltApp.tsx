import { ThemeViewProps } from '../types';
import { SkinShell, SkinConfig } from '../shell/SkinShell';
import { FeltClock } from './FeltClock';
import { FeltStructure } from './FeltStructure';

const config: SkinConfig = {
  skin: 'skin-felt',
  placement: 'side',
  brand: (
    <h1 className="font-display font-bold text-base sm:text-lg tracking-[0.04em] whitespace-nowrap flex items-center gap-3">
      <span className="text-signal text-xs" aria-hidden>◆</span>
      Poker Timer<span className="hidden sm:inline text-muted font-medium italic"> Pro</span>
    </h1>
  ),
  Clock: FeltClock,
  Structure: FeltStructure,
};

export function FeltApp(props: ThemeViewProps) {
  return <SkinShell config={config} {...props} />;
}
