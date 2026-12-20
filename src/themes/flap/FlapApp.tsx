import { ThemeViewProps } from '../types';
import { SkinShell, SkinConfig } from '../shell/SkinShell';
import { FlapClock } from './FlapClock';
import { FlapStructure } from './FlapStructure';

const config: SkinConfig = {
  skin: 'skin-flap',
  placement: 'side',
  brand: (
    <h1 className="font-display font-semibold text-lg sm:text-xl uppercase tracking-[0.2em] whitespace-nowrap flex items-center gap-3">
      <span className="live-dot inline-block w-2.5 h-2.5 bg-paper" aria-hidden />
      Poker Timer<span className="hidden sm:inline text-muted"> Pro</span>
    </h1>
  ),
  Clock: FlapClock,
  Structure: FlapStructure,
};

export function FlapApp(props: ThemeViewProps) {
  return <SkinShell config={config} {...props} />;
}
