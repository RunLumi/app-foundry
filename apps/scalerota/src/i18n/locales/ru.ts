import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const days = (n: number): string => `${n} ${pl(n, 'день', 'дня', 'дней')}`;
const entries = (n: number): string => `${n} ${pl(n, 'запись', 'записи', 'записей')}`;
const animals = (n: number): string => `${n} ${pl(n, 'животное', 'животных', 'животных')}`;
const weighIns = (n: number): string => `${n} ${pl(n, 'взвешивание', 'взвешивания', 'взвешиваний')}`;

const s: Strings = {
  titleAnimal: 'Животное',
  titleLogEntry: 'Запись',
  titleSettings: 'Настройки',

  save: 'Сохранить',
  saveChanges: 'Сохранить изменения',
  cancel: 'Отмена',
  delete: 'Удалить',
  close: 'Закрыть',
  back: 'Назад',
  backToRoster: 'Назад к списку животных',
  undo: 'Отменить',
  optional: 'Необязательно',
  notInRecords: 'Этого животного больше нет в ваших записях.',
  somethingWrong: 'Что-то пошло не так.',

  sex: { unknown: 'Неизвестно', female: 'Самка', male: 'Самец' },
  eventKind: { feed: 'Кормление', shed: 'Линька', weight: 'Вес', care: 'Уход за террариумом', note: 'Заметка' },
  outcome: { eaten: 'Съедено', refused: 'Отказ', regurgitated: 'Срыгивание' },
  shedKind: { complete: 'Полная', partial: 'Частичная', stuck: 'Отмечены остатки кожи' },
  careKind: {
    'spot-clean': 'Локальная уборка',
    'full-clean': 'Полная уборка',
    substrate: 'Замена грунта',
    water: 'Замена воды',
    lighting: 'Замена лампы / UVB',
    other: 'Другое',
  },
  feedWord: {
    overdue: 'Срок прошёл',
    today: 'День кормления',
    upcoming: 'По графику',
    unlogged: 'Нет кормлений',
    'no-interval': 'Без интервала',
  },
  logKind: {
    feed: 'Записать кормление',
    shed: 'Записать линьку',
    weight: 'Записать вес',
    care: 'Записать уход',
    note: 'Добавить заметку',
  },

  grams: (n) => `${n} г`,
  cm: (n) => `${n} см`,
  feedItems: (count, item) => `${count} × ${item}`,
  feedCount: (count) => `${count} шт.`,

  relDays: (d) => {
    if (d === 0) return 'сегодня';
    if (d === 1) return 'вчера';
    if (d > 1) return `${days(d)} назад`;
    if (d === -1) return 'завтра';
    return `через ${days(-d)}`;
  },

  quick: { fed: 'Корм', refused: 'Отказ', shed: 'Линька', weigh: 'Вес' },
  logFedSpoken: (name) => `Записать кормление сегодня: ${name}`,
  logRefusedSpoken: (name) => `Записать отказ от корма сегодня: ${name}`,
  logShedSpoken: (name) => `Записать линьку сегодня: ${name}`,
  logWeightSpoken: (name) => `Записать вес: ${name}`,
  fedLogged: (name) => `Кормление записано: ${name}`,
  refusedLogged: (name) => `Отказ записан: ${name}`,
  shedLogged: (name) => `Линька записана: ${name}`,
  entrySaveFailed: 'Не удалось сохранить запись.',
  entryRemoveFailed: 'Не удалось удалить запись.',
  refusedLast: (n) => (n === 1 ? 'Отказ от последнего корма' : `Отказов подряд: ${n}`),
  lastShedWhen: (when) => `Последняя линька: ${when}`,
  lastWeightIs: (weight) => `Последний вес: ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `Кормление сегодня: ${n}`,
  pastFeeding: (n) => `Срок кормления прошёл: ${n}`,
  settings: 'Настройки',
  addAnimal: 'Добавить животное',
  rosterKicker: (date) => `Список · ${date}`,
  yourAnimals: 'Ваши животные',
  recordsOpenFailed: (detail) => `Не удалось открыть записи: ${detail}`,
  loadingRecords: 'Загрузка записей',
  emptyTitle: 'Подпишите первый террариум.',
  emptyBody: 'Нажимайте «Корм», «Отказ», «Линька» или «Вес» на карточке. Всё на этом устройстве, без аккаунта.',
  noEnclosure: 'Нет метки террариума',
  mealFigure: (d) => `${d} дн`,
  noMealCaption: 'кормлений нет',
  sinceMealCaption: 'после еды',
  aboutNumbers: 'Об этих числах',
  aboutNumbersBody:
    'Дни кормления рассчитываются только по вашим интервалам. ScaleRota не оценивает здоровье; если вас что-то беспокоит, обратитесь к ветеринару-герпетологу.',
  freeLimitNote: 'Бесплатно — одно животное. Pro добавляет других животных, напоминания, экспорт и резервные копии.',
  tileHint: 'Открывает журнал ухода. Действия: записать кормление, отказ, линьку или вес.',

  sinceMeal: (d) => {
    if (d === null) return 'Кормлений не записано';
    if (d < 0) return 'Последнее кормление датировано будущим';
    if (d === 0) return 'Еда была сегодня';
    return `${days(d)} с последней еды`;
  },
  feedOverdue: (n) => `День кормления был ${days(n)} назад`,
  feedToday: 'Сегодня день кормления',
  feedTomorrow: 'Следующее кормление завтра',
  feedIn: (n) => `Следующее кормление через ${days(n)}`,
  feedUnlogged: 'Запишите кормление, чтобы начать отсчёт интервала',
  feedNoInterval: 'Интервал кормления не задан',
  noWeight: 'Вес не записан',
  weightOn: (weight, date) => `${weight}, ${date}`,
  weightSame: (weight) => `${weight} · как в прошлый раз`,
  weightChange: (weight, change, date) => `${weight} · ${change} с ${date}`,
  chartSpoken: (n, min, max, latest) => `Вес, ${weighIns(n)}, от ${min} до ${max}, последний ${latest}`,
  chartSameSpoken: (n, weight) => `Вес, ${weighIns(n)}, все по ${weight}`,
  chartMin: (weight) => `мин. ${weight}`,
  chartMax: (weight) => `макс. ${weight}`,

  sinceDate: (date) => `с ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Каждый день (ваша настройка)' : `${pl(n, 'Каждый', 'Каждые', 'Каждые')} ${days(n)} (ваша настройка)`,
  setIntervalHint: 'Задайте интервал, чтобы видеть дни кормления',
  editName: (name) => `Изменить: ${name}`,
  careLog: 'Журнал ухода',
  careLogCount: (n) => `Журнал ухода · ${n}`,
  statLastMeal: 'Последняя еда',
  eatenWhen: (when) => `Съедено: ${when}`,
  noEatenFeeding: 'Нет записей о съеденном корме',
  statNextFeeding: 'Следующее кормление',
  statRefusals: 'Отказы подряд',
  none: 'Нет',
  fromLatestFeeding: 'По последней записи о кормлении',
  statSheds: 'Линьки',
  lastShedOn: (date) => `Последняя: ${date}`,
  noShed: 'Линьки не записаны',
  shedGaps: (list) => `Дней между недавними линьками: ${list}`,
  shedGapsHint: 'Промежутки появятся после двух линек',
  statWeight: 'Вес',
  lastWeighIns: (n) => `Последние взвешивания: ${n}`,
  latestVsPrevious: 'Последнее и предыдущее',
  notHealth:
    'Отражает ваши записи, а не состояние здоровья. Если вас что-то беспокоит, обратитесь к ветеринару-герпетологу.',
  filterCareLog: 'Фильтр журнала ухода',
  all: 'Все',
  showAll: (n) => `Показать все записи, ${n}`,
  showKind: (kind, n) => `Показать записи «${kind}», ${n}`,
  nothingLogged: 'Пока нет записей.',
  logEntry: 'Добавить запись',
  logEntrySpoken: 'Добавить запись',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Изменить эту запись',

  errInterval: (max) => `Интервал кормления — целое число дней от 1 до ${max}.`,
  animalSaveFailed: 'Не удалось сохранить животное.',
  animalDeleteFailed: 'Не удалось удалить животное.',
  deleteAnimalTitle: (name) => `Удалить «${name}»?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Это действие нельзя отменить.'
      : `Также будут удалены записи в журнале: ${n}. Это действие нельзя отменить.`,
  addToRoster: 'Добавить в список',
  name: 'Имя',
  namePh: 'например, Манго',
  species: 'Вид',
  speciesPh: 'Необязательно, например королевский питон',
  morph: 'Морфа',
  sexLabel: 'Пол',
  sinceField: 'Дата рождения или приобретения (необязательно)',
  enclosure: 'Метка террариума',
  enclosurePh: 'Необязательно, например: Стойка A · Бокс 3',
  enclosureHelp: 'Отображается на этикетке карточки.',
  interval: 'Интервал кормления (дни)',
  intervalHelp: 'Ваш собственный график, отсчёт от последнего кормления. Приложение его не предлагает.',
  notes: 'Заметки',
  notesPh: 'Всё, что хотите сохранить',
  deleteAnimal: 'Удалить животное',
  deleteAnimalSpoken: 'Удалить животное и его журнал',
  deleteAnimalHint: 'Удаляет весь журнал ухода с этого устройства',

  chooseEntryDate: 'Выберите дату записи.',
  errGramsRequired: 'Введите вес в целых граммах.',
  entryDeleteFailed: 'Не удалось удалить запись.',
  deleteEntryTitle: 'Удалить эту запись?',
  deleteEntryBody: (kind, date, detail) =>
    `Запись «${kind}», ${date} (${detail}), будет удалена. Это действие нельзя отменить.`,
  entryType: 'Тип записи',
  date: 'Дата',
  foodItem: 'Кормовой объект',
  foodItemPh: 'Необязательно, например крысёнок',
  howMany: 'Количество',
  outcomeLabel: 'Результат',
  weightGrams: 'Вес (граммы)',
  weightPh: (example) => `например, ${example}`,
  weightHelp: 'Только целые граммы.',
  lengthCm: 'Длина (см)',
  lengthPh: (example) => `Необязательно, например ${example}`,
  lengthHelp: 'Не более одного знака после запятой.',
  note: 'Заметка',
  noteRequired: 'Заметка (обязательно)',
  notePh: 'Что вы хотите запомнить?',
  deleteEntry: 'Удалить запись',
  deleteEntrySpoken: 'Удалить эту запись',

  errNameRequired: 'Дайте животному имя.',
  errTooLong: (max) => `Количество символов должно быть меньше ${max}.`,
  errNoteRequired: 'Напишите заметку для этой записи.',
  errGramsFormat: (example) => `Введите вес в целых граммах, например ${example}.`,
  errGramsMin: 'Вес должен быть не меньше 1 г.',
  errTooLarge: 'Это число слишком большое.',
  errLengthFormat: (example) => `Введите длину в см, не более одного знака после запятой, например ${example}.`,
  errLengthMin: 'Длина должна быть больше 0 см.',
  errCount: (max) => `Количество — целое число от 1 до ${max}.`,
  errDate: 'Выберите корректную дату.',

  dateHint: 'Открывает выбор даты',
  notSet: 'не задано',
  chooseDate: 'Выбрать дату',
  clearField: (label) => `Очистить поле «${label}»`,
  dismiss: 'Закрыть сообщение',
  undoSpoken: (message) => `Отменить: ${message}`,
  undoAvailable: (message) => `${message}. Можно отменить.`,

  recoveryUnreadable: 'Не удалось прочитать восстановительную копию.',
  remindersOff: 'Напоминания выключены.',
  remindersOn: 'Вы получите напоминание в каждый день кормления для животных с заданным интервалом.',
  notificationsBlocked: 'Уведомления для ScaleRota отключены в настройках системы.',
  restoreTitle: 'Заменить все записи?',
  backupHas: (a, e) => `В этой резервной копии: ${animals(a)} и ${entries(e)}.`,
  backupMade: (date) => `Дата создания: ${date}.`,
  restoreReplaces: 'Всё, что сейчас есть в ScaleRota, будет заменено.',
  recoveryNote: 'Восстановительная копия текущих записей останется на этом устройстве, пока вы её не удалите.',
  replace: 'Заменить',
  restoreCancelled: 'Восстановление отменено. Ничего не изменено.',
  restoredUndo: 'Копия восстановлена. Отменить можно в разделе «Восстановительная копия».',
  restored: 'Копия восстановлена.',
  deleteAllTitle: 'Удалить все записи?',
  deleteAllBody:
    'Все животные и записи на этом устройстве будут удалены. Восстановительная копия останется на устройстве, пока вы её не удалите. Файлы, экспортированные в другие места, не затрагиваются.',
  deleteEverything: 'Удалить всё',
  deletedUndo: 'Все записи удалены. Отменить можно в разделе «Восстановительная копия».',
  deleted: 'Все записи удалены с этого устройства.',
  putBackTitle: 'Вернуть восстановительную копию?',
  putBackBody: 'Текущие записи будут заменены восстановительной копией. Это действие нельзя отменить.',
  putBack: 'Вернуть',
  putBackDone: 'Восстановительная копия возвращена.',
  discardTitle: 'Удалить восстановительную копию?',
  discardBody: 'Отменить последнее восстановление или удаление будет невозможно.',
  discard: 'Удалить копию',
  discarded: 'Восстановительная копия удалена.',
  recoveryCopy: 'Восстановительная копия',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'создана недавно'
        : daysAgo <= 0
          ? 'создана сегодня'
          : daysAgo === 1
            ? 'создана вчера'
            : `создана ${days(daysAgo)} назад`;
    return `${animals(a)} и ${entries(e)}; копия ${made}.`;
  },
  undoRecoverySpoken: 'Отменить с помощью восстановительной копии',
  discardSpoken: 'Удалить восстановительную копию',
  plan: 'Тариф',
  proActive: 'ScaleRota Pro активна на этом устройстве.',
  freePlan: 'Бесплатный тариф: одно животное.',
  seePro: 'Подробнее о Pro',
  seeProSpoken: 'Подробнее о ScaleRota Pro',
  restorePurchases: 'Восстановить покупки',
  reminders: 'Напоминания',
  feedingReminders: 'Напоминания о кормлении',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Используется интервал каждого животного. Графики не предлагаются.',
  yourRecords: 'Ваши записи',
  recordsStay: 'Записи остаются на этом устройстве.',
  statisticsNote: 'Анонимная статистика использования включена, пока вы не отключите её здесь.',
  exportCsv: 'Экспорт CSV',
  exported: (n) => `Экспортировано записей: ${n}.`,
  saveBackup: 'Сохранить копию',
  saveBackupSpoken: 'Сохранить резервную копию',
  restoreBackup: 'Восстановить копию',
  restoreBackupSpoken: 'Восстановить из резервной копии',
  deleteAll: 'Удалить все',
  deleteAllSpoken: 'Удалить все записи',
  about: 'О приложении',
  aboutBody:
    'ScaleRota — это журнал записей. Приложение не даёт ветеринарных советов, советов о здоровье или содержании и не толкует отказы от корма, линьки и изменения веса. Если вы беспокоитесь о своём животном, обратитесь к ветеринару-герпетологу.',
  privacy: 'Конфиденциальность',
  support: 'Поддержка',
  version: (v) => `Версия ${v}`,

  sharingUnavailable: 'На этом устройстве недоступна отправка файлов.',
  exportTitle: 'Экспорт журнала ухода',
  backupTitle: 'Сохранить резервную копию ScaleRota',
  fileTooLarge: 'Этот файл слишком велик для резервной копии ScaleRota.',
  recoveryUnreadableNothing: 'Не удалось прочитать восстановительную копию. Ничего не изменено.',
  errNotBackup: 'Этот файл не является резервной копией ScaleRota.',
  errNewer: 'Эта копия создана в более новой версии ScaleRota.',
  errUnsupported: 'Эта версия резервной копии не поддерживается.',
  errBackupInvalid: 'Резервная копия повреждена или неполна. Ничего не изменено.',
  errBackupTooLarge: 'Эта резервная копия слишком велика.',
  channelName: 'Дни кормления',
  remindTitle: (name) => `День кормления: ${name}`,
  remindBody: (n) => `Сегодня заканчивается ваш интервал (${days(n)}) с последней записи о кормлении.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro активна.',
  proTitle: 'Место для всего стеллажа.',
  proReasonAnimals: 'Бесплатно — одно животное. Pro добавляет других.',
  perks: {
    animals: ['Вся коллекция', 'Все животные в списке. Бесплатно — одно.'],
    reminders: [
      'Напоминания о кормлении',
      'Локальное уведомление в каждый день кормления по вашему интервалу. Без аккаунта.',
    ],
    csv: ['Экспорт в CSV', 'История кормлений, линек, веса и ухода в любой таблице.'],
    backup: ['Резервные копии', 'Сохраните файл, которым управляете вы, и восстановите его на новом телефоне.'],
  },
  proThanks: 'Спасибо. На этом устройстве открыты все функции.',
  loadingPrices: 'Загрузка цен',
  storeUnreachable:
    'Магазин сейчас недоступен. Проверьте подключение и повторите попытку — ваши записи в любом случае в сохранности.',
  subsUnavailable:
    'Подписки сейчас недоступны в магазине. Повторите попытку позже — ваши записи в любом случае в сохранности.',
  perYear: (price) => `${price} в год`,
  perMonth: (price) => `${price} в месяц`,
  annualHint: 'Оформляет годовую подписку через вашу учётную запись магазина',
  monthlyHint: 'Оформляет месячную подписку через вашу учётную запись магазина',
  waitingStore: 'Ожидание ответа магазина',
  legal: (account) =>
    `Подписки продлеваются автоматически по указанной цене, пока не будут отменены не менее чем за 24 часа до окончания текущего периода. Оплата списывается с вашей учётной записи (${account}). Управлять подпиской и отменить её можно в любое время в настройках магазина. Ваши записи остаются на этом устройстве независимо от наличия подписки.`,
  appleAccount: 'Аккаунт Apple',
  googleAccount: 'аккаунт Google Play',
  manageSub: 'Управление подпиской',
  terms: 'Условия использования',
};

export default s;
