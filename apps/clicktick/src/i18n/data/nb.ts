import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sikkerhetskopier',
  backupHint: 'Alle tellere og historikk i én fil du beholder selv.',
  restore: 'Gjenopprett',
  restoreHint: 'Erstatt det som er her med en sikkerhetskopi.',
  restoreTitle: (counters, sessions) =>
    `Gjenopprette ${counters} ${counters === 1 ? 'teller' : 'tellere'} og ${sessions} ${sessions === 1 ? 'økt' : 'økter'}?`,
  restoreMessage: 'Alt på denne telefonen blir erstattet. En kopi av det beholdes på telefonen.',
  restoreConfirm: 'Erstatt',
  restoreBad: 'Denne filen er ikke en Clicktick-sikkerhetskopi, eller den er skadet. Ingenting ble endret.',
  restoreDone: 'Sikkerhetskopien er gjenopprettet.',
};

export default d;
