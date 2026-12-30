import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'dag', 'dagar');
const plants = (n: number): string => count(n, 'växt', 'växter');
/** Swedish ordinals end in :a for 1 and 2 (except 11 and 12), otherwise :e. */
const ordinal = (n: number): string => {
  const last = n % 10;
  const teen = n % 100 === 11 || n % 100 === 12;
  return `${n}:${(last === 1 || last === 2) && !teen ? 'a' : 'e'}`;
};
const every = (n: number): string =>
  n === 1 ? 'varje dag' : n === 2 ? 'varannan dag' : `var ${ordinal(n)} dag`;

const s: Strings = {
  today: 'I dag',
  addPlant: 'Lägg till växt',
  settings: 'Inställningar',
  allWatered: 'Allt är vattnat',
  nextUp: (name, due) => `Nästa: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Allt är vattnat. Nästa: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'växt behöver vatten' : 'växter behöver vatten'),
  needWaterSpoken: (n) => `${plants(n)} behöver vatten i dag`,
  waterAll: 'Vattna alla',
  waterOneSpoken: (name) => `Vattna ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Vattna 1 växt' : `Vattna alla ${n} växter`),
  waterNow: 'Vattna nu',
  comingUp: 'På gång',
  yourPlants: 'Dina växter',
  due: (d) =>
    d < 0
      ? `${days(-d)} försenad`
      : d === 0
        ? 'Vattnas i dag'
        : d === 1
          ? 'I morgon'
          : `Om ${d} dagar`,
  everyShort: (n) => (n === 1 ? 'varje dag' : n === 2 ? 'varannan d' : `var ${ordinal(n)} d`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Vattna',
  snoozeDay: 'Vänta en dag',
  rowHintActions: 'Öppnar växten. Fler åtgärder finns.',
  rowHintEdit: 'Redigera växt',
  wateredTodaySpoken: (name) => `${name} har vattnats i dag`,
  emptyTitle: 'Inga växter än',
  emptyBody: 'Lägg till en och få en påminnelse när den är törstig.',
  wateredOne: (name) => `Vattnade ${name}`,
  wateredMany: (n) => `Vattnade ${plants(n)}`,
  snoozedOne: (name) => `Sköt upp ${name}`,
  undo: 'Ångra',
  undoWatering: 'Ångra vattning',
  undoSnooze: 'Ångra uppskjutning',

  plant: 'Växt',
  editPlant: 'Redigera växt',
  newPlant: 'Ny växt',
  name: 'Namn',
  namePlaceholder: 'Monstera, basilika…',
  plantName: 'Växtens namn',
  livesIn: 'Står i',
  spots: {
    living: 'Vardagsrummet',
    bedroom: 'Sovrummet',
    kitchen: 'Köket',
    bath: 'Badrummet',
    office: 'Kontoret',
    outdoor: 'Utomhus',
  },
  waterEvery: 'Vattningsintervall',
  days,
  daysShort: (n) => `${n} d`,
  daysBetweenSpoken: 'Dagar mellan vattningar',
  lastWatered: 'Senast vattnad',
  ago: (n) => (n === 0 ? 'I dag' : n === 1 ? 'I går' : `För ${n} dagar sedan`),
  daysSinceSpoken: 'Dagar sedan senaste vattningen',
  less: (what) => `Minska: ${what}`,
  more: (what) => `Öka: ${what}`,
  recentWaterings: 'Senaste vattningarna',
  wateredOnSpoken: (list) => `Vattnad ${list}`,
  habit: (n) => `Du vattnar ungefär ${every(n)}`,
  useHabit: (n) => `Använd ${days(n)}`,
  nextWatering: 'Nästa vattning',
  save: 'Spara',
  removePlant: 'Ta bort växt',
  removeTitle: (name) => `Ta bort ${name}?`,
  removeBody: 'Vattningshistoriken raderas också.',
  keep: 'Behåll',
  remove: 'Ta bort',
  maxPlants: (max) => `Leafcue rymmer upp till ${plants(max)}.`,
  couldNotSave: 'Det gick inte att spara växten.',
  errName: 'Ge växten ett namn.',
  errNameLong: (max) => `Namnet måste vara kortare än ${max} tecken.`,
  errSpot: 'Välj var växten står.',
  errInterval: (min, max) => `Vattna med ${min}–${max} dagars mellanrum.`,
  errDay: 'Välj en giltig dag för senaste vattningen.',
  errFuture: 'Senaste vattningen kan inte ligga i framtiden.',

  reminders: 'Påminnelser',
  wateringReminders: 'Vattningspåminnelser',
  remindersHint: 'En avisering varje vattningsdag.',
  remindAt: 'Påminn mig kl.',
  reminderTime: 'Tid för påminnelse',
  notificationsOffTitle: 'Aviseringar är av',
  notificationsOffBody:
    'Tillåt aviseringar för Leafcue i Inställningar för att få vattningspåminnelser.',
  notNow: 'Inte nu',
  openSettings: 'Öppna Inställningar',
  data: 'Data',
  saveBackup: 'Spara säkerhetskopia',
  restoreBackup: 'Återställ säkerhetskopia',
  saveBackupDialog: 'Spara Leafcue-säkerhetskopia',
  about: 'Om',
  privacy: 'Integritet',
  support: 'Support',
  deleteAllPlants: 'Radera alla växter',
  deleteAllTitle: 'Radera alla växter?',
  deleteAllBody: (n) =>
    `${plants(n)} och ${n === 1 ? 'dess' : 'deras'} vattningshistorik raderas. Det går inte att ångra.`,
  cancel: 'Avbryt',
  deleteAll: 'Radera alla',
  nothingToBackUp: 'Inget att säkerhetskopiera',
  addFirst: 'Lägg till en växt först.',
  couldNotSaveBackup: 'Kunde inte spara säkerhetskopian',
  tryAgain: 'Försök igen.',
  couldNotRestore: 'Kunde inte återställa',
  couldNotRead: 'Det gick inte att läsa filen.',
  nothingToRestore: 'Inget att återställa',
  backupEmpty: 'Säkerhetskopian innehåller inga växter.',
  restoreTitle: (n) => `Återställ ${plants(n)}?`,
  backupFrom: (date) => `Säkerhetskopia från ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Växterna i säkerhetskopian läggs till i Leafcue.',
  restoreReplaces: (n) =>
    `${n === 1 ? 'Din nuvarande växt' : `Dina nuvarande ${n} växter`} ersätts. Det går inte att ångra.`,
  restore: 'Återställ',
  errNotBackup: 'Filen är inte en Leafcue-säkerhetskopia.',
  errNewerBackup:
    'Säkerhetskopian är gjord med en nyare version av Leafcue. Uppdatera appen först.',
  errTooManyInBackup: (max) => `En säkerhetskopia kan innehålla upp till ${plants(max)}.`,
  errDamagedBackup: 'Vissa växter i säkerhetskopian är skadade, så inget återställdes.',
  errBackupTooLarge: 'Filen är för stor för att vara en Leafcue-säkerhetskopia.',
  errSharing: 'Fildelning är inte tillgänglig på den här enheten.',
  footer: (version) =>
    `Leafcue ${version} · Inga annonser, inget konto. Växterna stannar på den här enheten.`,

  remindOneTitle: (name) => `${name} behöver vatten`,
  remindOneDue: (n) => `Vattnas i dag · ${every(n)}`,
  remindOneLate: 'Väntar fortfarande på vatten',
  remindManyTitle: (n) => `${plants(n)} behöver vatten`,
  remindManyBody: (names, more) => (more > 0 ? `${names} och ${more} till` : names),
};

export default s;
