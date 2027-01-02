import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('hr');
const forms = (n: number, one: string, few: string, other: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : other;
};

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Mjesečna rata',
  plusExtra: (amount) => `plus ${amount} dodatno`,
  principal: 'Glavnica',
  interest: 'Kamate',
  totalInterest: 'Ukupne kamate',
  totalPaid: 'Ukupno za platiti',
  lastPayment: 'Zadnja rata',
  payments: (count) => `${count} ${forms(count, 'rata', 'rate', 'rata')}`,
  saves: (amount, payments) =>
    `Dodatnim uplatama štedite ${amount} na kamatama i otplaćujete ${payments} ${forms(payments, 'ratu', 'rate', 'rata')} manje.`,
  savesInterestOnly: (amount) => `Dodatnim uplatama štedite ${amount} na kamatama.`,
  splitSpoken: (p, i) => `Glavnica ${p} posto, kamate ${i} posto`,
  nothingBorrowed: 'Unesite iznos da vidite ratu.',
  estimateNote: 'Procjena uz fiksnu kamatnu stopu i mjesečne rate. Iznosi vašeg davatelja kredita mogu se razlikovati.',

  amount: 'Iznos',
  rate: 'Kamatna stopa',
  rateHint: '% godišnje',
  term: 'Rok otplate',
  years: 'Godine',
  months: 'Mjeseci',
  firstPayment: 'Prva rata',
  earlierMonth: 'Mjesec ranije',
  laterMonth: 'Mjesec kasnije',
  extraMonthly: 'Dodatno svaki mjesec',
  extraHint: 'Ide u glavnicu',
  lump: 'Jednokratna dodatna uplata',
  lumpAt: (n) => `Uz ratu br. ${n}`,
  earlierPayment: 'Rata ranije',
  laterPayment: 'Rata kasnije',
  amountError: 'Do 999.999.999,99, najviše dvije decimale.',
  rateError: 'Od 0 do 99,999.',
  termError: 'Od 1 mjeseca do 50 godina, cijeli brojevi.',

  schedule: 'Otplatni plan',
  saveLoan: 'Spremi kredit',
  savedLoans: 'Spremljeni krediti',
  openSettings: 'Postavke',
  save: 'Spremi',
  cancel: 'Odustani',
  delete: 'Izbriši',
  compare: 'Usporedi',
  shareCsv: 'Podijeli CSV',
  exportAll: 'Izvezi kredite',
  backup: 'Izradi kopiju',
  restore: 'Vrati',
  restoreConfirm: 'Zamijeni',
  startOver: 'Kreni ispočetka',

  savedAs: (name) => `Spremljeno kao „${name}”`,

  saveTitle: 'Spremi kredit',
  name: 'Naziv',
  namePlaceholder: 'Kredit za auto',
  full: 'Imate 50 spremljenih kredita. Izbrišite jedan da spremite novi.',

  loansEmpty: 'Još nema spremljenih kredita',
  loansEmptyHint: 'Spremite kredit iz kalkulatora da ga kasnije usporedite.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} mjesečno, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate} %`,
  termYears: (years) => `${years} ${forms(years, 'godina', 'godine', 'godina')}`,
  termMonths: (months) => `${months} ${forms(months, 'mjesec', 'mjeseca', 'mjeseci')}`,
  perMonth: (amount) => `${amount} / mj.`,
  pickTwo: 'Odaberite dva kredita za usporedbu.',
  pickSpoken: (name) => `Usporedi „${name}”`,
  openLoan: 'Otvori u kalkulatoru',
  deleteTitle: (name) => `Izbrisati „${name}”?`,
  deleteMessage: 'Ovaj spremljeni kredit bit će uklonjen s telefona.',

  scheduleTitle: 'Otplatni plan',
  yearRow: (year) => year,
  balance: 'Preostali dug',
  extra: 'Dodatno',
  paymentNo: (n) => `Br. ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Rata ${n}, ${month}: plaćeno ${paid}, kamata ${interest}, glavnica ${principal}, preostali dug ${balance}`,

  compareTitle: 'Usporedba',
  cheaper: (name, amount) => `„${name}”: kamate su manje za ${amount}.`,
  sameCost: 'Kamate su jednake za oba.',
  lowerPayment: (name, amount) => `„${name}”: mjesečna rata manja je za ${amount}.`,
  samePayment: 'Oba imaju jednaku mjesečnu ratu.',

  settingsTitle: 'Postavke',
  data: 'Vaši podaci',
  exportHint: 'Svi spremljeni krediti kao CSV datoteka',
  backupHint: 'Datoteka s vašim spremljenim kreditima',
  restoreHint: 'Zamijeni spremljene kredite iz datoteke kopije',
  backupNever: 'Na ovom telefonu još nije izrađena sigurnosna kopija.',
  backupAge: (days) =>
    days === 0
      ? 'Zadnja sigurnosna kopija: danas.'
      : days === 1
        ? 'Zadnja sigurnosna kopija: jučer.'
        : `Zadnja sigurnosna kopija: prije ${days} ${forms(days, 'dan', 'dana', 'dana')}.`,
  restoreTitle: (loans) => `Vratiti ${loans} ${forms(loans, 'spremljeni kredit', 'spremljena kredita', 'spremljenih kredita')}?`,
  restoreMessage: 'Spremljeni krediti na ovom telefonu bit će zamijenjeni. Njihova se kopija prije toga čuva na telefonu.',
  restoreDone: 'Vraćeno.',
  restoreBad: 'Ova datoteka nije potpuna sigurnosna kopija aplikacije Loanrail. Ništa nije promijenjeno.',
  shareFailed: 'Izbornik za dijeljenje nije se mogao otvoriti.',
  about: 'O aplikaciji',
  privacy: 'Privatnost',
  support: 'Podrška',
  terms: 'Uvjeti',
  footer: 'Radi bez interneta. Vaši krediti ostaju na ovom telefonu.',
  unreadable: 'Spremljene kredite nije bilo moguće pročitati. Odvojeni su na ovom telefonu; obratite se podršci i ništa neće biti izgubljeno.',

  csv: {
    n: 'Rata',
    month: 'Mjesec',
    paid: 'Plaćeno',
    interest: 'Kamata',
    principal: 'Glavnica',
    extra: 'Dodatno',
    balance: 'Preostali dug',
    name: 'Naziv',
    amount: 'Iznos',
    rate: 'Kamatna stopa %',
    months: 'Mjeseci',
    first: 'Prva rata',
    payment: 'Mjesečna rata',
    total: 'Ukupno za platiti',
    payoff: 'Zadnja rata',
  },
};

export default s;
