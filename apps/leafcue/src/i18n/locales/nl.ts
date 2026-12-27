import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'dag', 'dagen');
const plants = (n: number): string => count(n, 'plant', 'planten');
const every = (n: number): string => (n === 1 ? 'elke dag' : `elke ${n} dagen`);

const s: Strings = {
  today: 'Vandaag',
  addPlant: 'Plant toevoegen',
  settings: 'Instellingen',
  allWatered: 'Alles heeft water',
  nextUp: (name, due) => `Volgende: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Alles heeft water. Volgende: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'plant heeft water nodig' : 'planten hebben water nodig'),
  needWaterSpoken: (n) => `${plants(n)} ${n === 1 ? 'heeft' : 'hebben'} vandaag water nodig`,
  waterAll: 'Alles water geven',
  waterOneSpoken: (name) => `${name} water geven`,
  waterAllSpoken: (n) => (n === 1 ? '1 plant water geven' : `Alle ${n} planten water geven`),
  waterNow: 'Nu water geven',
  comingUp: 'Binnenkort',
  yourPlants: 'Je planten',
  due: (d) =>
    d < 0
      ? `${days(-d)} te laat`
      : d === 0
        ? 'Vandaag water geven'
        : d === 1
          ? 'Morgen'
          : `Over ${d} dagen`,
  everyShort: (n) => `elke ${n} d`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Water geven',
  snoozeDay: 'Dag uitstellen',
  rowHintActions: 'Opent de plant. Er zijn meer acties beschikbaar.',
  rowHintEdit: 'Plant bewerken',
  wateredTodaySpoken: (name) => `${name} heeft vandaag water gekregen`,
  emptyTitle: 'Nog geen planten',
  emptyBody: 'Voeg er een toe en krijg een herinnering als die dorst heeft.',
  wateredOne: (name) => `${name} heeft water gekregen`,
  wateredMany: (n) => `${plants(n)} water gegeven`,
  snoozedOne: (name) => `${name} uitgesteld`,
  undo: 'Ongedaan maken',
  undoWatering: 'Water geven ongedaan maken',
  undoSnooze: 'Uitstellen ongedaan maken',

  plant: 'Plant',
  editPlant: 'Plant bewerken',
  newPlant: 'Nieuwe plant',
  name: 'Naam',
  namePlaceholder: 'Monstera, basilicum…',
  plantName: 'Naam van de plant',
  livesIn: 'Staat in',
  spots: {
    living: 'Woonkamer',
    bedroom: 'Slaapkamer',
    kitchen: 'Keuken',
    bath: 'Badkamer',
    office: 'Kantoor',
    outdoor: 'Buiten',
  },
  waterEvery: 'Water geven elke',
  days,
  daysShort: (n) => `${n} d`,
  daysBetweenSpoken: 'Dagen tussen water geven',
  lastWatered: 'Laatst water gegeven',
  ago: (n) => (n === 0 ? 'Vandaag' : n === 1 ? 'Gisteren' : `${n} dagen geleden`),
  daysSinceSpoken: 'Dagen sinds de laatste keer water',
  less: (what) => `Minder: ${what}`,
  more: (what) => `Meer: ${what}`,
  recentWaterings: 'Recente waterbeurten',
  wateredOnSpoken: (list) => `Water gegeven op ${list}`,
  habit: (n) => `Je geeft ongeveer ${every(n)} water`,
  useHabit: (n) => `Gebruik ${days(n)}`,
  nextWatering: 'Volgende waterbeurt',
  save: 'Bewaar',
  removePlant: 'Plant verwijderen',
  removeTitle: (name) => `${name} verwijderen?`,
  removeBody: 'De watergeschiedenis wordt ook verwijderd.',
  keep: 'Behoud',
  remove: 'Verwijder',
  maxPlants: (max) => `Leafcue biedt plaats aan maximaal ${plants(max)}.`,
  couldNotSave: 'Kan deze plant niet bewaren.',
  errName: 'Geef de plant een naam.',
  errNameLong: (max) => `Houd de naam korter dan ${max} tekens.`,
  errSpot: 'Kies waar de plant staat.',
  errInterval: (min, max) => `Geef om de ${min}–${max} dagen water.`,
  errDay: 'Kies een geldige dag voor de laatste keer water.',
  errFuture: 'De laatste keer water kan niet in de toekomst liggen.',

  reminders: 'Herinneringen',
  wateringReminders: 'Waterherinneringen',
  remindersHint: 'Eén melding op elke dag dat er water nodig is.',
  remindAt: 'Herinner me om',
  reminderTime: 'Tijd van herinnering',
  notificationsOffTitle: 'Meldingen staan uit',
  notificationsOffBody:
    'Sta in Instellingen meldingen voor Leafcue toe om waterherinneringen te krijgen.',
  notNow: 'Niet nu',
  openSettings: 'Open Instellingen',
  data: 'Gegevens',
  saveBackup: 'Reservekopie bewaren',
  restoreBackup: 'Reservekopie terugzetten',
  saveBackupDialog: 'Leafcue-reservekopie bewaren',
  about: 'Over',
  privacy: 'Privacy',
  support: 'Ondersteuning',
  deleteAllPlants: 'Alle planten verwijderen',
  deleteAllTitle: 'Alle planten verwijderen?',
  deleteAllBody: (n) =>
    n === 1
      ? '1 plant en de bijbehorende watergeschiedenis worden verwijderd. Dit kan niet ongedaan worden gemaakt.'
      : `${n} planten en hun watergeschiedenis worden verwijderd. Dit kan niet ongedaan worden gemaakt.`,
  cancel: 'Annuleer',
  deleteAll: 'Verwijder alles',
  nothingToBackUp: 'Niets te bewaren',
  addFirst: 'Voeg eerst een plant toe.',
  couldNotSaveBackup: 'Reservekopie bewaren mislukt',
  tryAgain: 'Probeer het opnieuw.',
  couldNotRestore: 'Terugzetten mislukt',
  couldNotRead: 'Kan dat bestand niet lezen.',
  nothingToRestore: 'Niets om terug te zetten',
  backupEmpty: 'Deze reservekopie bevat geen planten.',
  restoreTitle: (n) => `${plants(n)} terugzetten?`,
  backupFrom: (date) => `Reservekopie van ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Planten uit de reservekopie worden aan Leafcue toegevoegd.',
  restoreReplaces: (n) =>
    `${n === 1 ? 'Je huidige plant wordt' : `Je huidige ${n} planten worden`} vervangen. Dit kan niet ongedaan worden gemaakt.`,
  restore: 'Zet terug',
  errNotBackup: 'Dat bestand is geen Leafcue-reservekopie.',
  errNewerBackup: 'Deze reservekopie is gemaakt met een nieuwere Leafcue. Werk eerst de app bij.',
  errTooManyInBackup: (max) => `Een reservekopie kan maximaal ${plants(max)} bevatten.`,
  errDamagedBackup:
    'Sommige planten in deze reservekopie zijn beschadigd, dus er is niets teruggezet.',
  errBackupTooLarge: 'Dat bestand is te groot voor een Leafcue-reservekopie.',
  errSharing: 'Bestanden delen is niet beschikbaar op dit apparaat.',
  footer: (version) =>
    `Leafcue ${version} · Geen advertenties, geen account. Planten blijven op dit apparaat.`,

  remindOneTitle: (name) => `${name} heeft water nodig`,
  remindOneDue: (n) => `Vandaag water geven · ${every(n)}`,
  remindOneLate: 'Wacht nog steeds op water',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'heeft' : 'hebben'} water nodig`,
  remindManyBody: (names, more) => (more > 0 ? `${names} en nog ${more}` : names),
};

export default s;
