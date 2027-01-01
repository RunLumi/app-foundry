import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const s: Strings = {
  color: { brass: 'Mosadzná', signal: 'Červená', teal: 'Tyrkysová', cobalt: 'Modrá', moss: 'Zelená', plum: 'Slivková' },

  countersTitle: 'Počítadlá',
  addCounter: 'Pridať počítadlo',
  defaultName: 'Počítadlo',
  emptyTitle: 'Počítajte čokoľvek',
  emptyHint: 'Ľudia pri vchode, kolá, opakovania, riadky. Každé jedným ťuknutím.',
  openSettings: 'Nastavenia',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} z ${goal}`),
  openHint: 'Otvorí počítadlo.',
  goalShort: (goal) => `Cieľ ${goal}`,

  back: 'Späť',
  plateHint: (step) => `Ťuknutím kdekoľvek pripočítate ${step}. Potiahnutím nahor alebo nadol zmeníte počet.`,
  minus: (step) => `Odpočítať ${step}`,
  undo: 'Vrátiť posledné ťuknutie',
  edit: 'Upraviť počítadlo',
  history: 'História',
  reset: 'Vynulovať',
  resetHint: 'Podržaním vynulujete',
  savedToHistory: 'Uložené do histórie',
  undoReset: 'Vrátiť',
  goalReached: 'Cieľ dosiahnutý',
  pace: (perMinute) => `${perMinute} za min`,
  lastMinute: (n) => `${n} za poslednú minútu`,
  sinceLast: (clock) => `Posledné ťuknutie pred ${clock}`,
  sessionTime: (clock) => `Relácia ${clock}`,
  notStarted: 'Ťuknutím začnite počítať',
  atLimit: 'Toto je najvyšší možný počet.',

  editTitle: 'Upraviť počítadlo',
  name: 'Názov',
  step: 'Krok',
  stepSpoken: (n) => `Krok ${n}`,
  goal: 'Cieľ',
  noGoal: 'Bez cieľa',
  goalValue: (n) => `Cieľ ${n}`,
  lessGoal: 'Znížiť cieľ',
  moreGoal: 'Zvýšiť cieľ',
  colorLabel: 'Farba',
  save: 'Uložiť',
  cancel: 'Zrušiť',
  deleteCounter: 'Vymazať',
  deleteTitle: (name) => `Vymazať ${name}?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Počet ${count} sa natrvalo vymaže.`;
    switch (pluralRules('sk').select(sessions)) {
      case 'one':
        return `Počet ${count} a ${sessions} uložená relácia sa natrvalo vymažú.`;
      case 'few':
        return `Počet ${count} a ${sessions} uložené relácie sa natrvalo vymažú.`;
      default:
        return `Počet ${count} a ${sessions} uložených relácií sa natrvalo vymaže.`;
    }
  },

  historyEmptyTitle: 'Zatiaľ žiadne relácie',
  historyEmptyHint: 'Po vynulovaní počítadla sa sem uloží jeho relácia.',
  sessionRow: (when, count, duration) => `${when} · ${count} za ${duration}`,
  shareCsv: 'Zdieľať CSV',
  runningNow: 'Práve sa počíta',

  settingsTitle: 'Nastavenia',
  counting: 'Počítanie',
  tapClick: 'Odozva ťuknutia',
  tapClickHint: 'Jemná vibrácia pri každom započítaní.',
  keepAwake: 'Nevypínať obrazovku',
  keepAwakeHint: 'Kým je otvorené počítadlo.',
  data: 'Vaše údaje',
  exportAll: 'Exportovať všetko',
  exportHint: 'Všetky relácie ako súbor CSV pre tabuľkový editor.',
  about: 'O aplikácii',
  privacy: 'Súkromie',
  support: 'Podpora',
  terms: 'Podmienky používania',
  footer: 'Bez reklám a bez účtu. Funguje offline.',
  unreadable: 'Uložené údaje sa nepodarilo prečítať. Sú odložené bokom a nič ich neprepísalo.',
  shareFailed: 'Súbor sa nepodarilo zdieľať.',

  csv: {
    counter: 'Počítadlo', started: 'Začiatok', ended: 'Koniec', count: 'Počet', taps: 'Ťuknutia', perMinute: 'Za minútu',
    status: 'Stav', running: 'prebieha', filed: 'uložené',
  },
};

export default s;
