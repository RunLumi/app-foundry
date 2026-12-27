import type { Strings } from '../types.ts';

const form = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
};
const count = (n: number, one: string, few: string, many: string): string =>
  `${n} ${form(n, one, few, many)}`;
const days = (n: number): string => count(n, 'dan', 'dana', 'dana');
const plants = (n: number): string => count(n, 'biljka', 'biljke', 'biljaka');
/** Accusative, for "restore/water N plants". */
const plantsAcc = (n: number): string => count(n, 'biljku', 'biljke', 'biljaka');
const everyDays = (n: number): string =>
  n === 1 ? 'svaki dan' : `${form(n, 'svaki', 'svaka', 'svakih')} ${days(n)}`;

const s: Strings = {
  today: 'Danas',
  addPlant: 'Dodaj biljku',
  settings: 'Postavke',
  allWatered: 'Sve je zaliveno',
  nextUp: (name, due) => `Sljedeće: ${name} · ${due.toLocaleLowerCase('hr')}`,
  allWateredSpoken: (name, due) => `Sve je zaliveno. Sljedeće: ${name}, ${due}`,
  needWater: (n) => form(n, 'biljka treba vodu', 'biljke trebaju vodu', 'biljaka treba vodu'),
  needWaterSpoken: (n) => `${plants(n)} ${form(n, 'treba', 'trebaju', 'treba')} vodu danas`,
  waterAll: 'Zalij sve',
  waterOneSpoken: (name) => `Zalij: ${name}`,
  waterAllSpoken: (n) => `Zalij sve: ${plants(n)}`,
  waterNow: 'Zalij sada',
  comingUp: 'Uskoro',
  yourPlants: 'Vaše biljke',
  due: (d) =>
    d < 0 ? `Kasni ${days(-d)}` : d === 0 ? 'Na redu danas' : d === 1 ? 'Sutra' : `Za ${days(d)}`,
  everyShort: (n) => (n === 1 ? 'svaki dan' : `${form(n, 'svaki', 'svaka', 'svakih')} ${n} d`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${everyDays(n)}`,
  water: 'Zalij',
  snoozeDay: 'Odgodi za dan',
  rowHintActions: 'Otvara biljku. Dostupne su i druge radnje.',
  rowHintEdit: 'Uredi biljku',
  wateredTodaySpoken: (name) => `${name}: zaliveno danas`,
  emptyTitle: 'Još nema biljaka',
  emptyBody: 'Dodajte jednu i dobit ćete podsjetnik kad ožedni.',
  wateredOne: (name) => `Zaliveno: ${name}`,
  wateredMany: (n) => `Zaliveno: ${plants(n)}`,
  snoozedOne: (name) => `Odgođeno: ${name}`,
  undo: 'Poništi',
  undoWatering: 'Poništi zalijevanje',
  undoSnooze: 'Poništi odgodu',

  plant: 'Biljka',
  editPlant: 'Uredi biljku',
  newPlant: 'Nova biljka',
  name: 'Naziv',
  namePlaceholder: 'Monstera, bosiljak…',
  plantName: 'Naziv biljke',
  livesIn: 'Nalazi se',
  spots: {
    living: 'Dnevni boravak',
    bedroom: 'Spavaća soba',
    kitchen: 'Kuhinja',
    bath: 'Kupaonica',
    office: 'Ured',
    outdoor: 'Vani',
  },
  waterEvery: 'Zalijevati svakih',
  days,
  daysShort: (n) => `${n} d`,
  daysBetweenSpoken: 'Broj dana između zalijevanja',
  lastWatered: 'Zadnje zalijevanje',
  ago: (n) => (n === 0 ? 'Danas' : n === 1 ? 'Jučer' : `Prije ${days(n)}`),
  daysSinceSpoken: 'Broj dana od zadnjeg zalijevanja',
  less: (what) => `Manje: ${what}`,
  more: (what) => `Više: ${what}`,
  recentWaterings: 'Nedavna zalijevanja',
  wateredOnSpoken: (dates) => `Zalijevano: ${dates}`,
  habit: (n) => `Zalijevate otprilike ${everyDays(n)}`,
  useHabit: (n) => `Koristi ${days(n)}`,
  nextWatering: 'Sljedeće zalijevanje',
  save: 'Spremi',
  removePlant: 'Ukloni biljku',
  removeTitle: (name) => `Ukloniti: ${name}?`,
  removeBody: 'Briše se i povijest zalijevanja.',
  keep: 'Zadrži',
  remove: 'Ukloni',
  maxPlants: (max) => `Leafcue može sadržavati najviše ${plantsAcc(max)}.`,
  couldNotSave: 'Spremanje biljke nije uspjelo.',
  errName: 'Dajte biljci naziv.',
  errNameLong: (max) => `Naziv mora biti kraći od ${count(max, 'znaka', 'znaka', 'znakova')}.`,
  errSpot: 'Odaberite gdje se biljka nalazi.',
  errInterval: (min, max) => `Zalijevanje svakih ${min}–${max} dana.`,
  errDay: 'Odaberite valjan dan zadnjeg zalijevanja.',
  errFuture: 'Zadnje zalijevanje ne može biti u budućnosti.',

  reminders: 'Podsjetnici',
  wateringReminders: 'Podsjetnici za zalijevanje',
  remindersHint: 'Jedna obavijest svakog dana zalijevanja.',
  remindAt: 'Podsjeti me u',
  reminderTime: 'Vrijeme podsjetnika',
  notificationsOffTitle: 'Obavijesti su isključene',
  notificationsOffBody:
    'Dopustite obavijesti za Leafcue u Postavkama kako biste primali podsjetnike za zalijevanje.',
  notNow: 'Ne sada',
  openSettings: 'Otvori postavke',
  data: 'Podaci',
  saveBackup: 'Spremi kopiju',
  restoreBackup: 'Vrati kopiju',
  saveBackupDialog: 'Spremi sigurnosnu kopiju Leafcue',
  about: 'O aplikaciji',
  privacy: 'Privatnost',
  support: 'Podrška',
  deleteAllPlants: 'Izbriši sve biljke',
  deleteAllTitle: 'Izbrisati sve biljke?',
  deleteAllBody: (n) =>
    `Bit će izbrisano: ${plants(n)} i povijest zalijevanja. To se ne može poništiti.`,
  cancel: 'Odustani',
  deleteAll: 'Izbriši sve',
  nothingToBackUp: 'Nema podataka za kopiju',
  addFirst: 'Najprije dodajte biljku.',
  couldNotSaveBackup: 'Spremanje kopije nije uspjelo',
  tryAgain: 'Pokušajte ponovno.',
  couldNotRestore: 'Vraćanje nije uspjelo',
  couldNotRead: 'Datoteku nije moguće pročitati.',
  nothingToRestore: 'Nema ničega za vraćanje',
  backupEmpty: 'U ovoj kopiji nema biljaka.',
  restoreTitle: (n) => `Vratiti ${plantsAcc(n)}?`,
  backupFrom: (date) => `Sigurnosna kopija od ${date}.`,
  restoreAdds: 'Biljke iz kopije dodaju se u Leafcue.',
  restoreReplaces: (n) =>
    `${form(n, 'Vaša trenutačna', 'Vaše trenutačne', 'Vaših trenutačnih')} ${plants(n)} bit će ${form(n, 'zamijenjena', 'zamijenjene', 'zamijenjeno')}. To se ne može poništiti.`,
  restore: 'Vrati',
  errNotBackup: 'Ta datoteka nije sigurnosna kopija aplikacije Leafcue.',
  errNewerBackup:
    'Ovu je kopiju izradila novija verzija aplikacije Leafcue. Najprije ažurirajte aplikaciju.',
  errTooManyInBackup: (max) => `Kopija može sadržavati najviše ${plantsAcc(max)}.`,
  errDamagedBackup: 'Neke su biljke u ovoj kopiji oštećene pa ništa nije vraćeno.',
  errBackupTooLarge: 'Ta je datoteka prevelika da bi bila sigurnosna kopija aplikacije Leafcue.',
  errSharing: 'Dijeljenje datoteka nije dostupno na ovom uređaju.',
  footer: (version) => `Leafcue ${version} · Bez oglasa i računa. Biljke ostaju na ovom uređaju.`,

  remindOneTitle: (name) => `${name} treba vodu`,
  remindOneDue: (n) => `Na redu danas · ${everyDays(n)}`,
  remindOneLate: 'Još čeka na vodu',
  remindManyTitle: (n) => `${plants(n)} ${form(n, 'treba', 'trebaju', 'treba')} vodu`,
  remindManyBody: (names, more) => (more > 0 ? `${names} i još ${more}` : names),
};

export default s;
