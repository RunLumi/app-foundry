import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Messing', signal: 'Rood', teal: 'Blauwgroen', cobalt: 'Blauw', moss: 'Groen', plum: 'Pruim' },

  countersTitle: 'Tellers',
  addCounter: 'Nieuwe teller',
  defaultName: 'Teller',
  emptyTitle: 'Tel wat je wilt',
  emptyHint: 'Bezoekers, rondjes, herhalingen, breitoeren. Eén tik per stuk.',
  openSettings: 'Instellingen',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} van ${goal}`),
  openHint: 'Opent de teller.',
  goalShort: (goal) => `Doel ${goal}`,

  back: 'Terug',
  plateHint: (step) => `Tik ergens om ${step} op te tellen. Veeg omhoog of omlaag om de stand te wijzigen.`,
  minus: (step) => `${step} aftrekken`,
  undo: 'Laatste tik herstellen',
  edit: 'Teller wijzigen',
  history: 'Geschiedenis',
  reset: 'Resetten',
  resetHint: 'Houd vast om te resetten',
  savedToHistory: 'Bewaard in geschiedenis',
  undoReset: 'Herstel',
  goalReached: 'Doel bereikt',
  pace: (perMinute) => `${perMinute} per min`,
  lastMinute: (n) => `${n} in de laatste minuut`,
  sinceLast: (clock) => `Laatste tik ${clock} geleden`,
  sessionTime: (clock) => `Sessie ${clock}`,
  notStarted: 'Tik om te beginnen met tellen',
  atLimit: 'Dit is de hoogste stand.',

  editTitle: 'Teller wijzigen',
  name: 'Naam',
  step: 'Stap',
  stepSpoken: (n) => `Stap ${n}`,
  goal: 'Doel',
  noGoal: 'Geen doel',
  goalValue: (n) => `Doel ${n}`,
  lessGoal: 'Doel verlagen',
  moreGoal: 'Doel verhogen',
  colorLabel: 'Kleur',
  save: 'Bewaar',
  cancel: 'Annuleer',
  deleteCounter: 'Verwijder',
  deleteTitle: (name) => `${name} verwijderen?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `De stand van ${count} gaat definitief verloren.`
      : `De stand van ${count} en ${sessions} bewaarde ${sessions === 1 ? 'sessie' : 'sessies'} gaan definitief verloren.`,

  historyEmptyTitle: 'Nog geen sessies',
  historyEmptyHint: 'Reset een teller om de sessie hier te bewaren.',
  sessionRow: (when, count, duration) => `${when} · ${count} in ${duration}`,
  shareCsv: 'Deel CSV',
  runningNow: 'Nu aan het tellen',

  settingsTitle: 'Instellingen',
  counting: 'Tellen',
  tapClick: 'Tikklik',
  tapClickHint: 'Een lichte trilling bij elke telling.',
  keepAwake: 'Scherm aan houden',
  keepAwakeHint: 'Zolang een teller open is.',
  data: 'Jouw gegevens',
  exportAll: 'Alles exporteren',
  exportHint: 'Elke sessie als CSV-bestand voor een spreadsheet.',
  about: 'Over',
  privacy: 'Privacy',
  support: 'Ondersteuning',
  terms: 'Gebruiksvoorwaarden',
  footer: 'Geen advertenties, geen account. Werkt offline.',
  unreadable: 'Bewaarde gegevens konden niet worden gelezen. Ze zijn apart gezet en er is niets overheen geschreven.',
  shareFailed: 'Het bestand kon niet worden gedeeld.',

  csv: {
    counter: 'Teller', started: 'Gestart', ended: 'Beëindigd', count: 'Stand', taps: 'Tikken', perMinute: 'Per minuut',
    status: 'Status', running: 'actief', filed: 'bewaard',
  },
};

export default s;
