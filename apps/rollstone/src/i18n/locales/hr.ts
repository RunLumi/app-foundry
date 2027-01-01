import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const pl = (n: number, one: string, few: string, other: string) => {
  const category = pluralRules('hr').select(n);
  return category === 'one' ? one : category === 'few' ? few : other;
};

const s: Strings = {
  trayTitle: 'Kocke',
  roll: 'Baci',
  rollSpoken: (dice) => `Baci ${dice}`,
  chipSpoken: (die, count) => (count === 0 ? `${die}, nijedna na pladnju` : `${die}, ${count} na pladnju`),
  chipHint: 'Dodaje jednu. Kroz radnje možete ukloniti jednu.',
  takeOne: (die) => `Ukloni jednu ${die}`,
  modifier: 'Bonus',
  lessModifier: 'Smanji bonus',
  moreModifier: 'Povećaj bonus',
  modeNormal: 'Obično',
  modeAdvantage: 'Prednost',
  modeDisadvantage: 'Nedostatak',
  clearTray: 'Isprazni pladanj',
  typeDice: 'Upiši kocke',
  emptyTray: 'Dodirnite kocku da je stavite na pladanj',
  rangeLine: (min, max, mean) => (mean === null ? `Raspon ${min}–${max}` : `Raspon ${min}–${max} · prosjek ${mean}`),
  resultSpoken: (total, dice) => `Ukupno ${total}. ${dice}.`,
  faceSpoken: (face, kept) => (kept ? face : `${face}, odbačeno`),
  dropped: 'odbačeno',
  crit: 'Prirodna 20',
  fumble: 'Prirodna 1',
  lastRollHint: 'Spremno',

  saved: 'Spremljena bacanja',
  saveTray: 'Spremi bacanje',
  savedEmpty: 'Spremite bacanje koje često radite, poput udarca mačem.',
  presetSpoken: (name, dice) => `${name}, ${dice}. Baca odmah.`,
  presetHint: 'Dvaput dodirnite za bacanje. Radnje za uređivanje.',
  editPreset: 'Uredi bacanje',
  newPreset: 'Spremi bacanje',

  name: 'Naziv',
  namePlaceholder: 'Udarac mačem',
  dice: 'Kocke',
  dicePlaceholder: '1d8+3',
  useDice: 'Upotrijebi kocke',
  parseError: {
    empty: 'Upišite kocke, npr. 2d6.',
    syntax: 'To nije zapis kocaka. Probajte 2d6+3.',
    sides: 'Kocke imaju od 2 do 1000 strana.',
    count: 'Najviše 100 kocaka po bacanju.',
    keep: 'Zadržite barem jednu kocku, a ne više nego što bacate.',
    flat: 'Brojevi do 1000.',
    terms: 'Najviše 12 dijelova po bacanju.',
    long: 'Predugo je za jedno bacanje.',
  },
  notationHelp: 'Npr. 2d6+3, d20, 4d6kh3 (zadrži 3 najveće), 2d20kl1.',
  save: 'Spremi',
  cancel: 'Odustani',
  deletePreset: 'Izbriši',
  deleteTitle: (name) => `Izbrisati ${name}?`,
  deleteMessage: 'Spremljeno bacanje nestaje. Prošla bacanja ostaju u povijesti.',
  full: 'Imate 100 spremljenih bacanja. Izbrišite jedno da spremite novo.',

  history: 'Povijest',
  historyEmptyTitle: 'Još nema bacanja',
  historyEmptyHint: 'Svako bacanje stiže ovamo, najnovije prvo.',
  rollRow: (when, name, dice, total) => `${when}. ${name === null ? '' : `${name}, `}${dice}. Ukupno ${total}.`,
  shareCsv: 'Podijeli CSV',
  clearHistory: 'Očisti',
  clearTitle: (rolls) => `Izbrisati ${rolls} ${pl(rolls, 'bacanje', 'bacanja', 'bacanja')}?`,
  clearMessage: 'Povijest se prazni. Spremljena bacanja ostaju.',
  rollAgain: 'Ponovi ovo bacanje',

  settingsTitle: 'Postavke',
  openSettings: 'Postavke',
  rolling: 'Bacanje',
  haptics: 'Vibracija bacanja',
  hapticsHint: 'Kratka vibracija kad se kocke zaustave.',
  data: 'Vaši podaci',
  exportAll: 'Izvezi sve',
  exportHint: 'Sva bacanja u CSV datoteci za proračunsku tablicu.',
  backup: 'Napravi kopiju',
  backupHint: 'Spremljena bacanja i povijest u jednoj vašoj datoteci.',
  restore: 'Vrati',
  restoreHint: 'Zamijenite sadržaj datotekom sigurnosne kopije.',
  restoreTitle: (presets, rolls) =>
    `Vratiti ${presets} ${pl(presets, 'spremljeno bacanje', 'spremljena bacanja', 'spremljenih bacanja')} i ${rolls} ${pl(rolls, 'bacanje', 'bacanja', 'bacanja')} iz povijesti?`,
  restoreMessage: 'Sve što je sada u aplikaciji bit će zamijenjeno. Kopija ostaje na telefonu.',
  restoreConfirm: 'Zamijeni',
  restoreBad: 'Ova datoteka nije sigurnosna kopija za Rollstone ili je oštećena. Ništa nije promijenjeno.',
  restoreDone: 'Sigurnosna kopija je vraćena.',
  backupNever: 'Još nema sigurnosne kopije',
  backupAge: (days) =>
    days === 0
      ? 'Kopija izrađena danas'
      : days === 1
        ? 'Kopija izrađena jučer'
        : `Kopija izrađena prije ${days} ${pl(days, 'dan', 'dana', 'dana')}`,
  about: 'O aplikaciji',
  privacy: 'Privatnost',
  support: 'Podrška',
  terms: 'Uvjeti korištenja',
  footer: 'Poštene kocke iz sigurnog izvora slučajnosti u vašem telefonu. Bez oglasa i računa.',
  unreadable: 'Spremljene podatke nije bilo moguće pročitati. Stavljeni su sa strane i ništa nije prepisano.',
  shareFailed: 'Datoteku nije bilo moguće podijeliti.',
  back: 'Natrag',

  csv: { time: 'Vrijeme', name: 'Naziv', dice: 'Kocke', faces: 'Strane', total: 'Ukupno' },

  offerTitle: 'Podsjetnik prije igre?',
  offerBody: 'Samo o vašim bacanjima, najviše svakih nekoliko dana. Isključuje se u postavkama.',
  offerYes: 'Podsjeti me',
  offerNo: 'Ne sada',
  nudgesSection: 'Podsjetnici',
  turnOn: 'Uključi',
  kind: { rhythm: 'Večer za igru', recap: 'Zadnja partija', preset: 'Nebačena bacanja' },
  kindHint: {
    rhythm: 'Na dan u tjednu kad obično bacate.',
    recap: 'Nekoliko dana nakon partije s prirodnom 20.',
    preset: 'Spremljeno bacanje koje još nikad niste bacili.',
  },
  hour: 'Doba dana',
  hours: { 9: 'Jutro', 13: 'Podne', 18: 'Večer' },
  lines: {
    rhythm: [
      ['Opet taj dan: {day}', 'Dan: {day}. Od zadnjih pet tjedana kocke su bile vani ovoliko puta: {count}. Spremne su.'],
      ['Provjera stola', 'Danas je {day}. Netko za vašim stolom već traži olovku.'],
      ['Kocke su tople', 'Uobičajeni dan: {day}. Ponesite sreću koju ste čuvali cijeli tjedan.'],
      ['Prije partije', 'Navika za dan {day}, tjedana zaredom: {count}. Pladanj je gdje ste ga ostavili.'],
      ['Večer za dan {day}', 'Grickalice, listovi lika, kocke. Jedno od toga već vam je u džepu.'],
      ['Prozivka', 'Svaki nedavni {day} imao je kocke. Može i ovaj.'],
    ],
    recap: [
      ['Prirodne 20: {crits}', 'Partija, {day}: prirodne 20: {crits}, bacanja: {rolls}. Kocke pamte.'],
      ['O danu {day}', 'Najbolji zbroj {best}, prirodne 20: {crits}. Recite stolu da ste to planirali.'],
      ['Još se prepričava', 'Partija, {day}. Bacanja: {rolls}, prirodne 20: {crits}. Nitko nije zaboravio.'],
      ['Sreća u arhivi', 'Povijest i dalje pokazuje dan {day}: prirodne 20: {crits}, najbolje {best}.'],
      ['Čista dvadesetka', 'Brojač prirodnih 20 za dan {day}: {crits}. Povijest čuva dokaze.'],
      ['Kocke, {day}', 'Bacanja: {rolls}, najbolje: {best}, prirodne 20: {crits}. Iste kocke idući put.'],
    ],
    preset: [
      ['{name} čeka', 'Spremili ste {dice}, a nikad niste bacili. Jedan dodir kad zatreba.'],
      ['Spremljeno, nebačeno', '{name} ({dice}) još stoji na polici. Prvo bacanje je vaše.'],
      ['Kad vi budete spremni', '{name} je na jedan dodir: {dice}, netaknuto.'],
      ['Nebačeno', '{name} još nije vidjelo stol. {dice}, kad dođe trenutak.'],
      ['Tiha zaliha', '{dice} za {name}: spremljeno i još čeka prvo bacanje.'],
      ['U pripravnosti', '{name}: {dice}. Spremljeno s razlogom. Možda baš večeras.'],
    ],
  },
};

export default s;
