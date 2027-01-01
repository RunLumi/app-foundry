import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('cs');

const savedSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `${n} uložená relace`;
    case 'few':
      return `${n} uložené relace`;
    default:
      return `${n} uložených relací`;
  }
};

const s: Strings = {
  color: { brass: 'Mosazná', signal: 'Červená', teal: 'Tyrkysová', cobalt: 'Modrá', moss: 'Zelená', plum: 'Švestková' },

  countersTitle: 'Počítadla',
  addCounter: 'Přidat počítadlo',
  defaultName: 'Počítadlo',
  emptyTitle: 'Počítejte cokoli',
  emptyHint: 'Lidé u dveří, kola, opakování, řady. Každé jedním klepnutím.',
  openSettings: 'Nastavení',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} z ${goal}`),
  openHint: 'Otevře počítadlo.',
  goalShort: (goal) => `Cíl ${goal}`,

  back: 'Zpět',
  plateHint: (step) => `Klepnutím kamkoli přičtete ${step}. Přejetím nahoru nebo dolů počet změníte.`,
  minus: (step) => `Odečíst ${step}`,
  undo: 'Vrátit poslední klepnutí',
  edit: 'Upravit počítadlo',
  history: 'Historie',
  reset: 'Vynulovat',
  resetHint: 'Podržením vynulujete',
  savedToHistory: 'Uloženo do historie',
  undoReset: 'Vrátit',
  goalReached: 'Cíl splněn',
  pace: (perMinute) => `${perMinute} za min`,
  lastMinute: (n) => `${n} za poslední minutu`,
  sinceLast: (clock) => `Poslední klepnutí před ${clock}`,
  sessionTime: (clock) => `Relace ${clock}`,
  notStarted: 'Klepnutím začněte počítat',
  atLimit: 'Toto je nejvyšší možný počet.',

  editTitle: 'Upravit počítadlo',
  name: 'Název',
  step: 'Krok',
  stepSpoken: (n) => `Krok ${n}`,
  goal: 'Cíl',
  noGoal: 'Bez cíle',
  goalValue: (n) => `Cíl ${n}`,
  lessGoal: 'Snížit cíl',
  moreGoal: 'Zvýšit cíl',
  colorLabel: 'Barva',
  save: 'Uložit',
  cancel: 'Zrušit',
  deleteCounter: 'Smazat',
  deleteTitle: (name) => `Smazat ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Nenávratně se smaže počet ${count}.`
      : `Nenávratně se smaže počet ${count} a ${savedSessions(sessions)}.`,

  historyEmptyTitle: 'Zatím žádné relace',
  historyEmptyHint: 'Vynulováním počítadla sem uložíte jeho relaci.',
  sessionRow: (when, count, duration) => `${when} · ${count} za ${duration}`,
  shareCsv: 'Sdílet CSV',
  runningNow: 'Právě se počítá',

  settingsTitle: 'Nastavení',
  counting: 'Počítání',
  tapClick: 'Vibrace klepnutí',
  tapClickHint: 'Jemná vibrace při každém započtení.',
  keepAwake: 'Nechat displej zapnutý',
  keepAwakeHint: 'Dokud je otevřené počítadlo.',
  data: 'Vaše data',
  exportAll: 'Exportovat vše',
  exportHint: 'Všechny relace jako soubor CSV pro tabulkový procesor.',
  about: 'O aplikaci',
  privacy: 'Soukromí',
  support: 'Podpora',
  terms: 'Podmínky použití',
  footer: 'Bez reklam a bez účtu. Funguje offline.',
  unreadable: 'Uložená data se nepodařilo načíst. Byla odložena stranou a nic je nepřepsalo.',
  shareFailed: 'Soubor se nepodařilo sdílet.',

  csv: {
    counter: 'Počítadlo', started: 'Začátek', ended: 'Konec', count: 'Počet', taps: 'Klepnutí', perMinute: 'Za minutu',
    status: 'Stav', running: 'probíhá', filed: 'uloženo',
  },
};

export default s;
