import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'Tag', 'Tage');
// Dative, after "vor", "in", "seit".
const daysDat = (n: number): string => count(n, 'Tag', 'Tagen');
const entries = (n: number): string => count(n, 'Eintrag', 'Einträge');
const animals = (n: number): string => count(n, 'Tier', 'Tiere');

const s: Strings = {
  titleAnimal: 'Tier',
  titleLogEntry: 'Eintrag',
  titleSettings: 'Einstellungen',

  save: 'Sichern',
  saveChanges: 'Änderungen sichern',
  cancel: 'Abbrechen',
  delete: 'Löschen',
  close: 'Schließen',
  back: 'Zurück',
  backToRoster: 'Zurück zur Übersicht',
  undo: 'Widerrufen',
  optional: 'Optional',
  notInRecords: 'Dieses Tier ist nicht mehr in deinen Aufzeichnungen.',
  somethingWrong: 'Etwas ist schiefgelaufen.',

  sex: { unknown: 'Unbekannt', female: 'Weiblich', male: 'Männlich' },
  eventKind: {
    feed: 'Fütterung',
    shed: 'Häutung',
    weight: 'Gewicht',
    care: 'Terrarienpflege',
    note: 'Notiz',
  },
  outcome: { eaten: 'Gefressen', refused: 'Verweigert', regurgitated: 'Ausgewürgt' },
  shedKind: { complete: 'Vollständig', partial: 'Teilweise', stuck: 'Häutungsreste vermerkt' },
  careKind: {
    'spot-clean': 'Teilreinigung',
    'full-clean': 'Komplettreinigung',
    substrate: 'Bodengrundwechsel',
    water: 'Wasserwechsel',
    lighting: 'Lampen-/UVB-Wechsel',
    other: 'Sonstiges',
  },
  feedWord: {
    overdue: 'Termin vorbei',
    today: 'Fütterungstag',
    upcoming: 'Im Plan',
    unlogged: 'Nichts notiert',
    'no-interval': 'Kein Intervall',
  },
  logKind: {
    feed: 'Fütterung eintragen',
    shed: 'Häutung eintragen',
    weight: 'Gewicht eintragen',
    care: 'Pflege eintragen',
    note: 'Notiz eintragen',
  },

  grams: (n) => `${n}\u00a0g`,
  cm: (n) => `${n}\u00a0cm`,
  feedItems: (n, item) => `${n} × ${item}`,
  feedCount: (n) => `${n} Stück`,

  relDays: (d) => {
    if (d === 0) return 'heute';
    if (d === 1) return 'gestern';
    if (d > 1) return `vor ${d} Tagen`;
    if (d === -1) return 'morgen';
    return `in ${-d} Tagen`;
  },

  quick: { fed: 'Gefüttert', refused: 'Verweigert', shed: 'Häutung', weigh: 'Wiegen' },
  logFedSpoken: (name) => `Heutige Fütterung für ${name} eintragen`,
  logRefusedSpoken: (name) => `Heutige Futterverweigerung für ${name} eintragen`,
  logShedSpoken: (name) => `Heutige Häutung für ${name} eintragen`,
  logWeightSpoken: (name) => `Gewicht für ${name} eintragen`,
  fedLogged: (name) => `Fütterung für ${name} eingetragen`,
  refusedLogged: (name) => `Verweigerung für ${name} eingetragen`,
  shedLogged: (name) => `Häutung für ${name} eingetragen`,
  entrySaveFailed: 'Der Eintrag konnte nicht gesichert werden.',
  entryRemoveFailed: 'Der Eintrag konnte nicht entfernt werden.',
  refusedLast: (n) =>
    n === 1 ? 'Letztes Angebot verweigert' : `Letzte ${n} Angebote verweigert`,
  lastShedWhen: (when) => `Letzte Häutung ${when}`,
  lastWeightIs: (weight) => `Letztes Gewicht ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'Fütterungstag', 'Fütterungstage')} heute`,
  pastFeeding: (n) => `${count(n, 'Fütterungstag', 'Fütterungstage')} vorbei`,
  settings: 'Einstellungen',
  addAnimal: 'Tier hinzufügen',
  rosterKicker: (date) => `Bestand · ${date}`,
  yourAnimals: 'Deine Tiere',
  recordsOpenFailed: (detail) => `Aufzeichnungen konnten nicht geöffnet werden: ${detail}`,
  loadingRecords: 'Aufzeichnungen werden geladen',
  emptyTitle: 'Beschrifte dein erstes Terrarium.',
  emptyBody:
    'Tippe auf einer Kachel auf Gefüttert, Verweigert, Häutung oder Wiegen. Auf diesem Gerät, ohne Konto.',
  noEnclosure: 'Keine Terrarienbeschriftung',
  mealFigure: (d) => `${d}\u00a0T`,
  noMealCaption: 'keine Mahlzeit notiert',
  sinceMealCaption: 'seit letzter Mahlzeit',
  aboutNumbers: 'Über diese Zahlen',
  aboutNumbersBody:
    'Fütterungstage ergeben sich nur aus deinen eigenen Intervallen. ScaleRota beurteilt nicht die Gesundheit; wenn du dir Sorgen machst, wende dich an einen Reptilientierarzt.',
  freeLimitNote:
    'Kostenlos gilt für ein Tier. Pro bietet mehr Tiere, Erinnerungen, Export und Backup.',
  tileHint:
    'Öffnet das Pflegeprotokoll. Aktionen zum Eintragen von Fütterung, Verweigerung, Häutung oder Gewicht.',

  sinceMeal: (d) => {
    if (d === null) return 'Keine Mahlzeit notiert';
    if (d < 0) return 'Letzte Mahlzeit liegt in der Zukunft';
    if (d === 0) return 'Heute gefressen';
    return `${days(d)} seit der letzten Mahlzeit`;
  },
  feedOverdue: (n) => `Fütterungstag war vor ${daysDat(n)}`,
  feedToday: 'Heute ist Fütterungstag',
  feedTomorrow: 'Nächste Fütterung morgen',
  feedIn: (n) => `Nächste Fütterung in ${daysDat(n)}`,
  feedUnlogged: 'Trage eine Fütterung ein, um das Intervall zu starten',
  feedNoInterval: 'Kein Fütterungsintervall festgelegt',
  noWeight: 'Kein Gewicht notiert',
  weightOn: (weight, date) => `${weight} am ${date}`,
  weightSame: (weight) => `${weight} · wie zuvor`,
  weightChange: (weight, change, date) => `${weight} · ${change} seit ${date}`,
  chartSpoken: (n, min, max, latest) =>
    `Gewicht, ${count(n, 'Wiegung', 'Wiegungen')} von ${min} bis ${max}, zuletzt ${latest}`,
  chartSameSpoken: (n, weight) =>
    `Gewicht, ${count(n, 'Wiegung', 'Wiegungen')}, jeweils ${weight}`,
  chartMin: (weight) => `Min. ${weight}`,
  chartMax: (weight) => `Max. ${weight}`,

  sinceDate: (date) => `seit ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Jeden Tag (deine Einstellung)' : `Alle ${n} Tage (deine Einstellung)`,
  setIntervalHint: 'Lege ein Intervall fest, um Fütterungstage zu sehen',
  editName: (name) => `${name} bearbeiten`,
  careLog: 'Pflegeprotokoll',
  careLogCount: (n) => `Pflegeprotokoll · ${n}`,
  statLastMeal: 'Letzte Mahlzeit',
  eatenWhen: (when) => `Gefressen ${when}`,
  noEatenFeeding: 'Keine gefressene Fütterung notiert',
  statNextFeeding: 'Nächste Fütterung',
  statRefusals: 'Verweigerungen in Folge',
  none: 'Keine',
  fromLatestFeeding: 'Aus dem neuesten Fütterungseintrag',
  statSheds: 'Häutungen',
  lastShedOn: (date) => `Zuletzt ${date}`,
  noShed: 'Keine Häutung notiert',
  shedGaps: (list) => `Tage zwischen den letzten Häutungen: ${list}`,
  shedGapsHint: 'Abstände erscheinen ab zwei Häutungen',
  statWeight: 'Gewicht',
  lastWeighIns: (n) => (n === 1 ? 'Letzte Wiegung' : `Letzte ${n} Wiegungen`),
  latestVsPrevious: 'Neuester Wert gegenüber dem davor',
  notHealth:
    'Beschreibt, was du eingetragen hast, nicht die Gesundheit. Wenn du dir Sorgen machst, wende dich an einen Reptilientierarzt.',
  filterCareLog: 'Pflegeprotokoll filtern',
  all: 'Alle',
  showAll: (n) => `Alle Einträge anzeigen, ${n}`,
  showKind: (kind, n) => `Einträge „${kind}“ anzeigen, ${n}`,
  nothingLogged: 'Noch nichts eingetragen.',
  logEntry: 'Eintrag hinzufügen',
  logEntrySpoken: 'Einen Eintrag hinzufügen',
  entrySpoken: (kind, when, detail) => `${kind} am ${when}: ${detail}`,
  editEntryHint: 'Diesen Eintrag bearbeiten',

  errInterval: (max) =>
    `Das Fütterungsintervall muss eine ganze Zahl von 1 bis ${max} Tagen sein.`,
  animalSaveFailed: 'Dieses Tier konnte nicht gesichert werden.',
  animalDeleteFailed: 'Dieses Tier konnte nicht gelöscht werden.',
  deleteAnimalTitle: (name) => `${name} löschen?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Das kann nicht widerrufen werden.'
      : `Dabei ${n === 1 ? 'wird' : 'werden'} auch ${entries(n)} gelöscht. Das kann nicht widerrufen werden.`,
  addToRoster: 'Zur Übersicht hinzufügen',
  name: 'Name',
  namePh: 'z. B. Mango',
  species: 'Art',
  speciesPh: 'Optional, z. B. Königspython',
  morph: 'Morph',
  sexLabel: 'Geschlecht',
  sinceField: 'Geschlüpft oder erworben (optional)',
  enclosure: 'Terrarienbeschriftung',
  enclosurePh: 'Optional, z. B. Rack A · Box 3',
  enclosureHelp: 'Steht auf dem Etikett der Kachel.',
  interval: 'Fütterungsintervall (Tage)',
  intervalHelp: 'Dein eigener Plan, gezählt ab der letzten Fütterung. Nie vorgeschlagen.',
  notes: 'Notizen',
  notesPh: 'Alles, was du festhalten möchtest',
  deleteAnimal: 'Tier löschen',
  deleteAnimalSpoken: 'Tier samt Protokoll löschen',
  deleteAnimalHint: 'Entfernt das gesamte Pflegeprotokoll von diesem Gerät',

  chooseEntryDate: 'Wähle das Datum dieses Eintrags.',
  errGramsRequired: 'Gib das Gewicht in ganzen Gramm ein.',
  entryDeleteFailed: 'Dieser Eintrag konnte nicht gelöscht werden.',
  deleteEntryTitle: 'Diesen Eintrag löschen?',
  deleteEntryBody: (kind, date, detail) =>
    `${kind} am ${date} (${detail}) wird entfernt. Das kann nicht widerrufen werden.`,
  entryType: 'Art des Eintrags',
  date: 'Datum',
  foodItem: 'Futter',
  foodItemPh: 'Optional, z. B. kleine Ratte',
  howMany: 'Anzahl',
  outcomeLabel: 'Ergebnis',
  weightGrams: 'Gewicht (Gramm)',
  weightPh: (example) => `z. B. ${example}`,
  weightHelp: 'Nur ganze Gramm.',
  lengthCm: 'Länge (cm)',
  lengthPh: (example) => `Optional, z. B. ${example}`,
  lengthHelp: 'Höchstens eine Nachkommastelle.',
  note: 'Notiz',
  noteRequired: 'Notiz (erforderlich)',
  notePh: 'Was möchtest du dir merken?',
  deleteEntry: 'Eintrag löschen',
  deleteEntrySpoken: 'Diesen Eintrag löschen',

  errNameRequired: 'Gib dem Tier einen Namen.',
  errTooLong: (max) => `Bitte weniger als ${max} Zeichen verwenden.`,
  errNoteRequired: 'Schreibe eine Notiz zu diesem Eintrag.',
  errGramsFormat: (example) => `Gib das Gewicht in ganzen Gramm ein, z. B. ${example}.`,
  errGramsMin: 'Das Gewicht muss mindestens 1 g betragen.',
  errTooLarge: 'Diese Zahl ist zu groß.',
  errLengthFormat: (example) =>
    `Gib die Länge in cm mit höchstens einer Nachkommastelle ein, z. B. ${example}.`,
  errLengthMin: 'Die Länge muss größer als 0 cm sein.',
  errCount: (max) => `Die Anzahl muss eine ganze Zahl von 1 bis ${max} sein.`,
  errDate: 'Wähle ein gültiges Datum.',

  dateHint: 'Öffnet die Datumsauswahl',
  notSet: 'nicht festgelegt',
  chooseDate: 'Datum wählen',
  clearField: (label) => `${label}: Eingabe löschen`,
  dismiss: 'Meldung schließen',
  undoSpoken: (message) => `Widerrufen: ${message}`,
  undoAvailable: (message) => `${message}. Widerrufen möglich.`,

  recoveryUnreadable: 'Die Wiederherstellungskopie konnte nicht gelesen werden.',
  remindersOff: 'Erinnerungen sind aus.',
  remindersOn:
    'Du wirst an jedem Fütterungstag erinnert, für Tiere mit festgelegtem Intervall.',
  notificationsBlocked:
    'Mitteilungen für ScaleRota sind in den Systemeinstellungen deaktiviert.',
  restoreTitle: 'Alle Aufzeichnungen ersetzen?',
  backupHas: (a, e) => `Dieses Backup enthält ${animals(a)} und ${entries(e)}.`,
  backupMade: (date) => `Es wurde am ${date} erstellt.`,
  restoreReplaces: 'Alles, was derzeit in ScaleRota ist, wird ersetzt.',
  recoveryNote:
    'Eine Wiederherstellungskopie deiner aktuellen Aufzeichnungen bleibt auf diesem Gerät, bis du sie verwirfst.',
  replace: 'Ersetzen',
  restoreCancelled: 'Wiederherstellung abgebrochen. Nichts wurde geändert.',
  restoredUndo:
    'Backup wiederhergestellt. Rückgängig machen kannst du das unter „Wiederherstellungskopie“.',
  restored: 'Backup wiederhergestellt.',
  deleteAllTitle: 'Alle Aufzeichnungen löschen?',
  deleteAllBody:
    'Alle Tiere und Einträge auf diesem Gerät werden entfernt. Eine Wiederherstellungskopie bleibt auf diesem Gerät, bis du sie verwirfst. Anderswohin exportierte Dateien sind nicht betroffen.',
  deleteEverything: 'Alles löschen',
  deletedUndo:
    'Alle Aufzeichnungen wurden gelöscht. Rückgängig machen kannst du das unter „Wiederherstellungskopie“.',
  deleted: 'Alle Aufzeichnungen wurden von diesem Gerät gelöscht.',
  putBackTitle: 'Wiederherstellungskopie zurückholen?',
  putBackBody:
    'Deine aktuellen Aufzeichnungen werden durch die Wiederherstellungskopie ersetzt. Das kann nicht widerrufen werden.',
  putBack: 'Zurückholen',
  putBackDone: 'Wiederherstellungskopie zurückgeholt.',
  discardTitle: 'Wiederherstellungskopie verwerfen?',
  discardBody:
    'Du kannst die letzte Wiederherstellung oder Löschung dann nicht mehr rückgängig machen.',
  discard: 'Verwerfen',
  discarded: 'Wiederherstellungskopie verworfen.',
  recoveryCopy: 'Wiederherstellungskopie',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'kürzlich erstellt'
        : daysAgo <= 0
          ? 'heute erstellt'
          : daysAgo === 1
            ? 'gestern erstellt'
            : `vor ${daysAgo} Tagen erstellt`;
    return `${animals(a)} und ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Mit der Wiederherstellungskopie rückgängig machen',
  discardSpoken: 'Wiederherstellungskopie verwerfen',
  plan: 'Tarif',
  proActive: 'ScaleRota Pro ist auf diesem Gerät aktiv.',
  freePlan: 'Kostenloser Tarif: ein Tier.',
  seePro: 'Pro ansehen',
  seeProSpoken: 'ScaleRota Pro ansehen',
  restorePurchases: 'Käufe wiederherstellen',
  reminders: 'Erinnerungen',
  feedingReminders: 'Erinnerungen an Fütterungstagen',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Nutzt das eigene Intervall jedes Tiers. Keine Zeitpläne vorgeschlagen.',
  yourRecords: 'Deine Aufzeichnungen',
  recordsStay: 'Die Aufzeichnungen bleiben auf diesem Gerät.',
  statisticsNote:
    'Anonyme Nutzungsstatistiken sind aktiv, bis du sie hier ausschaltest.',
  exportCsv: 'CSV exportieren',
  exported: (n) => `${entries(n)} exportiert.`,
  saveBackup: 'Backup sichern',
  saveBackupSpoken: 'Ein Backup sichern',
  restoreBackup: 'Backup wiederherstellen',
  restoreBackupSpoken: 'Aus Backup wiederherstellen',
  deleteAll: 'Alles löschen',
  deleteAllSpoken: 'Alle Aufzeichnungen löschen',
  about: 'Info',
  aboutBody:
    'ScaleRota dient zum Führen von Aufzeichnungen. Die App gibt keine tierärztlichen, gesundheitlichen oder haltungsbezogenen Ratschläge und deutet weder Futterverweigerungen noch Häutungen oder Gewichtsveränderungen. Wenn du dir Sorgen um dein Tier machst, wende dich an einen Reptilientierarzt.',
  privacy: 'Datenschutz',
  support: 'Support',
  version: (v) => `Version ${v}`,

  sharingUnavailable: 'Das Teilen von Dateien ist auf diesem Gerät nicht verfügbar.',
  exportTitle: 'Pflegeprotokoll exportieren',
  backupTitle: 'ScaleRota-Backup sichern',
  fileTooLarge: 'Diese Datei ist zu groß für ein ScaleRota-Backup.',
  recoveryUnreadableNothing:
    'Die Wiederherstellungskopie konnte nicht gelesen werden. Nichts wurde geändert.',
  errNotBackup: 'Diese Datei ist kein ScaleRota-Backup.',
  errNewer: 'Dieses Backup stammt von einer neueren ScaleRota-Version.',
  errUnsupported: 'Diese Backup-Version wird nicht unterstützt.',
  errBackupInvalid: 'Dieses Backup ist beschädigt oder unvollständig. Nichts wurde geändert.',
  errBackupTooLarge: 'Dieses Backup ist zu groß.',
  channelName: 'Fütterungstage',
  remindTitle: (name) => `Fütterungstag: ${name}`,
  remindBody: (n) =>
    n === 1
      ? 'Dein 1-Tage-Intervall seit dem letzten Fütterungseintrag endet heute.'
      : `Dein ${n}-Tage-Intervall seit dem letzten Fütterungseintrag endet heute.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro ist aktiv.',
  proTitle: 'Platz für das ganze Rack.',
  proReasonAnimals: 'Kostenlos ist ein Tier möglich. Pro erlaubt mehr.',
  perks: {
    animals: ['Der ganze Bestand', 'Alle Tiere in der Übersicht. Kostenlos gilt für eines.'],
    reminders: [
      'Erinnerungen an Fütterungstagen',
      'Eine lokale Mitteilung an jedem Fütterungstag, nach deinem eigenen Intervall. Ohne Konto.',
    ],
    csv: ['CSV-Export', 'Fütterungen, Häutungen, Gewicht und Pflege in jeder Tabellen-App.'],
    backup: [
      'Backup & Wiederherstellung',
      'Sichere eine Datei unter deiner Kontrolle; stelle sie auf einem neuen Handy wieder her.',
    ],
  },
  proThanks: 'Danke. Auf diesem Gerät ist alles freigeschaltet.',
  loadingPrices: 'Preise werden geladen',
  storeUnreachable:
    'Der Store ist gerade nicht erreichbar. Prüfe deine Verbindung und versuche es erneut – deine Aufzeichnungen sind in jedem Fall sicher.',
  subsUnavailable:
    'Abos sind derzeit im Store nicht verfügbar. Bitte versuche es später erneut – deine Aufzeichnungen sind in jedem Fall sicher.',
  perYear: (price) => `${price} pro Jahr`,
  perMonth: (price) => `${price} pro Monat`,
  annualHint: 'Startet ein Jahresabo über dein Store-Konto',
  monthlyHint: 'Startet ein Monatsabo über dein Store-Konto',
  waitingStore: 'Warten auf den Store',
  legal: (account) =>
    `Abos verlängern sich automatisch zum angezeigten Preis, bis sie mindestens 24 Stunden vor Ende des laufenden Zeitraums gekündigt werden. Die Zahlung wird deinem ${account} belastet. Du kannst das Abo jederzeit in den Store-Einstellungen verwalten oder kündigen. Deine Aufzeichnungen bleiben auf diesem Gerät, ob mit oder ohne Abo.`,
  appleAccount: 'Apple Account',
  googleAccount: 'Google Play-Konto',
  manageSub: 'Abo verwalten',
  terms: 'Nutzungsbedingungen',
};

export default s;
