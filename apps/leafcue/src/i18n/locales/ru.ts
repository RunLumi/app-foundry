import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const dayCount = (n: number): string => `${n} ${pl(n, 'день', 'дня', 'дней')}`;
const plantCount = (n: number): string => `${n} ${pl(n, 'растение', 'растения', 'растений')}`;
const every = (n: number): string => (n === 1 ? 'каждый день' : `раз в ${dayCount(n)}`);

const s: Strings = {
  today: 'Сегодня',
  addPlant: 'Добавить растение',
  settings: 'Настройки',
  allWatered: 'Всё полито',
  nextUp: (name, due) => `Далее: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Всё полито. Далее: ${name}, ${due}`,
  needWater: (n) => pl(n, 'растение ждёт полива', 'растения ждут полива', 'растений ждут полива'),
  needWaterSpoken: (n) => `Сегодня нужно полить ${plantCount(n)}`,
  waterAll: 'Полить все',
  waterOneSpoken: (name) => `Полить: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Полить 1 растение' : `Полить все ${plantCount(n)}`),
  waterNow: 'Полить сейчас',
  comingUp: 'Скоро',
  yourPlants: 'Ваши растения',
  due: (d) =>
    d < 0
      ? `Просрочено на ${dayCount(-d)}`
      : d === 0
        ? 'Полить сегодня'
        : d === 1
          ? 'Завтра'
          : `Через ${dayCount(d)}`,
  everyShort: (n) => `раз в ${n} дн.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Полить',
  snoozeDay: 'Отложить на день',
  rowHintActions: 'Открывает растение. Доступны другие действия.',
  rowHintEdit: 'Изменить растение',
  wateredTodaySpoken: (name) => `${name}: сегодня был полив`,
  emptyTitle: 'Пока нет растений',
  emptyBody: 'Добавьте растение и получите напоминание, когда ему понадобится вода.',
  wateredOne: (name) => `Полито: ${name}`,
  wateredMany: (n) => `Полито ${plantCount(n)}`,
  snoozedOne: (name) => `Отложено: ${name}`,
  undo: 'Отменить',
  undoWatering: 'Отменить полив',
  undoSnooze: 'Отменить откладывание',

  plant: 'Растение',
  editPlant: 'Изменить растение',
  newPlant: 'Новое растение',
  name: 'Название',
  namePlaceholder: 'Монстера, базилик…',
  plantName: 'Название растения',
  livesIn: 'Где стоит',
  spots: {
    living: 'Гостиная',
    bedroom: 'Спальня',
    kitchen: 'Кухня',
    bath: 'Ванная',
    office: 'Кабинет',
    outdoor: 'На улице',
  },
  waterEvery: 'Поливать раз в',
  days: dayCount,
  daysShort: (n) => `${n} дн.`,
  daysBetweenSpoken: 'Дней между поливами',
  lastWatered: 'Последний полив',
  ago: (n) => (n === 0 ? 'Сегодня' : n === 1 ? 'Вчера' : `${dayCount(n)} назад`),
  daysSinceSpoken: 'Дней с последнего полива',
  less: (what) => `Меньше: ${what}`,
  more: (what) => `Больше: ${what}`,
  recentWaterings: 'Недавние поливы',
  wateredOnSpoken: (days) => `Даты полива: ${days}`,
  habit: (n) => `Вы поливаете примерно ${every(n)}`,
  useHabit: (n) => `Выбрать ${n} дн.`,
  nextWatering: 'Следующий полив',
  save: 'Сохранить',
  removePlant: 'Удалить растение',
  removeTitle: (name) => `Удалить «${name}»?`,
  removeBody: 'История полива тоже будет удалена.',
  keep: 'Оставить',
  remove: 'Удалить',
  maxPlants: (max) => `Leafcue вмещает до ${max} ${pl(max, 'растения', 'растений', 'растений')}.`,
  couldNotSave: 'Не удалось сохранить растение.',
  errName: 'Дайте растению название.',
  errNameLong: (max) =>
    `Название должно быть короче ${max} ${pl(max, 'символа', 'символов', 'символов')}.`,
  errSpot: 'Выберите, где стоит растение.',
  errInterval: (min, max) => `Интервал полива: ${min}–${max} дн.`,
  errDay: 'Выберите корректный день последнего полива.',
  errFuture: 'Последний полив не может быть в будущем.',

  reminders: 'Напоминания',
  wateringReminders: 'Напоминания о поливе',
  remindersHint: 'Одно уведомление в каждый день полива.',
  remindAt: 'Напоминать в',
  reminderTime: 'Время напоминания',
  notificationsOffTitle: 'Уведомления выключены',
  notificationsOffBody:
    'Разрешите уведомления для Leafcue в Настройках, чтобы получать напоминания о поливе.',
  notNow: 'Не сейчас',
  openSettings: 'Открыть Настройки',
  data: 'Данные',
  saveBackup: 'Сохранить копию',
  restoreBackup: 'Восстановить копию',
  saveBackupDialog: 'Сохранить резервную копию Leafcue',
  about: 'О приложении',
  privacy: 'Конфиденциальность',
  support: 'Поддержка',
  deleteAllPlants: 'Удалить все растения',
  deleteAllTitle: 'Удалить все растения?',
  deleteAllBody: (n) =>
    n === 1
      ? '1 растение и история его полива будут удалены. Это действие нельзя отменить.'
      : `${plantCount(n)} и история их полива будут удалены. Это действие нельзя отменить.`,
  cancel: 'Отмена',
  deleteAll: 'Удалить все',
  nothingToBackUp: 'Нечего сохранять',
  addFirst: 'Сначала добавьте растение.',
  couldNotSaveBackup: 'Не удалось сохранить копию',
  tryAgain: 'Повторите попытку.',
  couldNotRestore: 'Не удалось восстановить',
  couldNotRead: 'Не удалось прочитать этот файл.',
  nothingToRestore: 'Нечего восстанавливать',
  backupEmpty: 'В этой копии нет растений.',
  restoreTitle: (n) => `Восстановить ${plantCount(n)}?`,
  backupFrom: (date) => `Резервная копия от ${date}.`,
  restoreAdds: 'Растения из копии будут добавлены в Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Ваше текущее растение будет заменено. Это действие нельзя отменить.'
      : `Ваши текущие растения (${n}) будут заменены. Это действие нельзя отменить.`,
  restore: 'Восстановить',
  errNotBackup: 'Этот файл не является резервной копией Leafcue.',
  errNewerBackup: 'Эта копия создана в более новой версии Leafcue. Сначала обновите приложение.',
  errTooManyInBackup: (max) =>
    `Резервная копия вмещает до ${max} ${pl(max, 'растения', 'растений', 'растений')}.`,
  errDamagedBackup: 'Некоторые растения в этой копии повреждены, поэтому ничего не восстановлено.',
  errBackupTooLarge: 'Этот файл слишком велик для резервной копии Leafcue.',
  errSharing: 'На этом устройстве недоступна отправка файлов.',
  footer: (version) =>
    `Leafcue ${version} · Без рекламы и аккаунта. Растения остаются на этом устройстве.`,

  remindOneTitle: (name) => `${name}: пора полить`,
  remindOneDue: (n) => `Полить сегодня · ${every(n)}`,
  remindOneLate: 'Всё ещё ждёт воды',
  remindManyTitle: (n) => `${plantCount(n)} ${pl(n, 'ждёт', 'ждут', 'ждут')} полива`,
  remindManyBody: (names, more) => (more > 0 ? `${names} и ещё ${more}` : names),
};

export default s;
