import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string =>
  n === 1 ? one : n >= 2 && n <= 4 ? few : many;
const dayCount = (n: number): string => `${n} ${pl(n, 'deň', 'dni', 'dní')}`;
const plantCount = (n: number): string => `${n} ${pl(n, 'rastlinu', 'rastliny', 'rastlín')}`;
const every = (n: number): string => (n === 1 ? 'každý deň' : `raz za ${dayCount(n)}`);

const s: Strings = {
  today: 'Dnes',
  addPlant: 'Pridať rastlinu',
  settings: 'Nastavenia',
  allWatered: 'Všetko poliate',
  nextUp: (name, due) => `Ďalšia: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Všetko poliate. Ďalšia: ${name}, ${due}`,
  needWater: (n) =>
    pl(n, 'rastlina potrebuje vodu', 'rastliny potrebujú vodu', 'rastlín potrebuje vodu'),
  needWaterSpoken: (n) => `Dnes treba poliať ${plantCount(n)}`,
  waterAll: 'Poliať všetko',
  waterOneSpoken: (name) => `Poliať: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Poliať 1 rastlinu' : `Poliať všetky rastliny (${n})`),
  waterNow: 'Poliať teraz',
  comingUp: 'Čoskoro',
  yourPlants: 'Vaše rastliny',
  due: (d) =>
    d < 0
      ? `${dayCount(-d)} po termíne`
      : d === 0
        ? 'Poliať dnes'
        : d === 1
          ? 'Zajtra'
          : `O ${dayCount(d)}`,
  everyShort: (n) => `po ${n} d.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Poliať',
  snoozeDay: 'Odložiť o deň',
  rowHintActions: 'Otvorí rastlinu. K dispozícii sú ďalšie akcie.',
  rowHintEdit: 'Upraviť rastlinu',
  wateredTodaySpoken: (name) => `${name}: dnes poliate`,
  emptyTitle: 'Zatiaľ žiadne rastliny',
  emptyBody: 'Pridajte rastlinu a dostanete pripomienku, keď bude potrebovať vodu.',
  wateredOne: (name) => `Poliate: ${name}`,
  wateredMany: (n) => `Poliate: ${n} ${pl(n, 'rastlina', 'rastliny', 'rastlín')}`,
  snoozedOne: (name) => `Odložené: ${name}`,
  undo: 'Späť',
  undoWatering: 'Vrátiť poliatie',
  undoSnooze: 'Vrátiť odloženie',

  plant: 'Rastlina',
  editPlant: 'Upraviť rastlinu',
  newPlant: 'Nová rastlina',
  name: 'Názov',
  namePlaceholder: 'Monstera, bazalka…',
  plantName: 'Názov rastliny',
  livesIn: 'Umiestnenie',
  spots: {
    living: 'Obývačka',
    bedroom: 'Spálňa',
    kitchen: 'Kuchyňa',
    bath: 'Kúpeľňa',
    office: 'Pracovňa',
    outdoor: 'Vonku',
  },
  waterEvery: 'Interval zálievky',
  days: dayCount,
  daysShort: (n) => `${n} d.`,
  daysBetweenSpoken: 'Počet dní medzi zálievkami',
  lastWatered: 'Posledná zálievka',
  ago: (n) => (n === 0 ? 'Dnes' : n === 1 ? 'Včera' : `Pred ${n} dňami`),
  daysSinceSpoken: 'Počet dní od poslednej zálievky',
  less: (what) => `Menej: ${what}`,
  more: (what) => `Viac: ${what}`,
  recentWaterings: 'Nedávne zálievky',
  wateredOnSpoken: (days) => `Dni zálievky: ${days}`,
  habit: (n) => `Polievate približne ${every(n)}`,
  useHabit: (n) => `Použiť ${dayCount(n)}`,
  nextWatering: 'Ďalšia zálievka',
  save: 'Uložiť',
  removePlant: 'Odstrániť rastlinu',
  removeTitle: (name) => `Odstrániť „${name}“?`,
  removeBody: 'Vymaže sa aj história zálievok.',
  keep: 'Ponechať',
  remove: 'Odstrániť',
  maxPlants: (max) =>
    `Do Leafcue sa zmestí najviac ${max} ${pl(max, 'rastlina', 'rastliny', 'rastlín')}.`,
  couldNotSave: 'Rastlinu sa nepodarilo uložiť.',
  errName: 'Pomenujte rastlinu.',
  errNameLong: (max) => `Názov musí mať menej ako ${max} ${pl(max, 'znak', 'znaky', 'znakov')}.`,
  errSpot: 'Vyberte, kde rastlina stojí.',
  errInterval: (min, max) => `Interval zálievky je ${min}–${max} dní.`,
  errDay: 'Vyberte platný deň poslednej zálievky.',
  errFuture: 'Posledná zálievka nemôže byť v budúcnosti.',

  reminders: 'Pripomienky',
  wateringReminders: 'Pripomienky zálievky',
  remindersHint: 'Jedno upozornenie v každý deň zálievky.',
  remindAt: 'Pripomenúť o',
  reminderTime: 'Čas pripomienky',
  notificationsOffTitle: 'Upozornenia sú vypnuté',
  notificationsOffBody:
    'Ak chcete dostávať pripomienky zálievky, povoľte v Nastaveniach upozornenia pre Leafcue.',
  notNow: 'Teraz nie',
  openSettings: 'Otvoriť Nastavenia',
  data: 'Údaje',
  saveBackup: 'Uložiť zálohu',
  restoreBackup: 'Obnoviť zálohu',
  saveBackupDialog: 'Uložiť zálohu Leafcue',
  about: 'O aplikácii',
  privacy: 'Súkromie',
  support: 'Podpora',
  deleteAllPlants: 'Vymazať všetky rastliny',
  deleteAllTitle: 'Vymazať všetky rastliny?',
  deleteAllBody: (n) =>
    `Vymažú sa rastliny (${n}) a ich história zálievok. Túto akciu nemožno vrátiť späť.`,
  cancel: 'Zrušiť',
  deleteAll: 'Vymazať všetko',
  nothingToBackUp: 'Nie je čo zálohovať',
  addFirst: 'Najprv pridajte rastlinu.',
  couldNotSaveBackup: 'Zálohu sa nepodarilo uložiť',
  tryAgain: 'Skúste to znova.',
  couldNotRestore: 'Obnovenie zlyhalo',
  couldNotRead: 'Tento súbor sa nepodarilo prečítať.',
  nothingToRestore: 'Nie je čo obnoviť',
  backupEmpty: 'Táto záloha neobsahuje žiadne rastliny.',
  restoreTitle: (n) => `Obnoviť ${plantCount(n)}?`,
  backupFrom: (date) => `Záloha z dátumu ${date}.`,
  restoreAdds: 'Rastliny zo zálohy sa pridajú do Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Vaša súčasná rastlina bude nahradená. Túto akciu nemožno vrátiť späť.'
      : `Vaše súčasné rastliny (${n}) budú nahradené. Túto akciu nemožno vrátiť späť.`,
  restore: 'Obnoviť',
  errNotBackup: 'Tento súbor nie je záloha Leafcue.',
  errNewerBackup: 'Túto zálohu vytvorila novšia verzia Leafcue. Najprv aplikáciu aktualizujte.',
  errTooManyInBackup: (max) =>
    `Záloha môže obsahovať najviac ${max} ${pl(max, 'rastlinu', 'rastliny', 'rastlín')}.`,
  errDamagedBackup: 'Niektoré rastliny v tejto zálohe sú poškodené, preto sa nič neobnovilo.',
  errBackupTooLarge: 'Tento súbor je na zálohu Leafcue priveľký.',
  errSharing: 'Zdieľanie súborov nie je v tomto zariadení dostupné.',
  footer: (version) =>
    `Leafcue ${version} · Bez reklám a účtu. Rastliny zostávajú v tomto zariadení.`,

  remindOneTitle: (name) => `${name}: čas poliať`,
  remindOneDue: (n) => `Poliať dnes · ${every(n)}`,
  remindOneLate: 'Stále čaká na vodu',
  remindManyTitle: (n) =>
    `${n} ${pl(n, 'rastlina potrebuje', 'rastliny potrebujú', 'rastlín potrebuje')} vodu`,
  remindManyBody: (names, more) => (more > 0 ? `${names} a ďalšie (${more})` : names),
};

export default s;
