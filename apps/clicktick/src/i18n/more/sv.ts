import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Lägg till ${step} i ${name}`,
  best: (count) => `Bäst ${count}`,
  average: (count) => `Snitt ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions === 1 ? `Senaste ${sessions} passet` : `De senaste ${sessions} passen`}. Bäst ${best}, snitt ${average}.`,
  backupNever: 'Ingen säkerhetskopia än',
  backupAge: (days) =>
    days === 0 ? 'Säkerhetskopia skapad i dag' : days === 1 ? 'Säkerhetskopia skapad i går' : `Säkerhetskopia skapad för ${days} dagar sedan`,
};

export default m;
