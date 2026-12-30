import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const plants = (n: number): string => count(n, 'Pflanze', 'Pflanzen');
const days = (n: number): string => count(n, 'Tag', 'Tage');
const every = (n: number): string => (n === 1 ? 'jeden Tag' : `alle ${n} Tage`);
// Only the first letter: nouns inside the due text stay capitalised.
const lowerFirst = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

const s: Strings = {
  today: 'Heute',
  addPlant: 'Pflanze hinzufügen',
  settings: 'Einstellungen',
  allWatered: 'Alles gegossen',
  nextUp: (name, due) => `Als Nächstes: ${name} · ${lowerFirst(due)}`,
  allWateredSpoken: (name, due) => `Alles gegossen. Als Nächstes: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'Pflanze braucht Wasser' : 'Pflanzen brauchen Wasser'),
  needWaterSpoken: (n) => `${plants(n)} ${n === 1 ? 'braucht' : 'brauchen'} heute Wasser`,
  waterAll: 'Alle gießen',
  waterOneSpoken: (name) => `${name} gießen`,
  waterAllSpoken: (n) => (n === 1 ? '1 Pflanze gießen' : `Alle ${n} Pflanzen gießen`),
  waterNow: 'Jetzt gießen',
  comingUp: 'Demnächst',
  yourPlants: 'Deine Pflanzen',
  due: (d) =>
    d < 0
      ? `${days(-d)} überfällig`
      : d === 0
        ? 'Heute fällig'
        : d === 1
          ? 'Morgen'
          : `In ${d} Tagen`,
  everyShort: (n) => (n === 1 ? 'täglich' : `alle ${n} T.`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Gießen',
  snoozeDay: 'Einen Tag verschieben',
  rowHintActions: 'Öffnet die Pflanze. Weitere Aktionen verfügbar.',
  rowHintEdit: 'Pflanze bearbeiten',
  wateredTodaySpoken: (name) => `${name} heute gegossen`,
  emptyTitle: 'Noch keine Pflanzen',
  emptyBody: 'Füge eine hinzu und lass dich erinnern, wenn sie Durst hat.',
  wateredOne: (name) => `${name} gegossen`,
  wateredMany: (n) => `${plants(n)} gegossen`,
  snoozedOne: (name) => `${name} verschoben`,
  undo: 'Widerrufen',
  undoWatering: 'Gießen widerrufen',
  undoSnooze: 'Verschieben widerrufen',

  plant: 'Pflanze',
  editPlant: 'Pflanze bearbeiten',
  newPlant: 'Neue Pflanze',
  name: 'Name',
  namePlaceholder: 'Monstera, Basilikum …',
  plantName: 'Name der Pflanze',
  livesIn: 'Standort',
  spots: {
    living: 'Wohnzimmer',
    bedroom: 'Schlafzimmer',
    kitchen: 'Küche',
    bath: 'Bad',
    office: 'Büro',
    outdoor: 'Draußen',
  },
  waterEvery: 'Gießintervall',
  days,
  daysShort: (n) => `${n} T.`,
  daysBetweenSpoken: 'Tage zwischen dem Gießen',
  lastWatered: 'Zuletzt gegossen',
  ago: (n) => (n === 0 ? 'Heute' : n === 1 ? 'Gestern' : `Vor ${n} Tagen`),
  daysSinceSpoken: 'Tage seit dem letzten Gießen',
  less: (what) => `Weniger: ${what}`,
  more: (what) => `Mehr: ${what}`,
  recentWaterings: 'Letzte Wassergaben',
  wateredOnSpoken: (dates) => `Gegossen am ${dates}`,
  habit: (n) => `Du gießt etwa ${every(n)}`,
  useHabit: (n) => `${days(n)} übernehmen`,
  nextWatering: 'Nächstes Gießen',
  save: 'Sichern',
  removePlant: 'Pflanze entfernen',
  removeTitle: (name) => `${name} entfernen?`,
  removeBody: 'Der Gießverlauf wird ebenfalls gelöscht.',
  keep: 'Behalten',
  remove: 'Entfernen',
  maxPlants: (max) => `Leafcue fasst bis zu ${max} Pflanzen.`,
  couldNotSave: 'Diese Pflanze konnte nicht gesichert werden.',
  errName: 'Gib der Pflanze einen Namen.',
  errNameLong: (max) => `Der Name muss kürzer als ${max} Zeichen sein.`,
  errSpot: 'Wähle den Standort der Pflanze.',
  errInterval: (min, max) => `Gießintervall: ${min}–${max} Tage.`,
  errDay: 'Wähle einen gültigen Tag für das letzte Gießen.',
  errFuture: 'Das letzte Gießen kann nicht in der Zukunft liegen.',

  reminders: 'Erinnerungen',
  wateringReminders: 'Gießerinnerungen',
  remindersHint: 'Eine Mitteilung an jedem Gießtag.',
  remindAt: 'Erinnern um',
  reminderTime: 'Erinnerungszeit',
  notificationsOffTitle: 'Mitteilungen sind aus',
  notificationsOffBody:
    'Erlaube Mitteilungen für Leafcue in den Einstellungen, um ans Gießen erinnert zu werden.',
  notNow: 'Jetzt nicht',
  openSettings: 'Einstellungen öffnen',
  data: 'Daten',
  saveBackup: 'Backup sichern',
  restoreBackup: 'Backup wiederherstellen',
  saveBackupDialog: 'Leafcue-Backup sichern',
  about: 'Info',
  privacy: 'Datenschutz',
  support: 'Support',
  deleteAllPlants: 'Alle Pflanzen löschen',
  deleteAllTitle: 'Alle Pflanzen löschen?',
  deleteAllBody: (n) =>
    `${plants(n)} samt Gießverlauf ${n === 1 ? 'wird' : 'werden'} gelöscht. Das kann nicht widerrufen werden.`,
  cancel: 'Abbrechen',
  deleteAll: 'Alle löschen',
  nothingToBackUp: 'Nichts zu sichern',
  addFirst: 'Füge zuerst eine Pflanze hinzu.',
  couldNotSaveBackup: 'Backup nicht gesichert',
  tryAgain: 'Versuche es erneut.',
  couldNotRestore: 'Wiederherstellen nicht möglich',
  couldNotRead: 'Diese Datei konnte nicht gelesen werden.',
  nothingToRestore: 'Nichts wiederherzustellen',
  backupEmpty: 'Dieses Backup enthält keine Pflanzen.',
  restoreTitle: (n) => `${plants(n)} wiederherstellen?`,
  backupFrom: (date) => `Backup vom ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Die Pflanzen aus dem Backup werden zu Leafcue hinzugefügt.',
  restoreReplaces: (n) =>
    `${n === 1 ? 'Deine aktuelle Pflanze wird' : `Deine aktuellen ${n} Pflanzen werden`} ersetzt. Das kann nicht widerrufen werden.`,
  restore: 'Wiederherstellen',
  errNotBackup: 'Diese Datei ist kein Leafcue-Backup.',
  errNewerBackup:
    'Dieses Backup stammt von einer neueren Leafcue-Version. Aktualisiere zuerst die App.',
  errTooManyInBackup: (max) => `Ein Backup kann bis zu ${max} Pflanzen enthalten.`,
  errDamagedBackup:
    'Einige Pflanzen in diesem Backup sind beschädigt, daher wurde nichts wiederhergestellt.',
  errBackupTooLarge: 'Diese Datei ist zu groß für ein Leafcue-Backup.',
  errSharing: 'Das Teilen von Dateien ist auf diesem Gerät nicht verfügbar.',
  footer: (version) =>
    `Leafcue ${version} · Keine Werbung, kein Konto. Deine Pflanzen bleiben auf diesem Gerät.`,

  remindOneTitle: (name) => `${name} braucht Wasser`,
  remindOneDue: (n) => `Heute fällig · ${every(n)}`,
  remindOneLate: 'Wartet noch auf Wasser',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'braucht' : 'brauchen'} Wasser`,
  remindManyBody: (names, more) => (more > 0 ? `${names} und ${more} weitere` : names),
};

export default s;
