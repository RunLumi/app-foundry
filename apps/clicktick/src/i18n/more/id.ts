import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Tambah ${step} ke ${name}`,
  best: (count) => `Terbaik ${count}`,
  average: (count) => `Rata-rata ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions} sesi terakhir. Terbaik ${best}, rata-rata ${average}.`,
  backupNever: 'Belum ada file cadangan',
  backupAge: (days) =>
    days === 0 ? 'File cadangan dibuat hari ini' : days === 1 ? 'File cadangan dibuat kemarin' : `File cadangan dibuat ${days} hari lalu`,
};

export default m;
