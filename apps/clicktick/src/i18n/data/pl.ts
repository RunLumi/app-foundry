import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('pl');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} licznik`;
    case 'few':
      return `${n} liczniki`;
    default:
      return `${n} liczników`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} sesję`;
    case 'few':
      return `${n} sesje`;
    default:
      return `${n} sesji`;
  }
};

const d: DataStrings = {
  backup: 'Utwórz kopię',
  backupHint: 'Wszystkie liczniki i historia w jednym pliku, który zachowasz.',
  restore: 'Przywróć',
  restoreHint: 'Zastąp obecne dane plikiem kopii zapasowej.',
  restoreTitle: (counters, sessions) =>
    `Przywrócić ${countersText(counters)} i ${sessionsText(sessions)}?`,
  restoreMessage: 'Wszystko, co jest teraz w tym telefonie, zostanie zastąpione. Kopia tych danych zostanie w telefonie.',
  restoreConfirm: 'Zastąp',
  restoreBad: 'Ten plik nie jest kopią zapasową Clicktick lub jest uszkodzony. Nic nie zmieniono.',
  restoreDone: 'Przywrócono kopię zapasową.',
};

export default d;
