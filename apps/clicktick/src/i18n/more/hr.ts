import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('hr');

const m: MoreStrings = {
  quickAdd: (step, name) => `${name}: dodaj ${step}`,
  best: (count) => `Najbolje ${count}`,
  average: (count) => `Prosjek ${count}`,
  chartSpoken: (sessions, best, average) => {
    const form = plural.select(sessions);
    const last =
      form === 'one'
        ? `Zadnja ${sessions} sesija`
        : form === 'few'
          ? `Zadnje ${sessions} sesije`
          : `Zadnjih ${sessions} sesija`;
    return `${last}. Najbolje ${best}, prosjek ${average}.`;
  },
  backupNever: 'Još nema datoteke sigurnosne kopije',
  backupAge: (days) =>
    days === 0
      ? 'Sigurnosna kopija izrađena danas'
      : days === 1
        ? 'Sigurnosna kopija izrađena jučer'
        : `Sigurnosna kopija izrađena prije ${days} ${plural.select(days) === 'one' ? 'dan' : 'dana'}`,
};

export default m;
