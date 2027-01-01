import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Messing', signal: 'Rød', teal: 'Blågrønn', cobalt: 'Blå', moss: 'Grønn', plum: 'Plomme' },

  countersTitle: 'Tellere',
  addCounter: 'Ny teller',
  defaultName: 'Teller',
  emptyTitle: 'Tell hva som helst',
  emptyHint: 'Folk i døra, runder, repetisjoner, masker. Ett trykk for hver.',
  openSettings: 'Innstillinger',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} av ${goal}`),
  openHint: 'Åpner telleren.',
  goalShort: (goal) => `Mål ${goal}`,

  back: 'Tilbake',
  plateHint: (step) => `Trykk hvor som helst for å legge til ${step}. Sveip opp eller ned for å endre tallet.`,
  minus: (step) => `Trekk fra ${step}`,
  undo: 'Angre siste trykk',
  edit: 'Rediger teller',
  history: 'Historikk',
  reset: 'Nullstill',
  resetHint: 'Hold for å nullstille',
  savedToHistory: 'Lagret i historikken',
  undoReset: 'Angre',
  goalReached: 'Målet er nådd',
  pace: (perMinute) => `${perMinute} per min`,
  lastMinute: (n) => `${n} siste minutt`,
  sinceLast: (clock) => `Siste trykk for ${clock} siden`,
  sessionTime: (clock) => `Økt ${clock}`,
  notStarted: 'Trykk for å begynne å telle',
  atLimit: 'Dette er det høyeste tallet.',

  editTitle: 'Rediger teller',
  name: 'Navn',
  step: 'Trinn',
  stepSpoken: (n) => `Trinn ${n}`,
  goal: 'Mål',
  noGoal: 'Uten mål',
  goalValue: (n) => `Mål ${n}`,
  lessGoal: 'Senk målet',
  moreGoal: 'Øk målet',
  colorLabel: 'Farge',
  save: 'Lagre',
  cancel: 'Avbryt',
  deleteCounter: 'Slett',
  deleteTitle: (name) => `Vil du slette ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Tellingen på ${count} blir borte for godt.`
      : `Tellingen på ${count} og ${sessions} ${sessions === 1 ? 'lagret økt' : 'lagrede økter'} blir borte for godt.`,

  historyEmptyTitle: 'Ingen økter ennå',
  historyEmptyHint: 'Nullstill en teller for å lagre økten her.',
  sessionRow: (when, count, duration) => `${when} · ${count} på ${duration}`,
  shareCsv: 'Del CSV',
  runningNow: 'Teller nå',

  settingsTitle: 'Innstillinger',
  counting: 'Telling',
  tapClick: 'Trykkeklikk',
  tapClickHint: 'En lett vibrasjon for hver telling.',
  keepAwake: 'Hold skjermen på',
  keepAwakeHint: 'Mens en teller er åpen.',
  data: 'Dine data',
  exportAll: 'Eksporter alt',
  exportHint: 'Alle økter som en CSV-fil til regneark.',
  about: 'Om',
  privacy: 'Personvern',
  support: 'Brukerstøtte',
  terms: 'Bruksvilkår',
  footer: 'Ingen annonser, ingen konto. Virker uten nett.',
  unreadable: 'Lagrede data kunne ikke leses. De er lagt til side, og ingenting er skrevet over dem.',
  shareFailed: 'Filen kunne ikke deles.',

  csv: {
    counter: 'Teller', started: 'Startet', ended: 'Avsluttet', count: 'Antall', taps: 'Trykk', perMinute: 'Per minutt',
    status: 'Status', running: 'pågår', filed: 'lagret',
  },
};

export default s;
