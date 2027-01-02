import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ro');
/** Romanian: "1 rată", "5 rate", "20 de rate". */
const counted = (n: number, one: string, many: string): string => {
  const c = plural.select(n);
  return c === 'one' ? `${n} ${one}` : c === 'few' ? `${n} ${many}` : `${n} de ${many}`;
};

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Rată lunară',
  plusExtra: (amount) => `plus ${amount} în avans`,
  principal: 'Principal',
  interest: 'Dobândă',
  totalInterest: 'Dobândă totală',
  totalPaid: 'Total de plată',
  lastPayment: 'Ultima rată',
  payments: (count) => counted(count, 'rată', 'rate'),
  saves: (amount, payments) => `Plățile în avans economisesc ${amount} din dobândă și ${counted(payments, 'rată', 'rate')}.`,
  savesInterestOnly: (amount) => `Plățile în avans economisesc ${amount} din dobândă.`,
  splitSpoken: (p, i) => `Principal ${p} la sută, dobândă ${i} la sută`,
  nothingBorrowed: 'Introdu o sumă pentru a vedea rata.',
  estimateNote: 'O estimare cu dobândă fixă și rate lunare. Cifrele creditorului tău pot fi diferite.',

  amount: 'Sumă',
  rate: 'Rata dobânzii',
  rateHint: '% pe an',
  term: 'Perioadă',
  years: 'Ani',
  months: 'Luni',
  firstPayment: 'Prima rată',
  earlierMonth: 'Cu o lună mai devreme',
  laterMonth: 'Cu o lună mai târziu',
  extraMonthly: 'În plus lunar',
  extraHint: 'Merge la principal',
  lump: 'Plată unică în avans',
  lumpAt: (n) => `Odată cu rata ${n}`,
  earlierPayment: 'Cu o rată mai devreme',
  laterPayment: 'Cu o rată mai târziu',
  amountError: 'Până la 999.999.999,99, cel mult două zecimale.',
  rateError: 'De la 0 la 99,999.',
  termError: 'De la 1 lună la 50 de ani, numere întregi.',

  schedule: 'Grafic',
  saveLoan: 'Salvează',
  savedLoans: 'Credite salvate',
  openSettings: 'Setări',
  save: 'Salvează',
  cancel: 'Anulează',
  delete: 'Șterge',
  compare: 'Compară',
  shareCsv: 'Trimite CSV',
  exportAll: 'Exportă creditele',
  backup: 'Creează copie',
  restore: 'Restaurează',
  restoreConfirm: 'Înlocuiește',
  startOver: 'Începe din nou',

  savedAs: (name) => `Salvat ca „${name}”`,

  saveTitle: 'Salvează creditul',
  name: 'Nume',
  namePlaceholder: 'Credit auto',
  full: 'Ai 50 de credite salvate. Șterge unul pentru a salva altul.',

  loansEmpty: 'Niciun credit salvat încă',
  loansEmptyHint: 'Salvează un credit din calculator ca să îl compari mai târziu.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} pe lună, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate}%`,
  termYears: (years) => counted(years, 'an', 'ani'),
  termMonths: (months) => counted(months, 'lună', 'luni'),
  perMonth: (amount) => `${amount} / lună`,
  pickTwo: 'Alege două credite de comparat.',
  pickSpoken: (name) => `Compară „${name}”`,
  openLoan: 'Deschide în calculator',
  deleteTitle: (name) => `Ștergi „${name}”?`,
  deleteMessage: 'Acest credit salvat va fi eliminat de pe telefon.',

  scheduleTitle: 'Grafic de rambursare',
  yearRow: (year) => year,
  balance: 'Sold',
  extra: 'În plus',
  paymentNo: (n) => `Nr. ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Rata ${n}, ${month}: plătit ${paid}, dobândă ${interest}, principal ${principal}, sold ${balance}`,

  compareTitle: 'Comparație',
  cheaper: (name, amount) => `„${name}”: dobândă mai mică cu ${amount}.`,
  sameCost: 'Ambele au același cost al dobânzii.',
  lowerPayment: (name, amount) => `„${name}”: rată lunară mai mică cu ${amount}.`,
  samePayment: 'Ambele au aceeași rată lunară.',

  settingsTitle: 'Setări',
  data: 'Datele tale',
  exportHint: 'Toate creditele salvate într-un fișier CSV',
  backupHint: 'Un fișier cu creditele tale salvate',
  restoreHint: 'Înlocuiește creditele salvate dintr-un fișier de rezervă',
  backupNever: 'Încă nu s-a creat niciun fișier de rezervă pe acest telefon.',
  backupAge: (days) =>
    days === 0 ? 'Ultimul fișier de rezervă: azi.' : days === 1 ? 'Ultimul fișier de rezervă: ieri.' : `Ultimul fișier de rezervă: acum ${counted(days, 'zi', 'zile')}.`,
  restoreTitle: (loans) => `Restaurezi ${counted(loans, 'credit salvat', 'credite salvate')}?`,
  restoreMessage: 'Creditele salvate pe acest telefon vor fi înlocuite. Mai întâi se păstrează o copie a lor pe telefon.',
  restoreDone: 'Restaurat.',
  restoreBad: 'Acest fișier nu este o copie de rezervă Loanrail completă. Nu s-a modificat nimic.',
  shareFailed: 'Nu s-a putut deschide meniul de partajare.',
  about: 'Despre',
  privacy: 'Confidențialitate',
  support: 'Asistență',
  terms: 'Termeni',
  footer: 'Funcționează offline. Creditele tale rămân pe acest telefon.',
  unreadable: 'Creditele salvate nu au putut fi citite. Sunt puse deoparte pe acest telefon; contactează asistența și nu se va pierde nimic.',

  csv: {
    n: 'Rată',
    month: 'Lună',
    paid: 'Plătit',
    interest: 'Dobândă',
    principal: 'Principal',
    extra: 'În plus',
    balance: 'Sold',
    name: 'Nume',
    amount: 'Sumă',
    rate: 'Dobândă %',
    months: 'Luni',
    first: 'Prima rată',
    payment: 'Rată lunară',
    total: 'Total de plată',
    payoff: 'Ultima rată',
  },
};

export default s;
