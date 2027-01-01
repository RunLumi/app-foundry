import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Legg til ${step} i ${name}`,
  best: (count) => `Best ${count}`,
  average: (count) => `Snitt ${count}`,
  chartSpoken: (sessions, best, average) =>
    `Siste ${sessions} ${sessions === 1 ? 'økt' : 'økter'}. Best ${best}, snitt ${average}.`,
  backupNever: 'Ingen sikkerhetskopifil ennå',
  backupAge: (days) =>
    days === 0 ? 'Sikkerhetskopifil laget i dag' : days === 1 ? 'Sikkerhetskopifil laget i går' : `Sikkerhetskopifil laget for ${days} dager siden`,
};

export default m;
