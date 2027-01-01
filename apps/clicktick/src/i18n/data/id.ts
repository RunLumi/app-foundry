import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Cadangkan',
  backupHint: 'Semua penghitung dan riwayat dalam satu file yang Anda simpan.',
  restore: 'Pulihkan',
  restoreHint: 'Ganti data di sini dengan file cadangan.',
  restoreTitle: (counters, sessions) =>
    `Pulihkan ${counters} penghitung dan ${sessions} sesi?`,
  restoreMessage: 'Semua yang ada di ponsel ini akan diganti. Salinannya disimpan di ponsel.',
  restoreConfirm: 'Ganti',
  restoreBad: 'File ini bukan cadangan Clicktick atau sudah rusak. Tidak ada yang diubah.',
  restoreDone: 'Cadangan dipulihkan.',
};

export default d;
