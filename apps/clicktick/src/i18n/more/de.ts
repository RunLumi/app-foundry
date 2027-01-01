import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${step} zu ${name} addieren`,
  best: (count) => `Bestwert ${count}`,
  average: (count) => `Schnitt ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Letzte Sitzung (${sessions}). Bestwert ${best}, Durchschnitt ${average}.`
      : `Letzte ${sessions} Sitzungen. Bestwert ${best}, Durchschnitt ${average}.`,
  backupNever: 'Noch keine Sicherungsdatei',
  backupAge: (days) =>
    days === 0 ? 'Sicherungsdatei heute erstellt' : days === 1 ? 'Sicherungsdatei gestern erstellt' : `Sicherungsdatei vor ${days} Tagen erstellt`,
};

export default m;
