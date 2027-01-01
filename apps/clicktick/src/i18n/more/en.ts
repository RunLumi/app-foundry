import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Add ${step} to ${name}`,
  best: (count) => `Best ${count}`,
  average: (count) => `Average ${count}`,
  chartSpoken: (sessions, best, average) =>
    `Last ${sessions} ${sessions === 1 ? 'session' : 'sessions'}. Best ${best}, average ${average}.`,
  backupNever: 'No backup file yet',
  backupAge: (days) =>
    days === 0 ? 'Backup file made today' : days === 1 ? 'Backup file made yesterday' : `Backup file made ${days} days ago`,
};

export default m;
