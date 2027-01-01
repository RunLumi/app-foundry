import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ru');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Последний ${n} сеанс`;
    case 'few':
      return `Последние ${n} сеанса`;
    default:
      return `Последние ${n} сеансов`;
  }
};

const daysAgo = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Резервная копия создана ${n} день назад`;
    case 'few':
      return `Резервная копия создана ${n} дня назад`;
    default:
      return `Резервная копия создана ${n} дней назад`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `Прибавить ${step} к счётчику «${name}»`,
  best: (count) => `Рекорд ${count}`,
  average: (count) => `Среднее ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${lastSessions(sessions)}. Рекорд ${best}, среднее ${average}.`,
  backupNever: 'Файла резервной копии пока нет',
  backupAge: (days) =>
    days === 0 ? 'Резервная копия создана сегодня' : days === 1 ? 'Резервная копия создана вчера' : daysAgo(days),
};

export default m;
