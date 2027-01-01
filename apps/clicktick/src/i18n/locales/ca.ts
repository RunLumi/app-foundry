import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Llautó', signal: 'Vermell', teal: 'Xarxet', cobalt: 'Blau', moss: 'Verd', plum: 'Pruna' },

  countersTitle: 'Comptadors',
  addCounter: 'Afegeix comptador',
  defaultName: 'Comptador',
  emptyTitle: 'Compta el que vulguis',
  emptyHint: 'Gent a la porta, voltes, repeticions, passades. Un toc cadascun.',
  openSettings: 'Configuració',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} de ${goal}`),
  openHint: 'Obre el comptador.',
  goalShort: (goal) => `Objectiu ${goal}`,

  back: 'Enrere',
  plateHint: (step) => `Toca qualsevol lloc per sumar ${step}. Llisca amunt o avall per canviar el recompte.`,
  minus: (step) => `Resta ${step}`,
  undo: "Desfés l'últim toc",
  edit: 'Edita el comptador',
  history: 'Historial',
  reset: 'Reinicia',
  resetHint: 'Mantén premut per reiniciar',
  savedToHistory: "Desat a l'historial",
  undoReset: 'Desfés',
  goalReached: 'Objectiu assolit',
  pace: (perMinute) => `${perMinute} per min`,
  lastMinute: (n) => `${n} en l'últim minut`,
  sinceLast: (clock) => `Últim toc fa ${clock}`,
  sessionTime: (clock) => `Sessió ${clock}`,
  notStarted: 'Toca per començar a comptar',
  atLimit: 'Aquest és el recompte màxim.',

  editTitle: 'Edita el comptador',
  name: 'Nom',
  step: 'Increment',
  stepSpoken: (n) => `Increment ${n}`,
  goal: 'Objectiu',
  noGoal: 'Sense objectiu',
  goalValue: (n) => `Objectiu ${n}`,
  lessGoal: "Abaixa l'objectiu",
  moreGoal: "Apuja l'objectiu",
  colorLabel: 'Color',
  save: 'Desa',
  cancel: 'Cancel·la',
  deleteCounter: 'Elimina',
  deleteTitle: (name) => `Vols eliminar ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `El recompte de ${count} s'eliminarà per sempre.`
      : `El recompte de ${count} i ${sessions} ${sessions === 1 ? 'sessió desada' : 'sessions desades'} s'eliminaran per sempre.`,

  historyEmptyTitle: 'Encara no hi ha sessions',
  historyEmptyHint: 'Reinicia un comptador per desar-ne la sessió aquí.',
  sessionRow: (when, count, duration) => `${when} · ${count} en ${duration}`,
  shareCsv: 'Comparteix CSV',
  runningNow: 'Comptant ara',

  settingsTitle: 'Configuració',
  counting: 'Recompte',
  tapClick: 'Vibració en tocar',
  tapClickHint: 'Una vibració suau a cada recompte.',
  keepAwake: 'Pantalla sempre encesa',
  keepAwakeHint: 'Mentre hi ha un comptador obert.',
  data: 'Les teves dades',
  exportAll: 'Exporta-ho tot',
  exportHint: 'Totes les sessions en un fitxer CSV per a un full de càlcul.',
  about: 'Quant a',
  privacy: 'Privadesa',
  support: 'Assistència',
  terms: "Condicions d'ús",
  footer: 'Sense anuncis ni compte. Funciona sense connexió.',
  unreadable: "No s'han pogut llegir les dades desades. S'han apartat i no s'hi ha escrit res a sobre.",
  shareFailed: "No s'ha pogut compartir el fitxer.",

  csv: {
    counter: 'Comptador', started: 'Inici', ended: 'Final', count: 'Recompte', taps: 'Tocs', perMinute: 'Per minut',
    status: 'Estat', running: 'en curs', filed: 'desada',
  },
};

export default s;
