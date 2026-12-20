import { TournamentConfig } from '../types';

export interface PayoutLine {
  place: string;
  amount: number;
  percent: number;
}

export function computeTournamentNumbers(stats: TournamentConfig) {
  const totalChips =
    (stats.totalEntries * stats.startingStack) +
    (stats.rebuys * stats.rebuyStack) +
    (stats.addons * stats.addonStack);

  const avgStack = stats.playersRemaining > 0
    ? Math.floor(totalChips / stats.playersRemaining)
    : 0;

  const prizePool =
    (stats.totalEntries * stats.buyIn) +
    (stats.rebuys * stats.rebuyCost) +
    (stats.addons * stats.addonCost);

  const payouts: PayoutLine[] = (stats.payouts || '').split('\n')
    .map(line => {
      const parts = line.split(':');
      if (parts.length < 2) return null;
      const place = parts[0].trim();
      const percentage = parseFloat(parts[1].trim().replace('%', ''));
      if (isNaN(percentage)) return null;
      return {
        place,
        amount: Math.floor(prizePool * (percentage / 100)),
        percent: percentage,
      };
    })
    .filter((item): item is PayoutLine => item !== null);

  return { totalChips, avgStack, prizePool, payouts };
}
