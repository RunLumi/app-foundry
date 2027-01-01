import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Messing', signal: 'Rot', teal: 'Petrol', cobalt: 'Blau', moss: 'Grün', plum: 'Pflaume' },

  countersTitle: 'Zähler',
  addCounter: 'Zähler hinzufügen',
  defaultName: 'Zähler',
  emptyTitle: 'Alles zählen',
  emptyHint: 'Gäste an der Tür, Runden, Wiederholungen, Reihen. Je ein Tipp.',
  openSettings: 'Einstellungen',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} von ${goal}`),
  openHint: 'Öffnet den Zähler.',
  goalShort: (goal) => `Ziel ${goal}`,

  back: 'Zurück',
  plateHint: (step) => `Irgendwo tippen, um ${step} zu addieren. Nach oben oder unten wischen, um den Stand zu ändern.`,
  minus: (step) => `${step} abziehen`,
  undo: 'Letzten Tipp widerrufen',
  edit: 'Zähler bearbeiten',
  history: 'Verlauf',
  reset: 'Zurücksetzen',
  resetHint: 'Zum Zurücksetzen gedrückt halten',
  savedToHistory: 'Im Verlauf gesichert',
  undoReset: 'Widerrufen',
  goalReached: 'Ziel erreicht',
  pace: (perMinute) => `${perMinute} pro Min.`,
  lastMinute: (n) => `${n} in der letzten Minute`,
  sinceLast: (clock) => `Letzter Tipp vor ${clock}`,
  sessionTime: (clock) => `Sitzung ${clock}`,
  notStarted: 'Zum Zählen tippen',
  atLimit: 'Das ist der höchste Zählerstand.',

  editTitle: 'Zähler bearbeiten',
  name: 'Name',
  step: 'Schritt',
  stepSpoken: (n) => `Schritt ${n}`,
  goal: 'Ziel',
  noGoal: 'Kein Ziel',
  goalValue: (n) => `Ziel ${n}`,
  lessGoal: 'Ziel verringern',
  moreGoal: 'Ziel erhöhen',
  colorLabel: 'Farbe',
  save: 'Sichern',
  cancel: 'Abbrechen',
  deleteCounter: 'Löschen',
  deleteTitle: (name) => `${name} löschen?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Der Zählerstand ${count} wird endgültig gelöscht.`
      : `Der Zählerstand ${count} und ${sessions} ${sessions === 1 ? 'gesicherte Sitzung' : 'gesicherte Sitzungen'} werden endgültig gelöscht.`,

  historyEmptyTitle: 'Noch keine Sitzungen',
  historyEmptyHint: 'Setze einen Zähler zurück, um seine Sitzung hier zu sichern.',
  sessionRow: (when, count, duration) => `${when} · ${count} in ${duration}`,
  shareCsv: 'CSV teilen',
  runningNow: 'Zählt gerade',

  settingsTitle: 'Einstellungen',
  counting: 'Zählen',
  tapClick: 'Vibration beim Tippen',
  tapClickHint: 'Eine leichte Vibration bei jedem Zählen.',
  keepAwake: 'Display anlassen',
  keepAwakeHint: 'Solange ein Zähler geöffnet ist.',
  data: 'Deine Daten',
  exportAll: 'Alle exportieren',
  exportHint: 'Alle Sitzungen als CSV-Datei für eine Tabellenkalkulation.',
  about: 'Über',
  privacy: 'Datenschutz',
  support: 'Hilfe',
  terms: 'Nutzungsbedingungen',
  footer: 'Keine Werbung, kein Konto. Funktioniert offline.',
  unreadable: 'Gesicherte Daten konnten nicht gelesen werden. Sie wurden beiseitegelegt und nicht überschrieben.',
  shareFailed: 'Die Datei konnte nicht geteilt werden.',

  csv: {
    counter: 'Zähler', started: 'Beginn', ended: 'Ende', count: 'Stand', taps: 'Tipps', perMinute: 'Pro Minute',
    status: 'Status', running: 'läuft', filed: 'gesichert',
  },
};

export default s;
