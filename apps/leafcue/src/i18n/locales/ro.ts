import type { Strings } from '../types.ts';

/** Romanian adds "de" before the noun when the last two digits are 00 or 20–99 (never for 0). */
const needsDe = (n: number): boolean => n !== 0 && (n % 100 === 0 || n % 100 >= 20);
const count = (n: number, one: string, many: string): string =>
  n === 1 ? `${n} ${one}` : `${n} ${needsDe(n) ? 'de ' : ''}${many}`;
const days = (n: number): string => count(n, 'zi', 'zile');
const plants = (n: number): string => count(n, 'plantă', 'plante');
const every = (n: number): string => (n === 1 ? 'în fiecare zi' : `la fiecare ${days(n)}`);

const s: Strings = {
  today: 'Azi',
  addPlant: 'Adaugă plantă',
  settings: 'Setări',
  allWatered: 'Toate sunt udate',
  nextUp: (name, due) => `Urmează: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Toate sunt udate. Urmează: ${name}, ${due}`,
  needWater: (n) =>
    n === 1 ? 'plantă are nevoie de apă' : `${needsDe(n) ? 'de ' : ''}plante au nevoie de apă`,
  needWaterSpoken: (n) => `${plants(n)} ${n === 1 ? 'are' : 'au'} nevoie de apă azi`,
  waterAll: 'Udă tot',
  waterOneSpoken: (name) => `Udă ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Udă 1 plantă' : `Udă toate cele ${plants(n)}`),
  waterNow: 'De udat acum',
  comingUp: 'Urmează',
  yourPlants: 'Plantele tale',
  due: (d) =>
    d < 0
      ? `Întârziere: ${days(-d)}`
      : d === 0
        ? 'De udat azi'
        : d === 1
          ? 'Mâine'
          : `Peste ${days(d)}`,
  everyShort: (n) => `la ${n} z`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Udă',
  snoozeDay: 'Amână o zi',
  rowHintActions: 'Deschide planta. Sunt disponibile mai multe acțiuni.',
  rowHintEdit: 'Editează planta',
  wateredTodaySpoken: (name) => `${name}: udată azi`,
  emptyTitle: 'Nicio plantă încă',
  emptyBody: 'Adaugă una și primești un memento când îi e sete.',
  wateredOne: (name) => `Ai udat: ${name}`,
  wateredMany: (n) => `Ai udat ${plants(n)}`,
  snoozedOne: (name) => `Ai amânat: ${name}`,
  undo: 'Anulează',
  undoWatering: 'Anulează udarea',
  undoSnooze: 'Anulează amânarea',

  plant: 'Plantă',
  editPlant: 'Editează planta',
  newPlant: 'Plantă nouă',
  name: 'Nume',
  namePlaceholder: 'Monstera, busuioc…',
  plantName: 'Numele plantei',
  livesIn: 'Stă în',
  spots: {
    living: 'Living',
    bedroom: 'Dormitor',
    kitchen: 'Bucătărie',
    bath: 'Baie',
    office: 'Birou',
    outdoor: 'Exterior',
  },
  waterEvery: 'Udare la fiecare',
  days,
  daysShort: (n) => `${n} z`,
  daysBetweenSpoken: 'Zile între udări',
  lastWatered: 'Ultima udare',
  ago: (n) => (n === 0 ? 'Azi' : n === 1 ? 'Ieri' : `Acum ${days(n)}`),
  daysSinceSpoken: 'Zile de la ultima udare',
  less: (what) => `Mai puțin: ${what}`,
  more: (what) => `Mai mult: ${what}`,
  recentWaterings: 'Udări recente',
  wateredOnSpoken: (list) => `Udată pe ${list}`,
  habit: (n) => `Uzi cam ${every(n)}`,
  // "de" would make a four-word chip, so 20 and up use the short unit.
  useHabit: (n) => (needsDe(n) ? `Folosește ${n} z` : `Folosește ${days(n)}`),
  nextWatering: 'Următoarea udare',
  save: 'Salvează',
  removePlant: 'Elimină planta',
  removeTitle: (name) => `Elimini ${name}?`,
  removeBody: 'Se șterge și istoricul udărilor.',
  keep: 'Păstrează',
  remove: 'Elimină',
  maxPlants: (max) => `Leafcue poate păstra cel mult ${plants(max)}.`,
  couldNotSave: 'Planta nu a putut fi salvată.',
  errName: 'Dă-i plantei un nume.',
  errNameLong: (max) => `Numele trebuie să aibă sub ${count(max, 'caracter', 'caractere')}.`,
  errSpot: 'Alege unde stă planta.',
  errInterval: (min, max) => `Udă la fiecare ${min}–${days(max)}.`,
  errDay: 'Alege o zi validă pentru ultima udare.',
  errFuture: 'Ultima udare nu poate fi în viitor.',

  reminders: 'Mementouri',
  wateringReminders: 'Mementouri de udare',
  remindersHint: 'O alertă în fiecare zi de udare.',
  remindAt: 'Amintește-mi la',
  reminderTime: 'Ora mementoului',
  notificationsOffTitle: 'Notificările sunt dezactivate',
  notificationsOffBody:
    'Permite notificările pentru Leafcue în Setări ca să primești mementouri de udare.',
  notNow: 'Nu acum',
  openSettings: 'Deschide Setări',
  data: 'Date',
  saveBackup: 'Salvează backup',
  restoreBackup: 'Restaurează backup',
  saveBackupDialog: 'Salvează backupul Leafcue',
  about: 'Despre',
  privacy: 'Confidențialitate',
  support: 'Asistență',
  deleteAllPlants: 'Șterge toate plantele',
  deleteAllTitle: 'Ștergi toate plantele?',
  deleteAllBody: (n) =>
    n === 1
      ? '1 plantă și istoricul udărilor ei vor fi șterse. Acțiunea nu poate fi anulată.'
      : `${plants(n)} și istoricul udărilor lor vor fi șterse. Acțiunea nu poate fi anulată.`,
  cancel: 'Anulează',
  deleteAll: 'Șterge tot',
  nothingToBackUp: 'Nimic de salvat',
  addFirst: 'Adaugă mai întâi o plantă.',
  couldNotSaveBackup: 'Backupul nu a putut fi salvat',
  tryAgain: 'Încearcă din nou.',
  couldNotRestore: 'Restaurarea nu a reușit',
  couldNotRead: 'Fișierul nu a putut fi citit.',
  nothingToRestore: 'Nimic de restaurat',
  backupEmpty: 'Acest backup nu conține plante.',
  restoreTitle: (n) => `Restaurezi ${plants(n)}?`,
  backupFrom: (date) => `Backup din ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Plantele din backup se adaugă în Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Planta actuală va fi înlocuită. Acțiunea nu poate fi anulată.'
      : `Cele ${plants(n)} actuale vor fi înlocuite. Acțiunea nu poate fi anulată.`,
  restore: 'Restaurează',
  errNotBackup: 'Fișierul nu este un backup Leafcue.',
  errNewerBackup:
    'Backupul a fost creat de o versiune Leafcue mai nouă. Actualizează mai întâi aplicația.',
  errTooManyInBackup: (max) => `Un backup poate conține cel mult ${plants(max)}.`,
  errDamagedBackup:
    'Unele plante din acest backup sunt deteriorate, așa că nu s-a restaurat nimic.',
  errBackupTooLarge: 'Fișierul este prea mare pentru a fi un backup Leafcue.',
  errSharing: 'Partajarea fișierelor nu este disponibilă pe acest dispozitiv.',
  footer: (version) =>
    `Leafcue ${version} · Fără reclame, fără cont. Plantele rămân pe acest dispozitiv.`,

  remindOneTitle: (name) => `${name} are nevoie de apă`,
  remindOneDue: (n) => `De udat azi · ${every(n)}`,
  remindOneLate: 'Încă așteaptă apă',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'are' : 'au'} nevoie de apă`,
  remindManyBody: (names, more) => (more > 0 ? `${names} și încă ${more}` : names),
};

export default s;
