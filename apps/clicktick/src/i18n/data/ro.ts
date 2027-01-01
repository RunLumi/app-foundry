import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ro');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} contor`;
    case 'few':
      return `${n} contoare`;
    default:
      return `${n} de contoare`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} sesiune`;
    case 'few':
      return `${n} sesiuni`;
    default:
      return `${n} de sesiuni`;
  }
};

const d: DataStrings = {
  backup: 'Fă backup',
  backupHint: 'Toate contoarele și istoricul într-un fișier pe care îl păstrezi.',
  restore: 'Restaurează',
  restoreHint: 'Înlocuiește ce este aici cu un fișier de backup.',
  restoreTitle: (counters, sessions) =>
    `Restaurezi ${countersText(counters)} și ${sessionsText(sessions)}?`,
  restoreMessage: 'Tot ce se află acum pe acest telefon va fi înlocuit. O copie rămâne pe telefon.',
  restoreConfirm: 'Înlocuiește',
  restoreBad: 'Acest fișier nu este un backup Clicktick sau este deteriorat. Nu s-a modificat nimic.',
  restoreDone: 'Backup restaurat.',
};

export default d;
