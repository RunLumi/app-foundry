import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Somar ${step} a ${name}`,
  best: (count) => `Recorde ${count}`,
  average: (count) => `Média ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions === 1 ? 'Última' : 'Últimas'} ${sessions} ${sessions === 1 ? 'sessão' : 'sessões'}. Recorde ${best}, média ${average}.`,
  backupNever: 'Ainda não há arquivo de backup',
  backupAge: (days) =>
    days === 0 ? 'Arquivo de backup criado hoje' : days === 1 ? 'Arquivo de backup criado ontem' : `Arquivo de backup criado há ${days} dias`,
};

export default m;
