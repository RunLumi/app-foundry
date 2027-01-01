import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('cs');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} počítadlo`;
    case 'few':
      return `${n} počítadla`;
    default:
      return `${n} počítadel`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} relaci`;
    case 'few':
      return `${n} relace`;
    default:
      return `${n} relací`;
  }
};

const d: DataStrings = {
  backup: 'Zálohovat',
  backupHint: 'Všechna počítadla a historie v jednom souboru, který si necháte.',
  restore: 'Obnovit',
  restoreHint: 'Nahraďte zdejší data souborem se zálohou.',
  restoreTitle: (counters, sessions) =>
    `Obnovit ${countersText(counters)} a ${sessionsText(sessions)}?`,
  restoreMessage: 'Vše, co je teď v tomto telefonu, bude nahrazeno. Kopie zůstane uložená v telefonu.',
  restoreConfirm: 'Nahradit',
  restoreBad: 'Tento soubor není záloha Clicktick nebo je poškozený. Nic se nezměnilo.',
  restoreDone: 'Záloha byla obnovena.',
};

export default d;
