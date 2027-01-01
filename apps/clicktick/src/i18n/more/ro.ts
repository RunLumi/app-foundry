import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ro');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Ultima ${n} sesiune`;
    case 'few':
      return `Ultimele ${n} sesiuni`;
    default:
      return `Ultimele ${n} de sesiuni`;
  }
};

const daysAgo = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Fișier de backup creat acum ${n} zi`;
    case 'few':
      return `Fișier de backup creat acum ${n} zile`;
    default:
      return `Fișier de backup creat acum ${n} de zile`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `Adună ${step} la ${name}`,
  best: (count) => `Record ${count}`,
  average: (count) => `Medie ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${lastSessions(sessions)}. Record ${best}, medie ${average}.`,
  backupNever: 'Niciun fișier de backup încă',
  backupAge: (days) =>
    days === 0 ? 'Fișier de backup creat azi' : days === 1 ? 'Fișier de backup creat ieri' : daysAgo(days),
};

export default m;
