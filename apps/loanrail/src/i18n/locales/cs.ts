import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('cs');
const forms = (n: number, one: string, few: string, other: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : other;
};

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Měsíční splátka',
  plusExtra: (amount) => `plus ${amount} navíc`,
  principal: 'Jistina',
  interest: 'Úroky',
  totalInterest: 'Úroky celkem',
  totalPaid: 'Zaplaceno celkem',
  lastPayment: 'Poslední splátka',
  payments: (count) => `${count} ${forms(count, 'splátka', 'splátky', 'splátek')}`,
  saves: (amount, payments) =>
    `Mimořádnými splátkami ušetříte na úrocích ${amount} a splácíte o ${payments} ${forms(payments, 'splátku', 'splátky', 'splátek')} méně.`,
  savesInterestOnly: (amount) => `Mimořádnými splátkami ušetříte na úrocích ${amount}.`,
  splitSpoken: (p, i) => `Jistina ${p} procent, úroky ${i} procent`,
  nothingBorrowed: 'Zadejte částku a uvidíte splátku.',
  estimateNote: 'Odhad s pevnou sazbou a měsíčními splátkami. Údaje vašeho poskytovatele úvěru se mohou lišit.',

  amount: 'Částka',
  rate: 'Sazba',
  rateHint: '% ročně',
  term: 'Doba splácení',
  years: 'Roky',
  months: 'Měsíce',
  firstPayment: 'První splátka',
  earlierMonth: 'O měsíc dříve',
  laterMonth: 'O měsíc později',
  extraMonthly: 'Navíc každý měsíc',
  extraHint: 'Jde na jistinu',
  lump: 'Jednorázová mimořádná splátka',
  lumpAt: (n) => `Se splátkou č. ${n}`,
  earlierPayment: 'O splátku dříve',
  laterPayment: 'O splátku později',
  amountError: 'Nejvýše 999 999 999,99, maximálně dvě desetinná místa.',
  rateError: 'Od 0 do 99,999.',
  termError: 'Od 1 měsíce do 50 let, celá čísla.',

  schedule: 'Kalendář',
  saveLoan: 'Uložit úvěr',
  savedLoans: 'Uložené úvěry',
  openSettings: 'Nastavení',
  save: 'Uložit',
  cancel: 'Zrušit',
  delete: 'Smazat',
  compare: 'Porovnat',
  shareCsv: 'Sdílet CSV',
  exportAll: 'Exportovat úvěry',
  backup: 'Zálohovat',
  restore: 'Obnovit',
  restoreConfirm: 'Nahradit',
  startOver: 'Začít znovu',

  savedAs: (name) => `Uloženo jako „${name}“`,

  saveTitle: 'Uložit úvěr',
  name: 'Název',
  namePlaceholder: 'Úvěr na auto',
  full: 'Máte 50 uložených úvěrů. Smažte jeden, abyste mohli uložit další.',

  loansEmpty: 'Zatím žádné uložené úvěry',
  loansEmptyHint: 'Uložte úvěr z kalkulačky a později ho porovnejte.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} měsíčně, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate} %`,
  termYears: (years) => `${years} ${forms(years, 'rok', 'roky', 'let')}`,
  termMonths: (months) => `${months} ${forms(months, 'měsíc', 'měsíce', 'měsíců')}`,
  perMonth: (amount) => `${amount} / měs.`,
  pickTwo: 'Vyberte dva úvěry k porovnání.',
  pickSpoken: (name) => `Porovnat „${name}“`,
  openLoan: 'Otevřít v kalkulačce',
  deleteTitle: (name) => `Smazat „${name}“?`,
  deleteMessage: 'Tento uložený úvěr bude z telefonu odstraněn.',

  scheduleTitle: 'Splátkový kalendář',
  yearRow: (year) => year,
  balance: 'Zůstatek',
  extra: 'Navíc',
  paymentNo: (n) => `Č. ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Splátka ${n}, ${month}: zaplaceno ${paid}, úrok ${interest}, jistina ${principal}, zůstatek ${balance}`,

  compareTitle: 'Porovnání',
  cheaper: (name, amount) => `„${name}“: na úrocích o ${amount} méně.`,
  sameCost: 'Na úrocích vyjdou oba stejně.',
  lowerPayment: (name, amount) => `„${name}“: měsíční splátka o ${amount} nižší.`,
  samePayment: 'Oba mají stejnou měsíční splátku.',

  settingsTitle: 'Nastavení',
  data: 'Vaše data',
  exportHint: 'Všechny uložené úvěry jako soubor CSV',
  backupHint: 'Soubor s vašimi uloženými úvěry',
  restoreHint: 'Nahradit uložené úvěry ze záložního souboru',
  backupNever: 'V tomto telefonu zatím nebyl vytvořen žádný záložní soubor.',
  backupAge: (days) =>
    days === 0 ? 'Poslední záložní soubor: dnes.' : days === 1 ? 'Poslední záložní soubor: včera.' : `Poslední záložní soubor: před ${days} dny.`,
  restoreTitle: (loans) => `Obnovit ${loans} ${forms(loans, 'uložený úvěr', 'uložené úvěry', 'uložených úvěrů')}?`,
  restoreMessage: 'Uložené úvěry v tomto telefonu budou nahrazeny. Jejich kopie se nejdřív uchová v telefonu.',
  restoreDone: 'Obnoveno.',
  restoreBad: 'Tento soubor není úplná záloha Loanrail. Nic se nezměnilo.',
  shareFailed: 'Nabídku sdílení se nepodařilo otevřít.',
  about: 'O aplikaci',
  privacy: 'Ochrana soukromí',
  support: 'Podpora',
  terms: 'Podmínky',
  footer: 'Funguje offline. Vaše úvěry zůstávají v tomto telefonu.',
  unreadable: 'Uložené úvěry se nepodařilo načíst. Jsou odložené stranou v tomto telefonu; kontaktujte podporu a nic se neztratí.',

  csv: {
    n: 'Splátka',
    month: 'Měsíc',
    paid: 'Zaplaceno',
    interest: 'Úrok',
    principal: 'Jistina',
    extra: 'Navíc',
    balance: 'Zůstatek',
    name: 'Název',
    amount: 'Částka',
    rate: 'Sazba %',
    months: 'Měsíce',
    first: 'První splátka',
    payment: 'Měsíční splátka',
    total: 'Zaplaceno celkem',
    payoff: 'Poslední splátka',
  },
};

export default s;
