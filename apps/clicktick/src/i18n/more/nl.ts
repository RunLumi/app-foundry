import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${step} optellen bij ${name}`,
  best: (count) => `Beste ${count}`,
  average: (count) => `Gemiddeld ${count}`,
  chartSpoken: (sessions, best, average) =>
    `Laatste ${sessions} ${sessions === 1 ? 'sessie' : 'sessies'}. Beste ${best}, gemiddeld ${average}.`,
  backupNever: 'Nog geen back-upbestand',
  backupAge: (days) =>
    days === 0 ? 'Back-upbestand vandaag gemaakt' : days === 1 ? 'Back-upbestand gisteren gemaakt' : `Back-upbestand ${days} dagen geleden gemaakt`,
};

export default m;
