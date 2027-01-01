import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Lisää ${step}: ${name}`,
  best: (count) => `Paras ${count}`,
  average: (count) => `Keskiarvo ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Viimeisin istunto (${sessions}). Paras ${best}, keskiarvo ${average}.`
      : `Viimeiset ${sessions} istuntoa. Paras ${best}, keskiarvo ${average}.`,
  backupNever: 'Ei vielä varmuuskopiotiedostoa',
  backupAge: (days) =>
    days === 0 ? 'Varmuuskopiotiedosto luotu tänään' : days === 1 ? 'Varmuuskopiotiedosto luotu eilen' : `Varmuuskopiotiedosto luotu ${days} päivää sitten`,
};

export default m;
