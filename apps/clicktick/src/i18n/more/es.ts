import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Sumar ${step} a ${name}`,
  best: (count) => `Mejor ${count}`,
  average: (count) => `Media ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Última sesión (${sessions}). Mejor ${best}, media ${average}.`
      : `Últimas ${sessions} sesiones. Mejor ${best}, media ${average}.`,
  backupNever: 'Aún no hay archivo de copia',
  backupAge: (days) =>
    days === 0 ? 'Archivo de copia creado hoy' : days === 1 ? 'Archivo de copia creado ayer' : `Archivo de copia creado hace ${days} días`,
};

export default m;
