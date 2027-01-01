import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('sk');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} počítadlo`;
    case 'few':
      return `${n} počítadlá`;
    default:
      return `${n} počítadiel`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} reláciu`;
    case 'few':
      return `${n} relácie`;
    default:
      return `${n} relácií`;
  }
};

const d: DataStrings = {
  backup: 'Zálohovať',
  backupHint: 'Všetky počítadlá a história v jednom súbore, ktorý si necháte.',
  restore: 'Obnoviť',
  restoreHint: 'Nahraďte tunajšie údaje súborom so zálohou.',
  restoreTitle: (counters, sessions) =>
    `Obnoviť ${countersText(counters)} a ${sessionsText(sessions)}?`,
  restoreMessage: 'Všetko, čo je teraz v tomto telefóne, sa nahradí. Kópia zostane uložená v telefóne.',
  restoreConfirm: 'Nahradiť',
  restoreBad: 'Tento súbor nie je záloha Clicktick alebo je poškodený. Nič sa nezmenilo.',
  restoreDone: 'Záloha bola obnovená.',
};

export default d;
