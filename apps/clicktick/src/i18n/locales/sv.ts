import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Mässing', signal: 'Röd', teal: 'Blågrön', cobalt: 'Blå', moss: 'Grön', plum: 'Plommon' },

  countersTitle: 'Räknare',
  addCounter: 'Lägg till räknare',
  defaultName: 'Räknare',
  emptyTitle: 'Räkna vad som helst',
  emptyHint: 'Folk i dörren, varv, repetitioner, rader. Ett tryck för varje.',
  openSettings: 'Inställningar',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} av ${goal}`),
  openHint: 'Öppnar räknaren.',
  goalShort: (goal) => `Mål ${goal}`,

  back: 'Tillbaka',
  plateHint: (step) => `Tryck var som helst för att lägga till ${step}. Svep uppåt eller nedåt för att ändra antalet.`,
  minus: (step) => `Dra ifrån ${step}`,
  undo: 'Ångra senaste trycket',
  edit: 'Redigera räknare',
  history: 'Historik',
  reset: 'Nollställ',
  resetHint: 'Håll för att nollställa',
  savedToHistory: 'Sparat i historiken',
  undoReset: 'Ångra',
  goalReached: 'Målet är nått',
  pace: (perMinute) => `${perMinute} per min`,
  lastMinute: (n) => `${n} senaste minuten`,
  sinceLast: (clock) => `Senaste trycket för ${clock} sedan`,
  sessionTime: (clock) => `Pass ${clock}`,
  notStarted: 'Tryck för att börja räkna',
  atLimit: 'Högre än så går det inte att räkna.',

  editTitle: 'Redigera räknare',
  name: 'Namn',
  step: 'Steg',
  stepSpoken: (n) => `Steg ${n}`,
  goal: 'Mål',
  noGoal: 'Inget mål',
  goalValue: (n) => `Mål ${n}`,
  lessGoal: 'Sänk målet',
  moreGoal: 'Höj målet',
  colorLabel: 'Färg',
  save: 'Spara',
  cancel: 'Avbryt',
  deleteCounter: 'Radera',
  deleteTitle: (name) => `Radera ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Antalet ${count} raderas för gott.`
      : `Antalet ${count} och ${sessions} ${sessions === 1 ? 'sparat' : 'sparade'} pass raderas för gott.`,

  historyEmptyTitle: 'Inga pass än',
  historyEmptyHint: 'Nollställ en räknare för att spara passet här.',
  sessionRow: (when, count, duration) => `${when} · ${count} på ${duration}`,
  shareCsv: 'Dela CSV',
  runningNow: 'Räknar nu',

  settingsTitle: 'Inställningar',
  counting: 'Räkning',
  tapClick: 'Tryckklick',
  tapClickHint: 'En lätt vibration vid varje räkning.',
  keepAwake: 'Håll skärmen tänd',
  keepAwakeHint: 'Medan en räknare är öppen.',
  data: 'Dina data',
  exportAll: 'Exportera allt',
  exportHint: 'Alla pass som en CSV-fil för kalkylprogram.',
  about: 'Om appen',
  privacy: 'Integritet',
  support: 'Support',
  terms: 'Användarvillkor',
  footer: 'Inga annonser, inget konto. Fungerar offline.',
  unreadable: 'Sparade data kunde inte läsas. De har lagts åt sidan och inget har skrivits över dem.',
  shareFailed: 'Filen kunde inte delas.',

  csv: {
    counter: 'Räknare', started: 'Start', ended: 'Slut', count: 'Antal', taps: 'Tryck', perMinute: 'Per minut',
    status: 'Status', running: 'pågår', filed: 'sparad',
  },
};

export default s;
