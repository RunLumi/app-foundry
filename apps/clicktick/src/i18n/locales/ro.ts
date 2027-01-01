import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const s: Strings = {
  color: { brass: 'Alamă', signal: 'Roșu', teal: 'Turcoaz', cobalt: 'Albastru', moss: 'Verde', plum: 'Prună' },

  countersTitle: 'Contoare',
  addCounter: 'Adaugă contor',
  defaultName: 'Contor',
  emptyTitle: 'Numără orice',
  emptyHint: 'Oameni la ușă, ture, repetări, rânduri. O atingere pentru fiecare.',
  openSettings: 'Configurări',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} din ${goal}`),
  openHint: 'Deschide contorul.',
  goalShort: (goal) => `Țintă ${goal}`,

  back: 'Înapoi',
  plateHint: (step) => `Atinge oriunde pentru a aduna ${step}. Glisează în sus sau în jos pentru a schimba numărul.`,
  minus: (step) => `Scade ${step}`,
  undo: 'Anulează ultima atingere',
  edit: 'Editează contorul',
  history: 'Istoric',
  reset: 'Resetează',
  resetHint: 'Ține apăsat pentru resetare',
  savedToHistory: 'Salvat în istoric',
  undoReset: 'Anulează',
  goalReached: 'Țintă atinsă',
  pace: (perMinute) => `${perMinute} pe min`,
  lastMinute: (n) => `${n} în ultimul minut`,
  sinceLast: (clock) => `Ultima atingere acum ${clock}`,
  sessionTime: (clock) => `Sesiune ${clock}`,
  notStarted: 'Atinge pentru a începe numărarea',
  atLimit: 'Acesta este cel mai mare număr posibil.',

  editTitle: 'Editează contorul',
  name: 'Nume',
  step: 'Pas',
  stepSpoken: (n) => `Pas ${n}`,
  goal: 'Țintă',
  noGoal: 'Fără țintă',
  goalValue: (n) => `Țintă ${n}`,
  lessGoal: 'Micșorează ținta',
  moreGoal: 'Mărește ținta',
  colorLabel: 'Culoare',
  save: 'Salvează',
  cancel: 'Anulează',
  deleteCounter: 'Șterge',
  deleteTitle: (name) => `Ștergi ${name}?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Numărul ${count} va dispărea definitiv.`;
    const form = pluralRules('ro').select(sessions);
    const saved =
      form === 'one' ? `${sessions} sesiune salvată`
      : form === 'few' ? `${sessions} sesiuni salvate`
      : `${sessions} de sesiuni salvate`;
    return `Numărul ${count} și ${saved} vor dispărea definitiv.`;
  },

  historyEmptyTitle: 'Nicio sesiune încă',
  historyEmptyHint: 'Resetează un contor pentru a-i salva sesiunea aici.',
  sessionRow: (when, count, duration) => `${when} · ${count} în ${duration}`,
  shareCsv: 'Partajează CSV',
  runningNow: 'Se numără',

  settingsTitle: 'Configurări',
  counting: 'Numărare',
  tapClick: 'Clic tactil',
  tapClickHint: 'O vibrație ușoară la fiecare numărare.',
  keepAwake: 'Ecran mereu aprins',
  keepAwakeHint: 'Cât timp un contor este deschis.',
  data: 'Datele tale',
  exportAll: 'Exportă tot',
  exportHint: 'Toate sesiunile într-un fișier CSV pentru foi de calcul.',
  about: 'Despre',
  privacy: 'Confidențialitate',
  support: 'Asistență',
  terms: 'Condiții de utilizare',
  footer: 'Fără reclame, fără cont. Funcționează offline.',
  unreadable: 'Datele salvate nu au putut fi citite. Au fost puse deoparte și nu s-a scris nimic peste ele.',
  shareFailed: 'Fișierul nu a putut fi partajat.',

  csv: {
    counter: 'Contor', started: 'Început', ended: 'Sfârșit', count: 'Număr', taps: 'Atingeri', perMinute: 'Pe minut',
    status: 'Stare', running: 'în curs', filed: 'salvată',
  },
};

export default s;
