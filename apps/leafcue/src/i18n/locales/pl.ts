import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string => {
  if (n === 1) return one;
  const d = n % 10;
  const h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const dayCount = (n: number): string => `${n} ${n === 1 ? 'dzień' : 'dni'}`;
const plantCount = (n: number): string => `${n} ${pl(n, 'roślinę', 'rośliny', 'roślin')}`;
const every = (n: number): string => (n === 1 ? 'codziennie' : `co ${n} dni`);

const s: Strings = {
  today: 'Dzisiaj',
  addPlant: 'Dodaj roślinę',
  settings: 'Ustawienia',
  allWatered: 'Wszystko podlane',
  nextUp: (name, due) => `Następna: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Wszystko podlane. Następna: ${name}, ${due}`,
  needWater: (n) =>
    pl(n, 'roślina czeka na wodę', 'rośliny czekają na wodę', 'roślin czeka na wodę'),
  needWaterSpoken: (n) => `Dzisiaj trzeba podlać ${plantCount(n)}`,
  waterAll: 'Podlej wszystkie',
  waterOneSpoken: (name) => `Podlej: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Podlej 1 roślinę' : `Podlej wszystkie ${plantCount(n)}`),
  waterNow: 'Do podlania',
  comingUp: 'Wkrótce',
  yourPlants: 'Twoje rośliny',
  due: (d) =>
    d < 0 ? `${dayCount(-d)} po terminie` : d === 0 ? 'Na dziś' : d === 1 ? 'Jutro' : `Za ${d} dni`,
  everyShort: (n) => `co ${n} d.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Podlej',
  snoozeDay: 'Odłóż o dzień',
  rowHintActions: 'Otwiera roślinę. Dostępne są inne czynności.',
  rowHintEdit: 'Edytuj roślinę',
  wateredTodaySpoken: (name) => `${name}: dzisiaj podlano`,
  emptyTitle: 'Nie masz jeszcze roślin',
  emptyBody: 'Dodaj roślinę, a dostaniesz przypomnienie, gdy będzie potrzebować wody.',
  wateredOne: (name) => `Podlano: ${name}`,
  wateredMany: (n) => `Podlano ${plantCount(n)}`,
  snoozedOne: (name) => `Odłożono: ${name}`,
  undo: 'Cofnij',
  undoWatering: 'Cofnij podlanie',
  undoSnooze: 'Cofnij odłożenie',

  plant: 'Roślina',
  editPlant: 'Edytuj roślinę',
  newPlant: 'Nowa roślina',
  name: 'Nazwa',
  namePlaceholder: 'Monstera, bazylia…',
  plantName: 'Nazwa rośliny',
  livesIn: 'Gdzie stoi',
  spots: {
    living: 'Salon',
    bedroom: 'Sypialnia',
    kitchen: 'Kuchnia',
    bath: 'Łazienka',
    office: 'Biuro',
    outdoor: 'Na zewnątrz',
  },
  waterEvery: 'Podlewaj co',
  days: dayCount,
  daysShort: (n) => `${n} d.`,
  daysBetweenSpoken: 'Dni między podlewaniami',
  lastWatered: 'Ostatnie podlanie',
  ago: (n) => (n === 0 ? 'Dzisiaj' : n === 1 ? 'Wczoraj' : `${n} dni temu`),
  daysSinceSpoken: 'Dni od ostatniego podlania',
  less: (what) => `Mniej: ${what}`,
  more: (what) => `Więcej: ${what}`,
  recentWaterings: 'Ostatnie podlewania',
  wateredOnSpoken: (days) => `Daty podlania: ${days}`,
  habit: (n) => `Podlewasz mniej więcej ${every(n)}`,
  useHabit: (n) => `Ustaw ${dayCount(n)}`,
  nextWatering: 'Następne podlewanie',
  save: 'Zapisz',
  removePlant: 'Usuń roślinę',
  removeTitle: (name) => `Usunąć „${name}”?`,
  removeBody: 'Historia podlewania też zostanie usunięta.',
  keep: 'Zachowaj',
  remove: 'Usuń',
  maxPlants: (max) =>
    `Leafcue mieści maksymalnie ${max} ${pl(max, 'roślinę', 'rośliny', 'roślin')}.`,
  couldNotSave: 'Nie udało się zapisać rośliny.',
  errName: 'Nadaj roślinie nazwę.',
  errNameLong: (max) => `Nazwa musi mieć mniej niż ${max} ${pl(max, 'znak', 'znaki', 'znaków')}.`,
  errSpot: 'Wybierz, gdzie stoi roślina.',
  errInterval: (min, max) => `Podlewaj co ${min}–${max} dni.`,
  errDay: 'Wybierz prawidłowy dzień ostatniego podlania.',
  errFuture: 'Ostatnie podlanie nie może być w przyszłości.',

  reminders: 'Przypomnienia',
  wateringReminders: 'Przypomnienia o podlewaniu',
  remindersHint: 'Jedno powiadomienie w każdy dzień podlewania.',
  remindAt: 'Przypominaj o',
  reminderTime: 'Godzina przypomnienia',
  notificationsOffTitle: 'Powiadomienia są wyłączone',
  notificationsOffBody:
    'Aby otrzymywać przypomnienia o podlewaniu, zezwól w Ustawieniach na powiadomienia Leafcue.',
  notNow: 'Nie teraz',
  openSettings: 'Otwórz Ustawienia',
  data: 'Dane',
  saveBackup: 'Zapisz kopię',
  restoreBackup: 'Przywróć kopię',
  saveBackupDialog: 'Zapisz kopię zapasową Leafcue',
  about: 'O aplikacji',
  privacy: 'Prywatność',
  support: 'Pomoc',
  deleteAllPlants: 'Usuń wszystkie rośliny',
  deleteAllTitle: 'Usunąć wszystkie rośliny?',
  deleteAllBody: (n) =>
    `Zostaną usunięte rośliny (${n}) i historia ich podlewania. Tej czynności nie można cofnąć.`,
  cancel: 'Anuluj',
  deleteAll: 'Usuń wszystkie',
  nothingToBackUp: 'Brak danych do zapisania',
  addFirst: 'Najpierw dodaj roślinę.',
  couldNotSaveBackup: 'Nie udało się zapisać kopii',
  tryAgain: 'Spróbuj ponownie.',
  couldNotRestore: 'Nie udało się przywrócić',
  couldNotRead: 'Nie udało się odczytać tego pliku.',
  nothingToRestore: 'Nie ma czego przywrócić',
  backupEmpty: 'Ta kopia nie zawiera roślin.',
  restoreTitle: (n) => `Przywrócić ${plantCount(n)}?`,
  backupFrom: (date) => `Kopia zapasowa z dnia ${date}.`,
  restoreAdds: 'Rośliny z kopii zostaną dodane do Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Twoja obecna roślina zostanie zastąpiona. Tej czynności nie można cofnąć.'
      : `Twoje obecne rośliny (${n}) zostaną zastąpione. Tej czynności nie można cofnąć.`,
  restore: 'Przywróć',
  errNotBackup: 'Ten plik nie jest kopią zapasową Leafcue.',
  errNewerBackup: 'Ta kopia powstała w nowszej wersji Leafcue. Najpierw zaktualizuj aplikację.',
  errTooManyInBackup: (max) =>
    `Kopia zapasowa może zawierać maksymalnie ${max} ${pl(max, 'roślinę', 'rośliny', 'roślin')}.`,
  errDamagedBackup: 'Niektóre rośliny w tej kopii są uszkodzone, więc niczego nie przywrócono.',
  errBackupTooLarge: 'Ten plik jest zbyt duży na kopię zapasową Leafcue.',
  errSharing: 'Udostępnianie plików nie jest dostępne na tym urządzeniu.',
  footer: (version) =>
    `Leafcue ${version} · Bez reklam i konta. Rośliny zostają na tym urządzeniu.`,

  remindOneTitle: (name) => `${name}: czas na podlanie`,
  remindOneDue: (n) => `Na dziś · ${every(n)}`,
  remindOneLate: 'Nadal czeka na wodę',
  remindManyTitle: (n) =>
    `${n} ${pl(n, 'roślina czeka', 'rośliny czekają', 'roślin czeka')} na wodę`,
  remindManyBody: (names, more) => (more > 0 ? `${names} i jeszcze ${more}` : names),
};

export default s;
