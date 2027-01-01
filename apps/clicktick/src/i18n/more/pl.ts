import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('pl');

const m: MoreStrings = {
  quickAdd: (step, name) => `${name}: dodaj ${step}`,
  best: (count) => `Rekord ${count}`,
  average: (count) => `Średnio ${count}`,
  chartSpoken: (sessions, best, average) => {
    const form = plural.select(sessions);
    const last =
      form === 'one'
        ? `Ostatnia ${sessions} sesja`
        : form === 'few'
          ? `Ostatnie ${sessions} sesje`
          : `Ostatnie ${sessions} sesji`;
    return `${last}. Rekord ${best}, średnio ${average}.`;
  },
  backupNever: 'Nie ma jeszcze pliku kopii zapasowej',
  backupAge: (days) =>
    days === 0
      ? 'Plik kopii zapasowej utworzony dzisiaj'
      : days === 1
        ? 'Plik kopii zapasowej utworzony wczoraj'
        : `Plik kopii zapasowej utworzony ${days} dni temu`,
};

export default m;
