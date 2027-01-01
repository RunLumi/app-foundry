import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Säkerhetskopiera',
  backupHint: 'Alla räknare och all historik i en fil som du behåller.',
  restore: 'Återställ',
  restoreHint: 'Ersätt det som finns här med en säkerhetskopia.',
  restoreTitle: (counters, sessions) =>
    `Återställa ${counters} räknare och ${sessions} pass?`,
  restoreMessage: 'Allt på den här telefonen ersätts. En kopia av det sparas på telefonen.',
  restoreConfirm: 'Ersätt',
  restoreBad: 'Filen är ingen Clicktick-säkerhetskopia eller så är den skadad. Inget ändrades.',
  restoreDone: 'Säkerhetskopian är återställd.',
};

export default d;
