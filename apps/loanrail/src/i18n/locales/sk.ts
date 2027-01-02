import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('sk');
const forms = (n: number, one: string, few: string, other: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : other;
};

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Mesačná splátka',
  plusExtra: (amount) => `plus ${amount} navyše`,
  principal: 'Istina',
  interest: 'Úroky',
  totalInterest: 'Úroky spolu',
  totalPaid: 'Zaplatené spolu',
  lastPayment: 'Posledná splátka',
  payments: (count) => `${count} ${forms(count, 'splátka', 'splátky', 'splátok')}`,
  saves: (amount, payments) =>
    `Mimoriadnymi splátkami ušetríte na úrokoch ${amount} a splácate o ${payments} ${forms(payments, 'splátku', 'splátky', 'splátok')} menej.`,
  savesInterestOnly: (amount) => `Mimoriadnymi splátkami ušetríte na úrokoch ${amount}.`,
  splitSpoken: (p, i) => `Istina ${p} percent, úroky ${i} percent`,
  nothingBorrowed: 'Zadajte sumu a uvidíte splátku.',
  estimateNote: 'Odhad s pevnou sadzbou a mesačnými splátkami. Údaje vášho poskytovateľa úveru sa môžu líšiť.',

  amount: 'Suma',
  rate: 'Sadzba',
  rateHint: '% ročne',
  term: 'Doba splácania',
  years: 'Roky',
  months: 'Mesiace',
  firstPayment: 'Prvá splátka',
  earlierMonth: 'O mesiac skôr',
  laterMonth: 'O mesiac neskôr',
  extraMonthly: 'Navyše každý mesiac',
  extraHint: 'Ide na istinu',
  lump: 'Jednorazová mimoriadna splátka',
  lumpAt: (n) => `So splátkou č. ${n}`,
  earlierPayment: 'O splátku skôr',
  laterPayment: 'O splátku neskôr',
  amountError: 'Najviac 999 999 999,99, maximálne dve desatinné miesta.',
  rateError: 'Od 0 do 99,999.',
  termError: 'Od 1 mesiaca do 50 rokov, celé čísla.',

  schedule: 'Kalendár',
  saveLoan: 'Uložiť úver',
  savedLoans: 'Uložené úvery',
  openSettings: 'Nastavenia',
  save: 'Uložiť',
  cancel: 'Zrušiť',
  delete: 'Odstrániť',
  compare: 'Porovnať',
  shareCsv: 'Zdieľať CSV',
  exportAll: 'Exportovať úvery',
  backup: 'Zálohovať',
  restore: 'Obnoviť',
  restoreConfirm: 'Nahradiť',
  startOver: 'Začať odznova',

  savedAs: (name) => `Uložené ako „${name}“`,

  saveTitle: 'Uložiť úver',
  name: 'Názov',
  namePlaceholder: 'Úver na auto',
  full: 'Máte 50 uložených úverov. Odstráňte jeden, aby ste mohli uložiť ďalší.',

  loansEmpty: 'Zatiaľ žiadne uložené úvery',
  loansEmptyHint: 'Uložte úver z kalkulačky a neskôr ho porovnajte.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} mesačne, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate} %`,
  termYears: (years) => `${years} ${forms(years, 'rok', 'roky', 'rokov')}`,
  termMonths: (months) => `${months} ${forms(months, 'mesiac', 'mesiace', 'mesiacov')}`,
  perMonth: (amount) => `${amount} / mes.`,
  pickTwo: 'Vyberte dva úvery na porovnanie.',
  pickSpoken: (name) => `Porovnať „${name}“`,
  openLoan: 'Otvoriť v kalkulačke',
  deleteTitle: (name) => `Odstrániť „${name}“?`,
  deleteMessage: 'Tento uložený úver sa z telefónu odstráni.',

  scheduleTitle: 'Splátkový kalendár',
  yearRow: (year) => year,
  balance: 'Zostatok',
  extra: 'Navyše',
  paymentNo: (n) => `Č. ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Splátka ${n}, ${month}: zaplatené ${paid}, úrok ${interest}, istina ${principal}, zostatok ${balance}`,

  compareTitle: 'Porovnanie',
  cheaper: (name, amount) => `„${name}“: na úrokoch o ${amount} menej.`,
  sameCost: 'Na úrokoch vyjdú oba rovnako.',
  lowerPayment: (name, amount) => `„${name}“: mesačná splátka o ${amount} nižšia.`,
  samePayment: 'Oba majú rovnakú mesačnú splátku.',

  settingsTitle: 'Nastavenia',
  data: 'Vaše údaje',
  exportHint: 'Všetky uložené úvery ako súbor CSV',
  backupHint: 'Súbor s vašimi uloženými úvermi',
  restoreHint: 'Nahradiť uložené úvery zo záložného súboru',
  backupNever: 'V tomto telefóne zatiaľ nevznikol žiadny záložný súbor.',
  backupAge: (days) =>
    days === 0 ? 'Posledný záložný súbor: dnes.' : days === 1 ? 'Posledný záložný súbor: včera.' : `Posledný záložný súbor: pred ${days} dňami.`,
  restoreTitle: (loans) => `Obnoviť ${loans} ${forms(loans, 'uložený úver', 'uložené úvery', 'uložených úverov')}?`,
  restoreMessage: 'Uložené úvery v tomto telefóne sa nahradia. Najprv sa v telefóne uchová ich kópia.',
  restoreDone: 'Obnovené.',
  restoreBad: 'Tento súbor nie je úplná záloha Loanrail. Nič sa nezmenilo.',
  shareFailed: 'Ponuku zdieľania sa nepodarilo otvoriť.',
  about: 'O aplikácii',
  privacy: 'Ochrana súkromia',
  support: 'Podpora',
  terms: 'Podmienky',
  footer: 'Funguje offline. Vaše úvery zostávajú v tomto telefóne.',
  unreadable: 'Uložené úvery sa nepodarilo načítať. Sú odložené bokom v tomto telefóne; kontaktujte podporu a nič sa nestratí.',

  csv: {
    n: 'Splátka',
    month: 'Mesiac',
    paid: 'Zaplatené',
    interest: 'Úrok',
    principal: 'Istina',
    extra: 'Navyše',
    balance: 'Zostatok',
    name: 'Názov',
    amount: 'Suma',
    rate: 'Sadzba %',
    months: 'Mesiace',
    first: 'Prvá splátka',
    payment: 'Mesačná splátka',
    total: 'Zaplatené spolu',
    payoff: 'Posledná splátka',
  },
};

export default s;
