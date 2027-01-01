import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('uk');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} лічильник`;
    case 'few':
      return `${n} лічильники`;
    default:
      return `${n} лічильників`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} сеанс`;
    case 'few':
      return `${n} сеанси`;
    default:
      return `${n} сеансів`;
  }
};

const d: DataStrings = {
  backup: 'Створити копію',
  backupHint: 'Усі лічильники та історія в одному файлі, який залишиться у вас.',
  restore: 'Відновити',
  restoreHint: 'Замініть поточні дані файлом резервної копії.',
  restoreTitle: (counters, sessions) =>
    `Відновити ${countersText(counters)} і ${sessionsText(sessions)}?`,
  restoreMessage: 'Усе, що зараз є на цьому телефоні, буде замінено. Копія цих даних залишиться на телефоні.',
  restoreConfirm: 'Замінити',
  restoreBad: 'Цей файл не є резервною копією Clicktick або пошкоджений. Нічого не змінено.',
  restoreDone: 'Резервну копію відновлено.',
};

export default d;
