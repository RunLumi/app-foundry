import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ru');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} счётчик`;
    case 'few':
      return `${n} счётчика`;
    default:
      return `${n} счётчиков`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} сеанс`;
    case 'few':
      return `${n} сеанса`;
    default:
      return `${n} сеансов`;
  }
};

const d: DataStrings = {
  backup: 'Сохранить копию',
  backupHint: 'Все счётчики и история в одном файле, который останется у вас.',
  restore: 'Восстановить',
  restoreHint: 'Замените текущие данные файлом резервной копии.',
  restoreTitle: (counters, sessions) =>
    `Восстановить ${countersText(counters)} и ${sessionsText(sessions)}?`,
  restoreMessage: 'Всё, что сейчас есть на этом телефоне, будет заменено. Копия этих данных сохранится на телефоне.',
  restoreConfirm: 'Заменить',
  restoreBad: 'Этот файл не является резервной копией Clicktick или повреждён. Ничего не изменено.',
  restoreDone: 'Резервная копия восстановлена.',
};

export default d;
