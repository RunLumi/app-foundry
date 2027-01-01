import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Mjedena', signal: 'Crvena', teal: 'Tirkizna', cobalt: 'Plava', moss: 'Zelena', plum: 'Šljiva' },

  countersTitle: 'Brojači',
  addCounter: 'Dodaj brojač',
  defaultName: 'Brojač',
  emptyTitle: 'Brojite bilo što',
  emptyHint: 'Ljude na vratima, krugove, ponavljanja, redove. Jedan dodir za svaki.',
  openSettings: 'Postavke',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} od ${goal}`),
  openHint: 'Otvara brojač.',
  goalShort: (goal) => `Cilj ${goal}`,

  back: 'Natrag',
  plateHint: (step) => `Dodirnite bilo gdje da dodate ${step}. Prijeđite prstom gore ili dolje za promjenu broja.`,
  minus: (step) => `Oduzmi ${step}`,
  undo: 'Poništi zadnji dodir',
  edit: 'Uredi brojač',
  history: 'Povijest',
  reset: 'Resetiraj',
  resetHint: 'Držite za resetiranje',
  savedToHistory: 'Spremljeno u povijest',
  undoReset: 'Poništi',
  goalReached: 'Cilj dosegnut',
  pace: (perMinute) => `${perMinute} u minuti`,
  lastMinute: (n) => `${n} u zadnjoj minuti`,
  sinceLast: (clock) => `Zadnji dodir prije ${clock}`,
  sessionTime: (clock) => `Sesija ${clock}`,
  notStarted: 'Dodirnite za početak brojanja',
  atLimit: 'Ovo je najveći mogući broj.',

  editTitle: 'Uredi brojač',
  name: 'Naziv',
  step: 'Korak',
  stepSpoken: (n) => `Korak ${n}`,
  goal: 'Cilj',
  noGoal: 'Bez cilja',
  goalValue: (n) => `Cilj ${n}`,
  lessGoal: 'Smanji cilj',
  moreGoal: 'Povećaj cilj',
  colorLabel: 'Boja',
  save: 'Spremi',
  cancel: 'Odustani',
  deleteCounter: 'Izbriši',
  deleteTitle: (name) => `Izbrisati ${name}?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Njegov broj (${count}) bit će trajno izbrisan.`;
    const ones = sessions % 10;
    const tens = sessions % 100;
    const saved =
      ones === 1 && tens !== 11
        ? 'spremljena sesija'
        : ones >= 2 && ones <= 4 && (tens < 12 || tens > 14)
          ? 'spremljene sesije'
          : 'spremljenih sesija';
    return `Trajno će nestati broj ${count} i ${sessions} ${saved}.`;
  },

  historyEmptyTitle: 'Još nema sesija',
  historyEmptyHint: 'Resetirajte brojač da se njegova sesija spremi ovdje.',
  sessionRow: (when, count, duration) => `${when} · ${count} za ${duration}`,
  shareCsv: 'Podijeli CSV',
  runningNow: 'Brojanje u tijeku',

  settingsTitle: 'Postavke',
  counting: 'Brojanje',
  tapClick: 'Vibracija dodira',
  tapClickHint: 'Lagana vibracija pri svakom brojanju.',
  keepAwake: 'Zaslon uvijek uključen',
  keepAwakeHint: 'Dok je brojač otvoren.',
  data: 'Vaši podaci',
  exportAll: 'Izvezi sve',
  exportHint: 'Sve sesije u CSV datoteci za proračunsku tablicu.',
  about: 'O aplikaciji',
  privacy: 'Privatnost',
  support: 'Podrška',
  terms: 'Uvjeti korištenja',
  footer: 'Bez oglasa, bez računa. Radi izvanmrežno.',
  unreadable: 'Spremljene podatke nije bilo moguće pročitati. Sačuvani su sa strane i preko njih ništa nije zapisano.',
  shareFailed: 'Datoteku nije bilo moguće podijeliti.',

  csv: {
    counter: 'Brojač', started: 'Početak', ended: 'Kraj', count: 'Broj', taps: 'Dodiri', perMinute: 'U minuti',
    status: 'Status', running: 'u tijeku', filed: 'spremljeno',
  },
};

export default s;
