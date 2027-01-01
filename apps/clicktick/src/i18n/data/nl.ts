import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Back-up maken',
  backupHint: 'Alle tellers en geschiedenis in één bestand dat je zelf bewaart.',
  restore: 'Herstellen',
  restoreHint: 'Vervang wat hier staat door een back-upbestand.',
  restoreTitle: (counters, sessions) =>
    `${counters} ${counters === 1 ? 'teller' : 'tellers'} en ${sessions} ${sessions === 1 ? 'sessie' : 'sessies'} herstellen?`,
  restoreMessage: 'Alles wat nu op deze telefoon staat, wordt vervangen. Een kopie ervan blijft op de telefoon bewaard.',
  restoreConfirm: 'Vervangen',
  restoreBad: 'Dit bestand is geen Clicktick-back-up of is beschadigd. Er is niets gewijzigd.',
  restoreDone: 'Back-up hersteld.',
};

export default d;
