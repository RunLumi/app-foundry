import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('pl');
const forms = (n: number, one: string, few: string, many: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : many;
};
const rateWord = (n: number) => forms(n, 'rata', 'raty', 'rat');

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Rata miesięczna',
  plusExtra: (amount) => `plus ${amount} nadpłaty`,
  principal: 'Kapitał',
  interest: 'Odsetki',
  totalInterest: 'Suma odsetek',
  totalPaid: 'Łącznie do spłaty',
  lastPayment: 'Ostatnia rata',
  payments: (count) => `${count} ${rateWord(count)}`,
  saves: (amount, payments) => `Dzięki nadpłatom oszczędzasz ${amount} odsetek i spłacasz o ${payments} ${forms(payments, 'ratę', 'raty', 'rat')} krócej.`,
  savesInterestOnly: (amount) => `Dzięki nadpłatom oszczędzasz ${amount} odsetek.`,
  splitSpoken: (p, i) => `Kapitał ${p} procent, odsetki ${i} procent`,
  nothingBorrowed: 'Wpisz kwotę, aby zobaczyć ratę.',
  estimateNote: 'Szacunek przy stałym oprocentowaniu i ratach miesięcznych. Wyliczenia Twojego kredytodawcy mogą się różnić.',

  amount: 'Kwota',
  rate: 'Oprocentowanie',
  rateHint: '% rocznie',
  term: 'Okres',
  years: 'Lata',
  months: 'Miesiące',
  firstPayment: 'Pierwsza rata',
  earlierMonth: 'Miesiąc wcześniej',
  laterMonth: 'Miesiąc później',
  extraMonthly: 'Nadpłata co miesiąc',
  extraHint: 'Spłaca kapitał',
  lump: 'Jednorazowa nadpłata',
  lumpAt: (n) => `Z ratą nr ${n}`,
  earlierPayment: 'Rata wcześniej',
  laterPayment: 'Rata później',
  amountError: 'Do 999 999 999,99, najwyżej dwa miejsca po przecinku.',
  rateError: 'Od 0 do 99,999.',
  termError: 'Od 1 miesiąca do 50 lat, liczby całkowite.',

  schedule: 'Harmonogram',
  saveLoan: 'Zapisz kredyt',
  savedLoans: 'Zapisane kredyty',
  openSettings: 'Ustawienia',
  save: 'Zapisz',
  cancel: 'Anuluj',
  delete: 'Usuń',
  compare: 'Porównaj',
  shareCsv: 'Udostępnij CSV',
  exportAll: 'Eksportuj kredyty',
  backup: 'Utwórz kopię',
  restore: 'Przywróć',
  restoreConfirm: 'Zastąp',
  startOver: 'Zacznij od nowa',

  savedAs: (name) => `Zapisano jako „${name}”`,

  saveTitle: 'Zapisz kredyt',
  name: 'Nazwa',
  namePlaceholder: 'Kredyt samochodowy',
  full: 'Masz już 50 zapisanych kredytów. Usuń jeden, aby zapisać kolejny.',

  loansEmpty: 'Brak zapisanych kredytów',
  loansEmptyHint: 'Zapisz kredyt z kalkulatora, aby później go porównać.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} miesięcznie, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate}%`,
  termYears: (years) => `${years} ${forms(years, 'rok', 'lata', 'lat')}`,
  termMonths: (months) => `${months} ${forms(months, 'miesiąc', 'miesiące', 'miesięcy')}`,
  perMonth: (amount) => `${amount} / mies.`,
  pickTwo: 'Wybierz dwa kredyty do porównania.',
  pickSpoken: (name) => `Porównaj „${name}”`,
  openLoan: 'Otwórz w kalkulatorze',
  deleteTitle: (name) => `Usunąć „${name}”?`,
  deleteMessage: 'Ten zapisany kredyt zostanie usunięty z telefonu.',

  scheduleTitle: 'Harmonogram spłat',
  yearRow: (year) => year,
  balance: 'Saldo',
  extra: 'Nadpłata',
  paymentNo: (n) => `Nr ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Rata ${n}, ${month}: zapłacono ${paid}, odsetki ${interest}, kapitał ${principal}, saldo ${balance}`,

  compareTitle: 'Porównanie',
  cheaper: (name, amount) => `„${name}”: odsetki niższe o ${amount}.`,
  sameCost: 'Odsetki w obu są takie same.',
  lowerPayment: (name, amount) => `„${name}”: rata miesięczna niższa o ${amount}.`,
  samePayment: 'Oba mają taką samą ratę miesięczną.',

  settingsTitle: 'Ustawienia',
  data: 'Twoje dane',
  exportHint: 'Wszystkie zapisane kredyty w pliku CSV',
  backupHint: 'Plik z Twoimi zapisanymi kredytami',
  restoreHint: 'Zastąp zapisane kredyty danymi z pliku kopii',
  backupNever: 'Na tym telefonie nie utworzono jeszcze pliku kopii.',
  backupAge: (days) =>
    days === 0 ? 'Ostatni plik kopii: dzisiaj.' : days === 1 ? 'Ostatni plik kopii: wczoraj.' : `Ostatni plik kopii: ${days} dni temu.`,
  restoreTitle: (loans) => `Przywrócić ${loans} ${forms(loans, 'zapisany kredyt', 'zapisane kredyty', 'zapisanych kredytów')}?`,
  restoreMessage: 'Zapisane kredyty na tym telefonie zostaną zastąpione. Najpierw ich kopia zostanie zachowana na telefonie.',
  restoreDone: 'Przywrócono.',
  restoreBad: 'Ten plik nie jest pełną kopią Loanrail. Nic nie zostało zmienione.',
  shareFailed: 'Nie udało się otworzyć okna udostępniania.',
  about: 'Informacje',
  privacy: 'Prywatność',
  support: 'Pomoc',
  terms: 'Regulamin',
  footer: 'Działa offline. Twoje kredyty zostają na tym telefonie.',
  unreadable: 'Nie udało się odczytać zapisanych kredytów. Zostały odłożone na tym telefonie; skontaktuj się z pomocą, a nic nie przepadnie.',

  csv: {
    n: 'Rata',
    month: 'Miesiąc',
    paid: 'Zapłacono',
    interest: 'Odsetki',
    principal: 'Kapitał',
    extra: 'Nadpłata',
    balance: 'Saldo',
    name: 'Nazwa',
    amount: 'Kwota',
    rate: 'Oprocentowanie %',
    months: 'Miesiące',
    first: 'Pierwsza rata',
    payment: 'Rata miesięczna',
    total: 'Łącznie do spłaty',
    payoff: 'Ostatnia rata',
  },
};

export default s;
