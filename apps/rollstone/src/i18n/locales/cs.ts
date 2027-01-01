import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const rules = pluralRules('cs');
const p = (n: number, one: string, few: string, other: string) => {
  const category = rules.select(n);
  return category === 'one' ? one : category === 'few' ? few : other;
};

const s: Strings = {
  trayTitle: 'Kostky',
  roll: 'Hodit',
  rollSpoken: (dice) => `Hodit ${dice}`,
  chipSpoken: (die, count) =>
    count === 0 ? `${die}, na tácu žádná` : `${die}, na tácu ${count} ${p(count, 'kostka', 'kostky', 'kostek')}`,
  chipHint: 'Přidá jednu. Odebrat jde přes akce.',
  takeOne: (die) => `Odebrat jednu ${die}`,
  modifier: 'Bonus',
  lessModifier: 'Snížit bonus',
  moreModifier: 'Zvýšit bonus',
  modeNormal: 'Normálně',
  modeAdvantage: 'Výhoda',
  modeDisadvantage: 'Nevýhoda',
  clearTray: 'Vyprázdnit tác',
  typeDice: 'Napsat kostky',
  emptyTray: 'Klepni na kostku a dej ji na tác',
  rangeLine: (min, max, mean) => (mean === null ? `Rozsah ${min}–${max}` : `Rozsah ${min}–${max} · průměr ${mean}`),
  resultSpoken: (total, dice) => `Celkem ${total}. ${dice}.`,
  faceSpoken: (face, kept) => (kept ? face : `${face}, vyřazeno`),
  dropped: 'vyřazeno',
  crit: 'Přirozená 20',
  fumble: 'Přirozená 1',
  lastRollHint: 'Připraveno',

  saved: 'Uložené hody',
  saveTray: 'Uložit hod',
  savedEmpty: 'Ulož si hod, který házíš často, třeba úder mečem.',
  presetSpoken: (name, dice) => `${name}, ${dice}. Hodí hned.`,
  presetHint: 'Dvojitým klepnutím hodíš. Úpravy jsou v akcích.',
  editPreset: 'Upravit uložený hod',
  newPreset: 'Uložit hod',

  name: 'Název',
  namePlaceholder: 'Úder mečem',
  dice: 'Kostky',
  dicePlaceholder: '1d8+3',
  useDice: 'Použít kostky',
  parseError: {
    empty: 'Napiš nějaké kostky, třeba 2d6.',
    syntax: 'Tohle není zápis kostek. Zkus 2d6+3.',
    sides: 'Kostky mají 2 až 1000 stěn.',
    count: 'V jednom hodu nejvýš 100 kostek.',
    keep: 'Ponech aspoň jednu kostku a ne víc, než házíš.',
    flat: 'Čísla nejvýš 1000.',
    terms: 'V jednom hodu nejvýš 12 částí.',
    long: 'Na jeden hod je to moc dlouhé.',
  },
  notationHelp: 'Třeba 2d6+3, d20, 4d6kh3 (3 nejvyšší), 2d20kl1.',
  save: 'Uložit',
  cancel: 'Zrušit',
  deletePreset: 'Smazat',
  deleteTitle: (name) => `Smazat ${name}?`,
  deleteMessage: 'Uložený hod zmizí. Minulé hody zůstanou v historii.',
  full: 'Máš 100 uložených hodů. Jeden smaž, ať můžeš uložit další.',

  history: 'Historie',
  historyEmptyTitle: 'Zatím žádné hody',
  historyEmptyHint: 'Každý hod skončí tady, nejnovější nahoře.',
  rollRow: (when, name, dice, total) => `${when}. ${name === null ? '' : `${name}, `}${dice}. Celkem ${total}.`,
  shareCsv: 'Sdílet CSV',
  clearHistory: 'Vymazat',
  clearTitle: (rolls) => `Vymazat ${rolls} ${p(rolls, 'hod', 'hody', 'hodů')}?`,
  clearMessage: 'Historie se vyprázdní. Uložené hody zůstanou.',
  rollAgain: 'Hodit tohle znovu',

  settingsTitle: 'Nastavení',
  openSettings: 'Nastavení',
  rolling: 'Házení',
  haptics: 'Cvaknutí při hodu',
  hapticsHint: 'Krátké zavibrování, když kostky dopadnou.',
  data: 'Tvoje data',
  exportAll: 'Exportovat vše',
  exportHint: 'Všechny hody v souboru CSV pro tabulku.',
  backup: 'Zálohovat',
  backupHint: 'Uložené hody a historie v jednom souboru, který máš u sebe.',
  restore: 'Obnovit',
  restoreHint: 'Nahradí zdejší obsah souborem se zálohou.',
  restoreTitle: (presets, rolls) =>
    `Obnovit ${presets} ${p(presets, 'uložený hod', 'uložené hody', 'uložených hodů')} a ${rolls} ${p(rolls, 'hod', 'hody', 'hodů')} z historie?`,
  restoreMessage: 'Vše, co je teď v aplikaci, se nahradí. Kopie zůstane v telefonu.',
  restoreConfirm: 'Nahradit',
  restoreBad: 'Tenhle soubor není záloha Rollstone, nebo je poškozený. Nic se nezměnilo.',
  restoreDone: 'Záloha obnovena.',
  backupNever: 'Zatím žádný soubor se zálohou',
  backupAge: (days) =>
    days === 0
      ? 'Záloha vytvořena dnes'
      : days === 1
        ? 'Záloha vytvořena včera'
        : `Záloha vytvořena před ${days} ${p(days, 'dnem', 'dny', 'dny')}`,
  about: 'O aplikaci',
  privacy: 'Soukromí',
  support: 'Podpora',
  terms: 'Podmínky použití',
  footer: 'Férové kostky z bezpečného zdroje náhody v telefonu. Bez reklam a bez účtu.',
  unreadable: 'Uložená data nešla přečíst. Jsou odložená stranou a nic je nepřepsalo.',
  shareFailed: 'Soubor se nepodařilo sdílet.',
  back: 'Zpět',

  csv: { time: 'Čas', name: 'Název', dice: 'Kostky', faces: 'Stěny', total: 'Celkem' },

  offerTitle: 'Šťouchnout před hraním?',
  offerBody: 'Jen o tvých hodech, nanejvýš jednou za pár dní. Vypneš v Nastavení.',
  offerYes: 'Šťouchej mě',
  offerNo: 'Teď ne',
  nudgesSection: 'Připomínky',
  turnOn: 'Zapnout',
  kind: { rhythm: 'Herní večer', recap: 'Poslední sezení', preset: 'Nehozené hody' },
  kindHint: {
    rhythm: 'V den v týdnu, kdy obvykle házíš.',
    recap: 'Pár dní po sezení s přirozenou 20.',
    preset: 'Uložený hod, který ještě nikdy nepadl.',
  },
  hour: 'Denní doba',
  hours: { 9: 'Ráno', 13: 'Poledne', 18: 'Večer' },
  lines: {
    rhythm: [
      ['Zase {day}', 'Den: {day}. Kostky byly venku v {count} z posledních 5 týdnů. Jsou připravené.'],
      ['Kontrola stolu', 'Je {day}. Někdo od vašeho stolu už shání tužku.'],
      ['Kostky se hřejí', 'Je tu {day}, jako obvykle. Přines štěstí, co sis celý týden šetřil.'],
      ['Před sezením', 'Tvůj zvyk na {day} drží, týdnů z posledních: {count}. Tác je, kde zůstal.'],
      ['Herní {day}', 'Chipsy, deníky postav, kostky. Jedno z toho máš v kapse.'],
      ['Prezence', 'Poslední dobou měl každý {day} kostky. Tenhle je může mít taky.'],
    ],
    recap: [
      ['Přirozené 20: {crits}', 'Sezení ({day}): přirozené 20 {crits}×, hodů {rolls}. Kostky nezapomínají.'],
      ['K minulému sezení', 'Nejlepší součet {best}, přirozené 20: {crits}×. Řekni u stolu, že to byl plán.'],
      ['Pořád se o tom mluví', '{day}: hodů {rolls}, přirozených 20: {crits}. Nikdo nezapomněl.'],
      ['Štěstí v archivu', 'Historie si pamatuje ({day}): přirozené 20 {crits}×, nejlepší součet {best}.'],
      ['Čistá dvacítka', 'Padla {crits}×, den: {day}. Historie má účtenky.'],
      ['Kostky, den {day}', 'Hodů {rolls}, nejlepší {best}, přirozené 20: {crits}×. Příště stejné kostky.'],
    ],
    preset: [
      ['{name} čeká', 'Máš uloženo {dice} a ještě nepadlo. Jedno klepnutí, až půjde do tuhého.'],
      ['Uloženo, nehozeno', '{name} ({dice}) pořád leží na poličce. První hod je tvůj.'],
      ['Připraveno', '{name} je na jedno klepnutí: {dice}, netknuté.'],
      ['Bez premiéry', '{name} ještě nevidělo stůl. {dice}, až přijde chvíle.'],
      ['Tichá zásoba', '{dice} pod názvem {name}, uloženo a čeká na první hod.'],
      ['V záloze', '{name}: {dice}. Uložil sis to z nějakého důvodu. Třeba dnes.'],
    ],
  },
};
export default s;
