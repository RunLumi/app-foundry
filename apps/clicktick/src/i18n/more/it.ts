import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Aggiungi ${step} a ${name}`,
  best: (count) => `Record ${count}`,
  average: (count) => `Media ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions === 1 ? 'Ultima' : 'Ultime'} ${sessions} ${sessions === 1 ? 'sessione' : 'sessioni'}. Record ${best}, media ${average}.`,
  backupNever: 'Ancora nessun file di backup',
  backupAge: (days) =>
    days === 0 ? 'File di backup creato oggi' : days === 1 ? 'File di backup creato ieri' : `File di backup creato ${days} giorni fa`,
};

export default m;
