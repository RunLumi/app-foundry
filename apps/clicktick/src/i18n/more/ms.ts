import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Tambah ${step} pada ${name}`,
  best: (count) => `Terbaik ${count}`,
  average: (count) => `Purata ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions} sesi terakhir. Terbaik ${best}, purata ${average}.`,
  backupNever: 'Belum ada fail sandaran',
  backupAge: (days) =>
    days === 0 ? 'Fail sandaran dibuat hari ini' : days === 1 ? 'Fail sandaran dibuat semalam' : `Fail sandaran dibuat ${days} hari lalu`,
};

export default m;
