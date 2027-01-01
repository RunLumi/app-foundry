import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Suma ${step} a ${name}`,
  best: (count) => `Millor ${count}`,
  average: (count) => `Mitjana ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Última sessió (${sessions}). Millor ${best}, mitjana ${average}.`
      : `Últimes ${sessions} sessions. Millor ${best}, mitjana ${average}.`,
  backupNever: 'Encara no hi ha cap fitxer de còpia',
  backupAge: (days) =>
    days === 0 ? 'Fitxer de còpia creat avui' : days === 1 ? 'Fitxer de còpia creat ahir' : `Fitxer de còpia creat fa ${days} dies`,
};

export default m;
