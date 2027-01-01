import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${name}: ${step} hozzáadása`,
  best: (count) => `Legjobb: ${count}`,
  average: (count) => `Átlag: ${count}`,
  chartSpoken: (sessions, best, average) =>
    `Utolsó ${sessions} munkamenet. Legjobb: ${best}, átlag: ${average}.`,
  backupNever: 'Még nincs mentésfájl',
  backupAge: (days) =>
    days === 0 ? 'Mentésfájl készült: ma' : days === 1 ? 'Mentésfájl készült: tegnap' : `Mentésfájl készült: ${days} napja`,
};

export default m;
