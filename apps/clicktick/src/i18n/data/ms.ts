import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sandarkan',
  backupHint: 'Semua pembilang dan sejarah dalam satu fail yang anda simpan.',
  restore: 'Pulihkan',
  restoreHint: 'Gantikan data di sini dengan fail sandaran.',
  restoreTitle: (counters, sessions) =>
    `Pulihkan ${counters} pembilang dan ${sessions} sesi?`,
  restoreMessage: 'Semua yang ada pada telefon ini akan digantikan. Salinannya disimpan pada telefon.',
  restoreConfirm: 'Gantikan',
  restoreBad: 'Fail ini bukan sandaran Clicktick atau telah rosak. Tiada apa-apa diubah.',
  restoreDone: 'Sandaran dipulihkan.',
};

export default d;
