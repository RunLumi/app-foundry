import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const s: Strings = {
  color: { brass: 'Латунный', signal: 'Красный', teal: 'Бирюзовый', cobalt: 'Синий', moss: 'Зелёный', plum: 'Сливовый' },

  countersTitle: 'Счётчики',
  addCounter: 'Добавить счётчик',
  defaultName: 'Счётчик',
  emptyTitle: 'Считайте что угодно',
  emptyHint: 'Люди у входа, круги, повторы, ряды. Одно касание на каждый.',
  openSettings: 'Настройки',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} из ${goal}`),
  openHint: 'Открывает счётчик.',
  goalShort: (goal) => `Цель ${goal}`,

  back: 'Назад',
  plateHint: (step) => `Коснитесь в любом месте, чтобы прибавить ${step}. Смахните вверх или вниз, чтобы изменить счёт.`,
  minus: (step) => `Отнять ${step}`,
  undo: 'Отменить последнее касание',
  edit: 'Изменить счётчик',
  history: 'История',
  reset: 'Сбросить',
  resetHint: 'Удерживайте для сброса',
  savedToHistory: 'Сохранено в истории',
  undoReset: 'Отменить',
  goalReached: 'Цель достигнута',
  pace: (perMinute) => `${perMinute} в мин`,
  lastMinute: (n) => `${n} за последнюю минуту`,
  sinceLast: (clock) => `Последнее касание ${clock} назад`,
  sessionTime: (clock) => `Сеанс ${clock}`,
  notStarted: 'Коснитесь, чтобы начать счёт',
  atLimit: 'Это максимальное значение.',

  editTitle: 'Изменить счётчик',
  name: 'Название',
  step: 'Шаг',
  stepSpoken: (n) => `Шаг ${n}`,
  goal: 'Цель',
  noGoal: 'Без цели',
  goalValue: (n) => `Цель ${n}`,
  lessGoal: 'Уменьшить цель',
  moreGoal: 'Увеличить цель',
  colorLabel: 'Цвет',
  save: 'Сохранить',
  cancel: 'Отмена',
  deleteCounter: 'Удалить',
  deleteTitle: (name) => `Удалить «${name}»?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Счёт ${count} будет удалён навсегда.`;
    switch (pluralRules('ru').select(sessions)) {
      case 'one':
        return `Счёт ${count} и ${sessions} сохранённый сеанс будут удалены навсегда.`;
      case 'few':
        return `Счёт ${count} и ${sessions} сохранённых сеанса будут удалены навсегда.`;
      default:
        return `Счёт ${count} и ${sessions} сохранённых сеансов будут удалены навсегда.`;
    }
  },

  historyEmptyTitle: 'Сеансов пока нет',
  historyEmptyHint: 'Сбросьте счётчик, чтобы сохранить сеанс здесь.',
  sessionRow: (when, count, duration) => `${when} · ${count} за ${duration}`,
  shareCsv: 'Отправить CSV',
  runningNow: 'Идёт счёт',

  settingsTitle: 'Настройки',
  counting: 'Счёт',
  tapClick: 'Виброотклик',
  tapClickHint: 'Лёгкая вибрация при каждом отсчёте.',
  keepAwake: 'Не гасить экран',
  keepAwakeHint: 'Пока открыт счётчик.',
  data: 'Ваши данные',
  exportAll: 'Экспортировать всё',
  exportHint: 'Все сеансы в файле CSV для электронной таблицы.',
  about: 'О приложении',
  privacy: 'Конфиденциальность',
  support: 'Поддержка',
  terms: 'Условия использования',
  footer: 'Без рекламы и аккаунта. Работает офлайн.',
  unreadable: 'Не удалось прочитать сохранённые данные. Они отложены, и поверх них ничего не записано.',
  shareFailed: 'Не удалось отправить файл.',

  csv: {
    counter: 'Счётчик', started: 'Начало', ended: 'Конец', count: 'Счёт', taps: 'Касания', perMinute: 'В минуту',
    status: 'Статус', running: 'идёт', filed: 'сохранён',
  },
};

export default s;
