import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Messing', signal: 'Rød', teal: 'Blågrøn', cobalt: 'Blå', moss: 'Grøn', plum: 'Blomme' },

  countersTitle: 'Tællere',
  addCounter: 'Tilføj tæller',
  defaultName: 'Tæller',
  emptyTitle: 'Tæl hvad som helst',
  emptyHint: 'Folk ved døren, omgange, gentagelser, pinde. Ét tryk hver.',
  openSettings: 'Indstillinger',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} af ${goal}`),
  openHint: 'Åbner tælleren.',
  goalShort: (goal) => `Mål ${goal}`,

  back: 'Tilbage',
  plateHint: (step) => `Tryk hvor som helst for at lægge ${step} til. Stryg op eller ned for at ændre tallet.`,
  minus: (step) => `Træk ${step} fra`,
  undo: 'Fortryd sidste tryk',
  edit: 'Rediger tæller',
  history: 'Historik',
  reset: 'Nulstil',
  resetHint: 'Hold for at nulstille',
  savedToHistory: 'Gemt i historikken',
  undoReset: 'Fortryd',
  goalReached: 'Målet er nået',
  pace: (perMinute) => `${perMinute} pr. min.`,
  lastMinute: (n) => `${n} det seneste minut`,
  sinceLast: (clock) => `Sidste tryk for ${clock} siden`,
  sessionTime: (clock) => `Session ${clock}`,
  notStarted: 'Tryk for at begynde',
  atLimit: 'Det er det højeste tal.',

  editTitle: 'Rediger tæller',
  name: 'Navn',
  step: 'Trin',
  stepSpoken: (n) => `Trin ${n}`,
  goal: 'Mål',
  noGoal: 'Intet mål',
  goalValue: (n) => `Mål ${n}`,
  lessGoal: 'Sænk målet',
  moreGoal: 'Hæv målet',
  colorLabel: 'Farve',
  save: 'Gem',
  cancel: 'Annuller',
  deleteCounter: 'Slet',
  deleteTitle: (name) => `Slet ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Tallet ${count} slettes permanent.`
      : `Tallet ${count} og ${sessions} ${sessions === 1 ? 'gemt session' : 'gemte sessioner'} slettes permanent.`,

  historyEmptyTitle: 'Ingen sessioner endnu',
  historyEmptyHint: 'Nulstil en tæller for at gemme dens session her.',
  sessionRow: (when, count, duration) => `${when} · ${count} på ${duration}`,
  shareCsv: 'Del CSV',
  runningNow: 'Tæller nu',

  settingsTitle: 'Indstillinger',
  counting: 'Optælling',
  tapClick: 'Vibration ved tryk',
  tapClickHint: 'En let vibration ved hver optælling.',
  keepAwake: 'Hold skærmen tændt',
  keepAwakeHint: 'Mens en tæller er åben.',
  data: 'Dine data',
  exportAll: 'Eksportér alt',
  exportHint: 'Alle sessioner som en CSV-fil til et regneark.',
  about: 'Om',
  privacy: 'Anonymitet',
  support: 'Hjælp',
  terms: 'Vilkår for brug',
  footer: 'Ingen reklamer, ingen konto. Virker offline.',
  unreadable: 'Gemte data kunne ikke læses. De er lagt til side, og intet er skrevet hen over dem.',
  shareFailed: 'Filen kunne ikke deles.',

  csv: {
    counter: 'Tæller', started: 'Startet', ended: 'Afsluttet', count: 'Antal', taps: 'Tryk', perMinute: 'Pr. minut',
    status: 'Status', running: 'i gang', filed: 'gemt',
  },
};

export default s;
