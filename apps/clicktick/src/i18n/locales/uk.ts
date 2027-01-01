import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const s: Strings = {
  color: { brass: 'Латунний', signal: 'Червоний', teal: 'Бірюзовий', cobalt: 'Синій', moss: 'Зелений', plum: 'Сливовий' },

  countersTitle: 'Лічильники',
  addCounter: 'Додати лічильник',
  defaultName: 'Лічильник',
  emptyTitle: 'Рахуйте будь-що',
  emptyHint: 'Люди на вході, кола, повтори, ряди. Один дотик на кожен.',
  openSettings: 'Налаштування',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} з ${goal}`),
  openHint: 'Відкриває лічильник.',
  goalShort: (goal) => `Ціль ${goal}`,

  back: 'Назад',
  plateHint: (step) => `Торкніться будь-де, щоб додати ${step}. Проведіть угору або вниз, щоб змінити рахунок.`,
  minus: (step) => `Відняти ${step}`,
  undo: 'Скасувати останній дотик',
  edit: 'Редагувати лічильник',
  history: 'Історія',
  reset: 'Скинути',
  resetHint: 'Утримуйте, щоб скинути',
  savedToHistory: 'Збережено в історії',
  undoReset: 'Скасувати',
  goalReached: 'Ціль досягнуто',
  pace: (perMinute) => `${perMinute} за хв`,
  lastMinute: (n) => `${n} за останню хвилину`,
  sinceLast: (clock) => `Останній дотик ${clock} тому`,
  sessionTime: (clock) => `Сеанс ${clock}`,
  notStarted: 'Торкніться, щоб почати лічбу',
  atLimit: 'Це найбільше значення.',

  editTitle: 'Редагувати лічильник',
  name: 'Назва',
  step: 'Крок',
  stepSpoken: (n) => `Крок ${n}`,
  goal: 'Ціль',
  noGoal: 'Без цілі',
  goalValue: (n) => `Ціль ${n}`,
  lessGoal: 'Зменшити ціль',
  moreGoal: 'Збільшити ціль',
  colorLabel: 'Колір',
  save: 'Зберегти',
  cancel: 'Скасувати',
  deleteCounter: 'Видалити',
  deleteTitle: (name) => `Видалити «${name}»?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Рахунок ${count} буде видалено назавжди.`;
    switch (pluralRules('uk').select(sessions)) {
      case 'one':
        return `Рахунок ${count} і ${sessions} збережений сеанс буде видалено назавжди.`;
      case 'few':
        return `Рахунок ${count} і ${sessions} збережені сеанси буде видалено назавжди.`;
      default:
        return `Рахунок ${count} і ${sessions} збережених сеансів буде видалено назавжди.`;
    }
  },

  historyEmptyTitle: 'Сеансів ще немає',
  historyEmptyHint: 'Скиньте лічильник, щоб зберегти сеанс тут.',
  sessionRow: (when, count, duration) => `${when} · ${count} за ${duration}`,
  shareCsv: 'Поділитися CSV',
  runningNow: 'Триває лічба',

  settingsTitle: 'Налаштування',
  counting: 'Лічба',
  tapClick: 'Вібровідгук',
  tapClickHint: 'Легка вібрація під час кожного відліку.',
  keepAwake: 'Не вимикати екран',
  keepAwakeHint: 'Поки відкрито лічильник.',
  data: 'Ваші дані',
  exportAll: 'Експортувати все',
  exportHint: 'Усі сеанси у файлі CSV для електронної таблиці.',
  about: 'Про програму',
  privacy: 'Конфіденційність',
  support: 'Підтримка',
  terms: 'Умови використання',
  footer: 'Без реклами й облікового запису. Працює офлайн.',
  unreadable: 'Не вдалося прочитати збережені дані. Їх відкладено, і поверх них нічого не записано.',
  shareFailed: 'Не вдалося поділитися файлом.',

  csv: {
    counter: 'Лічильник', started: 'Початок', ended: 'Кінець', count: 'Рахунок', taps: 'Дотики', perMinute: 'За хвилину',
    status: 'Стан', running: 'триває', filed: 'збережено',
  },
};

export default s;
