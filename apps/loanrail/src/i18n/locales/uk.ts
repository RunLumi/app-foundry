import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('uk');
const forms = (n: number, one: string, few: string, many: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : many;
};
const paymentWord = (n: number) => forms(n, 'платіж', 'платежі', 'платежів');

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Щомісячний платіж',
  plusExtra: (amount) => `плюс ${amount} достроково`,
  principal: 'Тіло кредиту',
  interest: 'Відсотки',
  totalInterest: 'Усього відсотків',
  totalPaid: 'Усього виплат',
  lastPayment: 'Останній платіж',
  payments: (count) => `${count} ${paymentWord(count)}`,
  saves: (amount, payments) =>
    `Дострокове погашення: економія на відсотках ${amount}, строк коротший на ${payments} ${paymentWord(payments)}.`,
  savesInterestOnly: (amount) => `Дострокове погашення: економія на відсотках ${amount}.`,
  splitSpoken: (p, i) => `Тіло кредиту ${p} %, відсотки ${i} %`,
  nothingBorrowed: 'Введіть суму, щоб побачити платіж.',
  estimateNote: 'Це оцінка за фіксованої ставки та щомісячних платежів. Цифри вашого кредитора можуть відрізнятися.',

  amount: 'Сума',
  rate: 'Ставка',
  rateHint: '% річних',
  term: 'Строк',
  years: 'Роки',
  months: 'Місяці',
  firstPayment: 'Перший платіж',
  earlierMonth: 'На місяць раніше',
  laterMonth: 'На місяць пізніше',
  extraMonthly: 'Доплата щомісяця',
  extraHint: 'Гасить тіло кредиту',
  lump: 'Разова доплата',
  lumpAt: (n) => `З платежем № ${n}`,
  earlierPayment: 'На платіж раніше',
  laterPayment: 'На платіж пізніше',
  amountError: 'До 999 999 999,99, не більше двох знаків після коми.',
  rateError: 'Від 0 до 99,999.',
  termError: 'Від 1 місяця до 50 років, цілі числа.',

  schedule: 'Графік',
  saveLoan: 'Зберегти',
  savedLoans: 'Збережені кредити',
  openSettings: 'Налаштування',
  save: 'Зберегти',
  cancel: 'Скасувати',
  delete: 'Видалити',
  compare: 'Порівняти',
  shareCsv: 'Надіслати CSV',
  exportAll: 'Експорт кредитів',
  backup: 'Створити копію',
  restore: 'Відновити',
  restoreConfirm: 'Замінити',
  startOver: 'Почати спочатку',

  savedAs: (name) => `Збережено як «${name}»`,

  saveTitle: 'Зберегти кредит',
  name: 'Назва',
  namePlaceholder: 'Автокредит',
  full: 'Збережено вже 50 кредитів. Видаліть один, щоб зберегти новий.',

  loansEmpty: 'Збережених кредитів ще немає',
  loansEmptyHint: 'Збережіть кредит у калькуляторі, щоб потім порівняти.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} на місяць, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate} %`,
  termYears: (years) => `${years} ${forms(years, 'рік', 'роки', 'років')}`,
  termMonths: (months) => `${months} ${forms(months, 'місяць', 'місяці', 'місяців')}`,
  perMonth: (amount) => `${amount} / міс.`,
  pickTwo: 'Виберіть два кредити для порівняння.',
  pickSpoken: (name) => `Порівняти «${name}»`,
  openLoan: 'Відкрити в калькуляторі',
  deleteTitle: (name) => `Видалити «${name}»?`,
  deleteMessage: 'Цей збережений кредит буде видалено з телефона.',

  scheduleTitle: 'Графік платежів',
  yearRow: (year) => year,
  balance: 'Залишок',
  extra: 'Достроково',
  paymentNo: (n) => `№ ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Платіж ${n}, ${month}: сплачено ${paid}, відсотки ${interest}, тіло кредиту ${principal}, залишок ${balance}`,

  compareTitle: 'Порівняння',
  cheaper: (name, amount) => `«${name}»: відсотків менше на ${amount}.`,
  sameCost: 'Відсотки за обома однакові.',
  lowerPayment: (name, amount) => `«${name}»: щомісячний платіж менший на ${amount}.`,
  samePayment: 'Щомісячний платіж в обох однаковий.',

  settingsTitle: 'Налаштування',
  data: 'Ваші дані',
  exportHint: 'Усі збережені кредити у файлі CSV',
  backupHint: 'Файл із вашими збереженими кредитами',
  restoreHint: 'Замінити збережені кредити даними з файлу копії',
  backupNever: 'На цьому телефоні файл копії ще не створювався.',
  backupAge: (days) =>
    days === 0 ? 'Останній файл копії: сьогодні.' : days === 1 ? 'Останній файл копії: учора.' : `Останній файл копії: ${days} ${forms(days, 'день', 'дні', 'днів')} тому.`,
  restoreTitle: (loans) => `Відновити ${loans} ${forms(loans, 'збережений кредит', 'збережені кредити', 'збережених кредитів')}?`,
  restoreMessage: 'Збережені кредити на цьому телефоні буде замінено. Спочатку на телефоні збережеться їх копія.',
  restoreDone: 'Відновлено.',
  restoreBad: 'Цей файл не є повною копією Loanrail. Нічого не змінено.',
  shareFailed: 'Не вдалося відкрити меню «Поділитися».',
  about: 'Про застосунок',
  privacy: 'Конфіденційність',
  support: 'Підтримка',
  terms: 'Умови використання',
  footer: 'Працює без інтернету. Ваші кредити залишаються на цьому телефоні.',
  unreadable: 'Не вдалося прочитати збережені кредити. Їх відкладено на цьому телефоні; зверніться в підтримку, і нічого не пропаде.',

  csv: {
    n: 'Платіж',
    month: 'Місяць',
    paid: 'Сплачено',
    interest: 'Відсотки',
    principal: 'Тіло кредиту',
    extra: 'Достроково',
    balance: 'Залишок',
    name: 'Назва',
    amount: 'Сума',
    rate: 'Ставка %',
    months: 'Місяці',
    first: 'Перший платіж',
    payment: 'Щомісячний платіж',
    total: 'Усього виплат',
    payoff: 'Останній платіж',
  },
};

export default s;
