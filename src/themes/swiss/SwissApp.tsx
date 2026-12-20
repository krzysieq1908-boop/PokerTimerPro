import { ThemeViewProps } from '../types';
import { SkinShell, SkinConfig } from '../shell/SkinShell';
import { SwissClock } from './SwissClock';
import { SwissStructure } from './SwissStructure';

const config: SkinConfig = {
  skin: 'skin-swiss',
  placement: 'bottom',
  brand: (
    <h1 className="font-display font-black text-[15px] sm:text-base uppercase tracking-[-0.01em] whitespace-nowrap flex items-center gap-2.5">
      <span className="inline-block w-3.5 h-3.5 rounded-full bg-signal" aria-hidden />
      Poker Timer Pro
    </h1>
  ),
  Clock: SwissClock,
  Structure: SwissStructure,
};

export function SwissApp(props: ThemeViewProps) {
  return <SkinShell config={config} {...props} />;
}
