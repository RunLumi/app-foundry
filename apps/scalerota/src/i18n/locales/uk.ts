import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const days = (n: number): string => `${n} ${pl(n, 'день', 'дні', 'днів')}`;
const entries = (n: number): string => `${n} ${pl(n, 'запис', 'записи', 'записів')}`;
const animals = (n: number): string => `${n} ${pl(n, 'тварина', 'тварини', 'тварин')}`;
const weighIns = (n: number): string => `${n} ${pl(n, 'зважування', 'зважування', 'зважувань')}`;

const s: Strings = {
  titleAnimal: 'Тварина',
  titleLogEntry: 'Запис',
  titleSettings: 'Параметри',

  save: 'Зберегти',
  saveChanges: 'Зберегти зміни',
  cancel: 'Скасувати',
  delete: 'Видалити',
  close: 'Закрити',
  back: 'Назад',
  backToRoster: 'Назад до списку тварин',
  undo: 'Відмінити',
  optional: 'Необов’язково',
  notInRecords: 'Цієї тварини більше немає у ваших записах.',
  somethingWrong: 'Щось пішло не так.',

  sex: { unknown: 'Невідомо', female: 'Самиця', male: 'Самець' },
  eventKind: { feed: 'Годування', shed: 'Линька', weight: 'Вага', care: 'Догляд за тераріумом', note: 'Нотатка' },
  outcome: { eaten: 'З’їдено', refused: 'Відмова', regurgitated: 'Зригування' },
  shedKind: { complete: 'Повна', partial: 'Часткова', stuck: 'Відмічено залишки шкіри' },
  careKind: {
    'spot-clean': 'Локальне прибирання',
    'full-clean': 'Повне прибирання',
    substrate: 'Заміна субстрату',
    water: 'Заміна води',
    lighting: 'Заміна лампи / UVB',
    other: 'Інше',
  },
  feedWord: {
    overdue: 'Термін минув',
    today: 'День годування',
    upcoming: 'За графіком',
    unlogged: 'Годувань немає',
    'no-interval': 'Без інтервалу',
  },
  logKind: {
    feed: 'Записати годування',
    shed: 'Записати линьку',
    weight: 'Записати вагу',
    care: 'Записати догляд',
    note: 'Додати нотатку',
  },

  grams: (n) => `${n} г`,
  cm: (n) => `${n} см`,
  feedItems: (count, item) => `${count} × ${item}`,
  feedCount: (count) => `${count} шт.`,

  relDays: (d) => {
    if (d === 0) return 'сьогодні';
    if (d === 1) return 'учора';
    if (d > 1) return `${days(d)} тому`;
    if (d === -1) return 'завтра';
    return `через ${days(-d)}`;
  },

  quick: { fed: 'Корм', refused: 'Відмова', shed: 'Линька', weigh: 'Вага' },
  logFedSpoken: (name) => `Записати годування сьогодні: ${name}`,
  logRefusedSpoken: (name) => `Записати відмову від корму сьогодні: ${name}`,
  logShedSpoken: (name) => `Записати линьку сьогодні: ${name}`,
  logWeightSpoken: (name) => `Записати вагу: ${name}`,
  fedLogged: (name) => `Годування записано: ${name}`,
  refusedLogged: (name) => `Відмову записано: ${name}`,
  shedLogged: (name) => `Линьку записано: ${name}`,
  entrySaveFailed: 'Не вдалося зберегти запис.',
  entryRemoveFailed: 'Не вдалося видалити запис.',
  refusedLast: (n) => (n === 1 ? 'Відмова від останнього корму' : `Відмов поспіль: ${n}`),
  lastShedWhen: (when) => `Остання линька: ${when}`,
  lastWeightIs: (weight) => `Остання вага: ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `Годування сьогодні: ${n}`,
  pastFeeding: (n) => `Термін годування минув: ${n}`,
  settings: 'Параметри',
  addAnimal: 'Додати тварину',
  rosterKicker: (date) => `Список · ${date}`,
  yourAnimals: 'Ваші тварини',
  recordsOpenFailed: (detail) => `Не вдалося відкрити записи: ${detail}`,
  loadingRecords: 'Завантаження записів',
  emptyTitle: 'Підпишіть перший тераріум.',
  emptyBody:
    'Торкайтеся «Корм», «Відмова», «Линька» або «Вага» на картці. Усе на цьому пристрої, без облікового запису.',
  noEnclosure: 'Немає мітки тераріуму',
  mealFigure: (d) => `${d} дн`,
  noMealCaption: 'годувань немає',
  sinceMealCaption: 'після їжі',
  aboutNumbers: 'Про ці числа',
  aboutNumbersBody:
    'Дні годування визначаються лише за вашими інтервалами. ScaleRota не оцінює здоров’я; якщо вас щось непокоїть, зверніться до ветеринара-герпетолога.',
  freeLimitNote: 'Безкоштовно — одна тварина. Pro додає інших тварин, нагадування, експорт і резервні копії.',
  tileHint: 'Відкриває журнал догляду. Дії: записати годування, відмову, линьку або вагу.',

  sinceMeal: (d) => {
    if (d === null) return 'Годувань не записано';
    if (d < 0) return 'Останнє годування датовано майбутнім';
    if (d === 0) return 'Їжа була сьогодні';
    return `${days(d)} від останньої їжі`;
  },
  feedOverdue: (n) => `День годування був ${days(n)} тому`,
  feedToday: 'Сьогодні день годування',
  feedTomorrow: 'Наступне годування завтра',
  feedIn: (n) => `Наступне годування через ${days(n)}`,
  feedUnlogged: 'Запишіть годування, щоб почати відлік інтервалу',
  feedNoInterval: 'Інтервал годування не задано',
  noWeight: 'Вагу не записано',
  weightOn: (weight, date) => `${weight}, ${date}`,
  weightSame: (weight) => `${weight} · як минулого разу`,
  weightChange: (weight, change, date) => `${weight} · ${change} з ${date}`,
  chartSpoken: (n, min, max, latest) => `Вага, ${weighIns(n)}, від ${min} до ${max}, остання ${latest}`,
  chartSameSpoken: (n, weight) => `Вага, ${weighIns(n)}, усі по ${weight}`,
  chartMin: (weight) => `мін. ${weight}`,
  chartMax: (weight) => `макс. ${weight}`,

  sinceDate: (date) => `з ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Щодня (ваше налаштування)' : `${pl(n, 'Кожен', 'Кожні', 'Кожні')} ${days(n)} (ваше налаштування)`,
  setIntervalHint: 'Задайте інтервал, щоб бачити дні годування',
  editName: (name) => `Змінити: ${name}`,
  careLog: 'Журнал догляду',
  careLogCount: (n) => `Журнал догляду · ${n}`,
  statLastMeal: 'Остання їжа',
  eatenWhen: (when) => `З’їдено: ${when}`,
  noEatenFeeding: 'Немає записів про з’їдений корм',
  statNextFeeding: 'Наступне годування',
  statRefusals: 'Відмови поспіль',
  none: 'Немає',
  fromLatestFeeding: 'За останнім записом про годування',
  statSheds: 'Линьки',
  lastShedOn: (date) => `Остання: ${date}`,
  noShed: 'Линьки не записано',
  shedGaps: (list) => `Днів між нещодавніми линьками: ${list}`,
  shedGapsHint: 'Проміжки з’являться після двох линьок',
  statWeight: 'Вага',
  lastWeighIns: (n) => `Останні зважування: ${n}`,
  latestVsPrevious: 'Останнє та попереднє',
  notHealth:
    'Відображає ваші записи, а не стан здоров’я. Якщо вас щось непокоїть, зверніться до ветеринара-герпетолога.',
  filterCareLog: 'Фільтр журналу догляду',
  all: 'Усі',
  showAll: (n) => `Показати всі записи, ${n}`,
  showKind: (kind, n) => `Показати записи «${kind}», ${n}`,
  nothingLogged: 'Записів ще немає.',
  logEntry: 'Додати запис',
  logEntrySpoken: 'Додати запис',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Змінити цей запис',

  errInterval: (max) => `Інтервал годування — ціле число днів від 1 до ${max}.`,
  animalSaveFailed: 'Не вдалося зберегти тварину.',
  animalDeleteFailed: 'Не вдалося видалити тварину.',
  deleteAnimalTitle: (name) => `Видалити «${name}»?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Цю дію не можна скасувати.'
      : `Також буде видалено записи в журналі: ${n}. Цю дію не можна скасувати.`,
  addToRoster: 'Додати до списку',
  name: 'Ім’я',
  namePh: 'наприклад, Манго',
  species: 'Вид',
  speciesPh: 'Необов’язково, наприклад королівський пітон',
  morph: 'Морфа',
  sexLabel: 'Стать',
  sinceField: 'Дата народження або придбання (необов’язково)',
  enclosure: 'Мітка тераріуму',
  enclosurePh: 'Необов’язково, наприклад: Стелаж A · Бокс 3',
  enclosureHelp: 'Показується на етикетці картки.',
  interval: 'Інтервал годування (дні)',
  intervalHelp: 'Ваш власний графік, відлік від останнього годування. Застосунок його не пропонує.',
  notes: 'Нотатки',
  notesPh: 'Усе, що хочете зберегти',
  deleteAnimal: 'Видалити тварину',
  deleteAnimalSpoken: 'Видалити тварину та її журнал',
  deleteAnimalHint: 'Видаляє весь журнал догляду з цього пристрою',

  chooseEntryDate: 'Виберіть дату запису.',
  errGramsRequired: 'Введіть вагу в цілих грамах.',
  entryDeleteFailed: 'Не вдалося видалити запис.',
  deleteEntryTitle: 'Видалити цей запис?',
  deleteEntryBody: (kind, date, detail) =>
    `Запис «${kind}», ${date} (${detail}), буде видалено. Цю дію не можна скасувати.`,
  entryType: 'Тип запису',
  date: 'Дата',
  foodItem: 'Кормовий об’єкт',
  foodItemPh: 'Необов’язково, наприклад щуреня',
  howMany: 'Кількість',
  outcomeLabel: 'Результат',
  weightGrams: 'Вага (грами)',
  weightPh: (example) => `наприклад, ${example}`,
  weightHelp: 'Лише цілі грами.',
  lengthCm: 'Довжина (см)',
  lengthPh: (example) => `Необов’язково, наприклад ${example}`,
  lengthHelp: 'Не більше одного знака після коми.',
  note: 'Нотатка',
  noteRequired: 'Нотатка (обов’язково)',
  notePh: 'Що ви хочете запам’ятати?',
  deleteEntry: 'Видалити запис',
  deleteEntrySpoken: 'Видалити цей запис',

  errNameRequired: 'Дайте тварині ім’я.',
  errTooLong: (max) => `Кількість символів має бути меншою за ${max}.`,
  errNoteRequired: 'Напишіть нотатку для цього запису.',
  errGramsFormat: (example) => `Введіть вагу в цілих грамах, наприклад ${example}.`,
  errGramsMin: 'Вага має бути не менше 1 г.',
  errTooLarge: 'Це число завелике.',
  errLengthFormat: (example) => `Введіть довжину в см, не більше одного знака після коми, наприклад ${example}.`,
  errLengthMin: 'Довжина має бути більшою за 0 см.',
  errCount: (max) => `Кількість — ціле число від 1 до ${max}.`,
  errDate: 'Виберіть коректну дату.',

  dateHint: 'Відкриває вибір дати',
  notSet: 'не задано',
  chooseDate: 'Вибрати дату',
  clearField: (label) => `Очистити поле «${label}»`,
  dismiss: 'Закрити повідомлення',
  undoSpoken: (message) => `Відмінити: ${message}`,
  undoAvailable: (message) => `${message}. Можна відмінити.`,

  recoveryUnreadable: 'Не вдалося прочитати відновлювальну копію.',
  remindersOff: 'Нагадування вимкнено.',
  remindersOn: 'Ви отримаєте нагадування в кожен день годування для тварин із заданим інтервалом.',
  notificationsBlocked: 'Сповіщення для ScaleRota вимкнено в налаштуваннях системи.',
  restoreTitle: 'Замінити всі записи?',
  backupHas: (a, e) => `У цій резервній копії: ${animals(a)} і ${entries(e)}.`,
  backupMade: (date) => `Дата створення: ${date}.`,
  restoreReplaces: 'Усе, що зараз є в ScaleRota, буде замінено.',
  recoveryNote: 'Відновлювальна копія поточних записів залишиться на цьому пристрої, доки ви її не видалите.',
  replace: 'Замінити',
  restoreCancelled: 'Відновлення скасовано. Нічого не змінено.',
  restoredUndo: 'Копію відновлено. Відмінити можна в розділі «Відновлювальна копія».',
  restored: 'Копію відновлено.',
  deleteAllTitle: 'Видалити всі записи?',
  deleteAllBody:
    'Усі тварини та записи на цьому пристрої буде видалено. Відновлювальна копія залишиться на пристрої, доки ви її не видалите. Файли, експортовані в інші місця, не зміняться.',
  deleteEverything: 'Видалити все',
  deletedUndo: 'Усі записи видалено. Відмінити можна в розділі «Відновлювальна копія».',
  deleted: 'Усі записи видалено з цього пристрою.',
  putBackTitle: 'Повернути відновлювальну копію?',
  putBackBody: 'Поточні записи буде замінено відновлювальною копією. Цю дію не можна скасувати.',
  putBack: 'Повернути',
  putBackDone: 'Відновлювальну копію повернуто.',
  discardTitle: 'Видалити відновлювальну копію?',
  discardBody: 'Скасувати останнє відновлення чи видалення буде неможливо.',
  discard: 'Видалити копію',
  discarded: 'Відновлювальну копію видалено.',
  recoveryCopy: 'Відновлювальна копія',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'створено нещодавно'
        : daysAgo <= 0
          ? 'створено сьогодні'
          : daysAgo === 1
            ? 'створено вчора'
            : `створено ${days(daysAgo)} тому`;
    return `${animals(a)} і ${entries(e)}; копію ${made}.`;
  },
  undoRecoverySpoken: 'Скасувати за допомогою відновлювальної копії',
  discardSpoken: 'Видалити відновлювальну копію',
  plan: 'План',
  proActive: 'ScaleRota Pro активна на цьому пристрої.',
  freePlan: 'Безкоштовний план: одна тварина.',
  seePro: 'Докладніше про Pro',
  seeProSpoken: 'Докладніше про ScaleRota Pro',
  restorePurchases: 'Відновити покупки',
  reminders: 'Нагадування',
  feedingReminders: 'Нагадування про годування',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Використовується інтервал кожної тварини. Графіки не пропонуються.',
  yourRecords: 'Ваші записи',
  recordsStay: 'Записи залишаються на цьому пристрої.',
  statisticsNote: 'Анонімну статистику використання ввімкнено, доки ви не вимкнете її тут.',
  exportCsv: 'Експорт CSV',
  exported: (n) => `Експортовано записів: ${n}.`,
  saveBackup: 'Зберегти копію',
  saveBackupSpoken: 'Зберегти резервну копію',
  restoreBackup: 'Відновити копію',
  restoreBackupSpoken: 'Відновити з резервної копії',
  deleteAll: 'Видалити все',
  deleteAllSpoken: 'Видалити всі записи',
  about: 'Про застосунок',
  aboutBody:
    'ScaleRota — це журнал записів. Застосунок не дає ветеринарних порад, порад щодо здоров’я чи утримання та не тлумачить відмови від корму, линьки й зміни ваги. Якщо ви турбуєтеся про свою тварину, зверніться до ветеринара-герпетолога.',
  privacy: 'Приватність',
  support: 'Підтримка',
  version: (v) => `Версія ${v}`,

  sharingUnavailable: 'На цьому пристрої недоступне надсилання файлів.',
  exportTitle: 'Експорт журналу догляду',
  backupTitle: 'Зберегти резервну копію ScaleRota',
  fileTooLarge: 'Цей файл завеликий для резервної копії ScaleRota.',
  recoveryUnreadableNothing: 'Не вдалося прочитати відновлювальну копію. Нічого не змінено.',
  errNotBackup: 'Цей файл не є резервною копією ScaleRota.',
  errNewer: 'Цю копію створено в новішій версії ScaleRota.',
  errUnsupported: 'Ця версія резервної копії не підтримується.',
  errBackupInvalid: 'Резервна копія пошкоджена або неповна. Нічого не змінено.',
  errBackupTooLarge: 'Ця резервна копія завелика.',
  channelName: 'Дні годування',
  remindTitle: (name) => `День годування: ${name}`,
  remindBody: (n) => `Сьогодні завершується ваш інтервал (${days(n)}) від останнього запису про годування.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro активна.',
  proTitle: 'Місце для всього стелажа.',
  proReasonAnimals: 'Безкоштовно — одна тварина. Pro додає інших.',
  perks: {
    animals: ['Уся колекція', 'Усі тварини у списку. Безкоштовно — одна.'],
    reminders: [
      'Нагадування про годування',
      'Локальне сповіщення в кожен день годування за вашим інтервалом. Без облікового запису.',
    ],
    csv: ['Експорт у CSV', 'Історія годувань, линьок, ваги та догляду в будь-якій таблиці.'],
    backup: ['Резервні копії', 'Збережіть файл, яким керуєте ви, і відновіть його на новому телефоні.'],
  },
  proThanks: 'Дякуємо. На цьому пристрої відкрито всі функції.',
  loadingPrices: 'Завантаження цін',
  storeUnreachable:
    'Крамниця зараз недоступна. Перевірте з’єднання та спробуйте ще раз — ваші записи в будь-якому разі в безпеці.',
  subsUnavailable:
    'Підписки зараз недоступні в крамниці. Спробуйте пізніше — ваші записи в будь-якому разі в безпеці.',
  perYear: (price) => `${price} на рік`,
  perMonth: (price) => `${price} на місяць`,
  annualHint: 'Оформлює річну підписку через ваш обліковий запис крамниці',
  monthlyHint: 'Оформлює місячну підписку через ваш обліковий запис крамниці',
  waitingStore: 'Очікування відповіді крамниці',
  legal: (account) =>
    `Підписки поновлюються автоматично за вказаною ціною, доки їх не скасовано щонайменше за 24 години до кінця поточного періоду. Оплата стягується з вашого облікового запису (${account}). Керувати підпискою та скасувати її можна будь-коли в налаштуваннях крамниці. Ваші записи залишаються на цьому пристрої незалежно від наявності підписки.`,
  appleAccount: 'Обліковий запис Apple',
  googleAccount: 'обліковий запис Google Play',
  manageSub: 'Керувати підпискою',
  terms: 'Умови використання',
};

export default s;
