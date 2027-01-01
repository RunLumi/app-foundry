import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Ottone', signal: 'Rosso', teal: 'Ottanio', cobalt: 'Blu', moss: 'Verde', plum: 'Prugna' },

  countersTitle: 'Contatori',
  addCounter: 'Aggiungi contatore',
  defaultName: 'Contatore',
  emptyTitle: 'Conta qualsiasi cosa',
  emptyHint: 'Ingressi, giri, ripetizioni, ferri a maglia. Un tocco per ciascuno.',
  openSettings: 'Impostazioni',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} di ${goal}`),
  openHint: 'Apre il contatore.',
  goalShort: (goal) => `Obiettivo ${goal}`,

  back: 'Indietro',
  plateHint: (step) => `Tocca ovunque per aggiungere ${step}. Scorri in su o in giù per cambiare il conteggio.`,
  minus: (step) => `Togli ${step}`,
  undo: 'Annulla ultimo tocco',
  edit: 'Modifica contatore',
  history: 'Cronologia',
  reset: 'Azzera',
  resetHint: 'Tieni premuto per azzerare',
  savedToHistory: 'Salvato nella cronologia',
  undoReset: 'Annulla',
  goalReached: 'Obiettivo raggiunto',
  pace: (perMinute) => `${perMinute} al minuto`,
  lastMinute: (n) => `${n} nell’ultimo minuto`,
  sinceLast: (clock) => `Ultimo tocco ${clock} fa`,
  sessionTime: (clock) => `Sessione ${clock}`,
  notStarted: 'Tocca per iniziare a contare',
  atLimit: 'Questo è il conteggio massimo.',

  editTitle: 'Modifica contatore',
  name: 'Nome',
  step: 'Passo',
  stepSpoken: (n) => `Passo ${n}`,
  goal: 'Obiettivo',
  noGoal: 'Nessun obiettivo',
  goalValue: (n) => `Obiettivo ${n}`,
  lessGoal: 'Riduci obiettivo',
  moreGoal: 'Aumenta obiettivo',
  colorLabel: 'Colore',
  save: 'Salva',
  cancel: 'Annulla',
  deleteCounter: 'Elimina',
  deleteTitle: (name) => `Eliminare ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Il suo conteggio di ${count} andrà perso per sempre.`
      : `Il suo conteggio di ${count} e ${sessions} ${sessions === 1 ? 'sessione salvata' : 'sessioni salvate'} andranno persi per sempre.`,

  historyEmptyTitle: 'Ancora nessuna sessione',
  historyEmptyHint: 'Azzera un contatore per salvare qui la sua sessione.',
  sessionRow: (when, count, duration) => `${when} · ${count} in ${duration}`,
  shareCsv: 'Condividi CSV',
  runningNow: 'Conteggio in corso',

  settingsTitle: 'Impostazioni',
  counting: 'Conteggio',
  tapClick: 'Vibrazione al tocco',
  tapClickHint: 'Una leggera vibrazione a ogni conteggio.',
  keepAwake: 'Schermo sempre acceso',
  keepAwakeHint: 'Mentre un contatore è aperto.',
  data: 'I tuoi dati',
  exportAll: 'Esporta tutto',
  exportHint: 'Tutte le sessioni in un file CSV per foglio di calcolo.',
  about: 'Informazioni',
  privacy: 'Privacy',
  support: 'Assistenza',
  terms: 'Condizioni d’uso',
  footer: 'Niente pubblicità, niente account. Funziona offline.',
  unreadable: 'Impossibile leggere i dati salvati. Sono stati messi da parte e nulla è stato sovrascritto.',
  shareFailed: 'Impossibile condividere il file.',

  csv: {
    counter: 'Contatore', started: 'Inizio', ended: 'Fine', count: 'Conteggio', taps: 'Tocchi', perMinute: 'Al minuto',
    status: 'Stato', running: 'in corso', filed: 'salvata',
  },
};

export default s;
