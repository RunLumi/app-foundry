import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('uk');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Останній ${n} сеанс`;
    case 'few':
      return `Останні ${n} сеанси`;
    default:
      return `Останні ${n} сеансів`;
  }
};

const daysAgo = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `Резервну копію створено ${n} день тому`;
    case 'few':
      return `Резервну копію створено ${n} дні тому`;
    default:
      return `Резервну копію створено ${n} днів тому`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `Додати ${step} до лічильника «${name}»`,
  best: (count) => `Рекорд ${count}`,
  average: (count) => `Середнє ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${lastSessions(sessions)}. Рекорд ${best}, середнє ${average}.`,
  backupNever: 'Файлу резервної копії ще немає',
  backupAge: (days) =>
    days === 0 ? 'Резервну копію створено сьогодні' : days === 1 ? 'Резервну копію створено вчора' : daysAgo(days),
};

export default m;
