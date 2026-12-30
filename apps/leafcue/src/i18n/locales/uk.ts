import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const dayCount = (n: number): string => `${n} ${pl(n, 'день', 'дні', 'днів')}`;
const plantCount = (n: number): string => `${n} ${pl(n, 'рослину', 'рослини', 'рослин')}`;
const plantSubject = (n: number): string => `${n} ${pl(n, 'рослина', 'рослини', 'рослин')}`;
const every = (n: number): string => (n === 1 ? 'щодня' : `раз на ${dayCount(n)}`);

const s: Strings = {
  today: 'Сьогодні',
  addPlant: 'Додати рослину',
  settings: 'Параметри',
  allWatered: 'Усе полито',
  nextUp: (name, due) => `Далі: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Усе полито. Далі: ${name}, ${due}`,
  needWater: (n) =>
    pl(n, 'рослина чекає на полив', 'рослини чекають на полив', 'рослин чекають на полив'),
  needWaterSpoken: (n) => `Сьогодні треба полити ${plantCount(n)}`,
  waterAll: 'Полити всі',
  waterOneSpoken: (name) => `Полити: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Полити 1 рослину' : `Полити всі ${plantCount(n)}`),
  waterNow: 'Полити зараз',
  comingUp: 'Незабаром',
  yourPlants: 'Ваші рослини',
  due: (d) =>
    d < 0
      ? `Прострочено на ${dayCount(-d)}`
      : d === 0
        ? 'Полити сьогодні'
        : d === 1
          ? 'Завтра'
          : `Через ${dayCount(d)}`,
  everyShort: (n) => `раз на ${n} дн.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Полити',
  snoozeDay: 'Відкласти на день',
  rowHintActions: 'Відкриває рослину. Доступні інші дії.',
  rowHintEdit: 'Редагувати рослину',
  wateredTodaySpoken: (name) => `${name}: сьогодні був полив`,
  emptyTitle: 'Ще немає рослин',
  emptyBody: 'Додайте рослину й отримайте нагадування, коли їй знадобиться вода.',
  wateredOne: (name) => `Полито: ${name}`,
  wateredMany: (n) => `Полито ${plantCount(n)}`,
  snoozedOne: (name) => `Відкладено: ${name}`,
  undo: 'Відмінити',
  undoWatering: 'Відмінити полив',
  undoSnooze: 'Відмінити відкладення',

  plant: 'Рослина',
  editPlant: 'Редагувати рослину',
  newPlant: 'Нова рослина',
  name: 'Назва',
  namePlaceholder: 'Монстера, базилік…',
  plantName: 'Назва рослини',
  livesIn: 'Де стоїть',
  spots: {
    living: 'Вітальня',
    bedroom: 'Спальня',
    kitchen: 'Кухня',
    bath: 'Ванна кімната',
    office: 'Кабінет',
    outdoor: 'Надворі',
  },
  waterEvery: 'Поливати раз на',
  days: dayCount,
  daysShort: (n) => `${n} дн.`,
  daysBetweenSpoken: 'Днів між поливами',
  lastWatered: 'Останній полив',
  ago: (n) => (n === 0 ? 'Сьогодні' : n === 1 ? 'Учора' : `${dayCount(n)} тому`),
  daysSinceSpoken: 'Днів від останнього поливу',
  less: (what) => `Менше: ${what}`,
  more: (what) => `Більше: ${what}`,
  recentWaterings: 'Недавні поливи',
  wateredOnSpoken: (days) => `Дати поливу: ${days}`,
  habit: (n) => `Ви поливаєте приблизно ${every(n)}`,
  useHabit: (n) => `Обрати ${n} дн.`,
  nextWatering: 'Наступний полив',
  save: 'Зберегти',
  removePlant: 'Видалити рослину',
  removeTitle: (name) => `Видалити «${name}»?`,
  removeBody: 'Історію поливу також буде видалено.',
  keep: 'Залишити',
  remove: 'Видалити',
  maxPlants: (max) => `Leafcue вміщує до ${max} ${pl(max, 'рослини', 'рослин', 'рослин')}.`,
  couldNotSave: 'Не вдалося зберегти рослину.',
  errName: 'Дайте рослині назву.',
  errNameLong: (max) =>
    `Назва має бути коротшою за ${max} ${pl(max, 'символ', 'символи', 'символів')}.`,
  errSpot: 'Виберіть, де стоїть рослина.',
  errInterval: (min, max) => `Інтервал поливу: ${min}–${max} дн.`,
  errDay: 'Виберіть коректний день останнього поливу.',
  errFuture: 'Останній полив не може бути в майбутньому.',

  reminders: 'Нагадування',
  wateringReminders: 'Нагадування про полив',
  remindersHint: 'Одне сповіщення в кожен день поливу.',
  remindAt: 'Нагадувати о',
  reminderTime: 'Час нагадування',
  notificationsOffTitle: 'Сповіщення вимкнено',
  notificationsOffBody:
    'Дозвольте сповіщення для Leafcue в Параметрах, щоб отримувати нагадування про полив.',
  notNow: 'Не зараз',
  openSettings: 'Відкрити Параметри',
  data: 'Дані',
  saveBackup: 'Зберегти копію',
  restoreBackup: 'Відновити копію',
  saveBackupDialog: 'Зберегти резервну копію Leafcue',
  about: 'Про програму',
  privacy: 'Приватність',
  support: 'Підтримка',
  deleteAllPlants: 'Видалити всі рослини',
  deleteAllTitle: 'Видалити всі рослини?',
  deleteAllBody: (n) =>
    n === 1
      ? '1 рослину та історію її поливу буде видалено. Цю дію не можна відмінити.'
      : `${plantCount(n)} та історію їх поливу буде видалено. Цю дію не можна відмінити.`,
  cancel: 'Скасувати',
  deleteAll: 'Видалити все',
  nothingToBackUp: 'Нічого зберігати',
  addFirst: 'Спершу додайте рослину.',
  couldNotSaveBackup: 'Не вдалося зберегти копію',
  tryAgain: 'Спробуйте ще раз.',
  couldNotRestore: 'Не вдалося відновити',
  couldNotRead: 'Не вдалося прочитати цей файл.',
  nothingToRestore: 'Нічого відновлювати',
  backupEmpty: 'У цій копії немає рослин.',
  restoreTitle: (n) => `Відновити ${plantCount(n)}?`,
  backupFrom: (date) => `Резервна копія від ${date}.`,
  restoreAdds: 'Рослини з копії буде додано до Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Вашу поточну рослину буде замінено. Цю дію не можна відмінити.'
      : `Ваші поточні рослини (${n}) буде замінено. Цю дію не можна відмінити.`,
  restore: 'Відновити',
  errNotBackup: 'Цей файл не є резервною копією Leafcue.',
  errNewerBackup: 'Цю копію створено в новішій версії Leafcue. Спочатку оновіть програму.',
  errTooManyInBackup: (max) =>
    `Резервна копія вміщує до ${max} ${pl(max, 'рослини', 'рослин', 'рослин')}.`,
  errDamagedBackup: 'Деякі рослини в цій копії пошкоджені, тому нічого не відновлено.',
  errBackupTooLarge: 'Цей файл завеликий для резервної копії Leafcue.',
  errSharing: 'На цьому пристрої недоступне поширення файлів.',
  footer: (version) =>
    `Leafcue ${version} · Без реклами та облікового запису. Рослини залишаються на цьому пристрої.`,

  remindOneTitle: (name) => `${name}: час полити`,
  remindOneDue: (n) => `Полити сьогодні · ${every(n)}`,
  remindOneLate: 'Досі чекає на воду',
  remindManyTitle: (n) => `${plantSubject(n)} ${pl(n, 'чекає', 'чекають', 'чекають')} на полив`,
  remindManyBody: (names, more) => (more > 0 ? `${names} та ще ${more}` : names),
};

export default s;
