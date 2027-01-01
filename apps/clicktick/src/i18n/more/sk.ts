import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('sk');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Posledná ${n} relácia`;
    case 'few':
      return `Posledné ${n} relácie`;
    default:
      return `Posledných ${n} relácií`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `Pripočítať ${step} do počítadla ${name}`,
  best: (count) => `Najviac ${count}`,
  average: (count) => `Priemer ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${lastSessions(sessions)}. Najviac ${best}, priemer ${average}.`,
  backupNever: 'Zatiaľ žiadny súbor so zálohou',
  backupAge: (days) =>
    days === 0 ? 'Súbor so zálohou vytvorený dnes' : days === 1 ? 'Súbor so zálohou vytvorený včera' : `Súbor so zálohou vytvorený pred ${days} dňami`,
};

export default m;
