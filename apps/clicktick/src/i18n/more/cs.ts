import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('cs');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Poslední ${n} relace`;
    case 'few':
      return `Poslední ${n} relace`;
    default:
      return `Posledních ${n} relací`;
  }
};

const daysAgo = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `před ${n} dnem`;
    default:
      return `před ${n} dny`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `Přičíst ${step} k počítadlu ${name}`,
  best: (count) => `Nejlepší ${count}`,
  average: (count) => `Průměr ${count}`,
  chartSpoken: (sessions, best, average) => `${lastSessions(sessions)}. Nejlepší ${best}, průměr ${average}.`,
  backupNever: 'Zatím žádný soubor se zálohou',
  backupAge: (days) =>
    days === 0
      ? 'Soubor se zálohou vytvořen dnes'
      : days === 1
        ? 'Soubor se zálohou vytvořen včera'
        : `Soubor se zálohou vytvořen ${daysAgo(days)}`,
};

export default m;
