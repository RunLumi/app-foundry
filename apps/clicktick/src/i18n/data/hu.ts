import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Biztonsági mentés',
  backupHint: 'Minden számláló és előzmény egy fájlban, amelyet megtarthatsz.',
  restore: 'Visszaállítás',
  restoreHint: 'Az itteni adatok cseréje egy mentésfájlra.',
  restoreTitle: (counters, sessions) =>
    `Visszaállítod ezt: ${counters} számláló és ${sessions} munkamenet?`,
  restoreMessage: 'A telefonon most lévő összes adat lecserélődik. Egy másolat a telefonon marad.',
  restoreConfirm: 'Csere',
  restoreBad: 'Ez a fájl nem Clicktick biztonsági mentés, vagy sérült. Semmi sem változott.',
  restoreDone: 'A mentés visszaállítva.',
};

export default d;
