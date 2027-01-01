import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('hr');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} brojač`;
    case 'few':
      return `${n} brojača`;
    default:
      return `${n} brojača`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} sesiju`;
    case 'few':
      return `${n} sesije`;
    default:
      return `${n} sesija`;
  }
};

const d: DataStrings = {
  backup: 'Sigurnosno kopiraj',
  backupHint: 'Svi brojači i povijest u jednoj datoteci koju čuvate.',
  restore: 'Vrati',
  restoreHint: 'Zamijenite ovdašnje podatke datotekom sigurnosne kopije.',
  restoreTitle: (counters, sessions) =>
    `Vratiti ${countersText(counters)} i ${sessionsText(sessions)}?`,
  restoreMessage: 'Sve što je sada na ovom telefonu bit će zamijenjeno. Kopija toga ostaje na telefonu.',
  restoreConfirm: 'Zamijeni',
  restoreBad: 'Ova datoteka nije sigurnosna kopija aplikacije Clicktick ili je oštećena. Ništa nije promijenjeno.',
  restoreDone: 'Sigurnosna kopija je vraćena.',
};

export default d;
