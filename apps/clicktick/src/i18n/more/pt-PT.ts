import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Somar ${step} a ${name}`,
  best: (count) => `Melhor ${count}`,
  average: (count) => `Média ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions === 1 ? `Última ${sessions} sessão` : `Últimas ${sessions} sessões`}. Melhor ${best}, média ${average}.`,
  backupNever: 'Ainda sem ficheiro de cópia',
  backupAge: (days) =>
    days === 0 ? 'Ficheiro de cópia criado hoje' : days === 1 ? 'Ficheiro de cópia criado ontem' : `Ficheiro de cópia criado há ${days} dias`,
};

export default m;
