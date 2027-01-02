import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ru');
const forms = (n: number, one: string, few: string, many: string): string => {
  const c = plural.select(n);
  return c === 'one' ? one : c === 'few' ? few : many;
};
const paymentWord = (n: number) => forms(n, 'платёж', 'платежа', 'платежей');

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'Ежемесячный платёж',
  plusExtra: (amount) => `плюс ${amount} досрочно`,
  principal: 'Основной долг',
  interest: 'Проценты',
  totalInterest: 'Всего процентов',
  totalPaid: 'Всего выплат',
  lastPayment: 'Последний платёж',
  payments: (count) => `${count} ${paymentWord(count)}`,
  saves: (amount, payments) => `Досрочное погашение: экономия на процентах ${amount}, срок короче на ${payments} ${paymentWord(payments)}.`,
  savesInterestOnly: (amount) => `Досрочное погашение: экономия на процентах ${amount}.`,
  splitSpoken: (p, i) => `Основной долг ${p} %, проценты ${i} %`,
  nothingBorrowed: 'Введите сумму, чтобы увидеть платёж.',
  estimateNote: 'Это оценка при фиксированной ставке и ежемесячных платежах. Цифры вашего кредитора могут отличаться.',

  amount: 'Сумма',
  rate: 'Ставка',
  rateHint: '% годовых',
  term: 'Срок',
  years: 'Годы',
  months: 'Месяцы',
  firstPayment: 'Первый платёж',
  earlierMonth: 'На месяц раньше',
  laterMonth: 'На месяц позже',
  extraMonthly: 'Доплата каждый месяц',
  extraHint: 'В счёт основного долга',
  lump: 'Разовая доплата',
  lumpAt: (n) => `С платежом № ${n}`,
  earlierPayment: 'На платёж раньше',
  laterPayment: 'На платёж позже',
  amountError: 'До 999 999 999,99, не более двух знаков после запятой.',
  rateError: 'От 0 до 99,999.',
  termError: 'От 1 месяца до 50 лет, целые числа.',

  schedule: 'График',
  saveLoan: 'Сохранить',
  savedLoans: 'Сохранённые кредиты',
  openSettings: 'Настройки',
  save: 'Сохранить',
  cancel: 'Отмена',
  delete: 'Удалить',
  compare: 'Сравнить',
  shareCsv: 'Отправить CSV',
  exportAll: 'Экспорт кредитов',
  backup: 'Создать копию',
  restore: 'Восстановить',
  restoreConfirm: 'Заменить',
  startOver: 'Начать заново',

  savedAs: (name) => `Сохранён как «${name}»`,

  saveTitle: 'Сохранить кредит',
  name: 'Название',
  namePlaceholder: 'Автокредит',
  full: 'Сохранено уже 50 кредитов. Удалите один, чтобы сохранить новый.',

  loansEmpty: 'Сохранённых кредитов пока нет',
  loansEmptyHint: 'Сохраните кредит в калькуляторе, чтобы потом сравнить.',
  loanSpoken: (name, payment, rate, term) => `${name}, ${payment} в месяц, ${rate}, ${term}`,
  ratePerYear: (rate) => `${rate} %`,
  termYears: (years) => `${years} ${forms(years, 'год', 'года', 'лет')}`,
  termMonths: (months) => `${months} ${forms(months, 'месяц', 'месяца', 'месяцев')}`,
  perMonth: (amount) => `${amount} / мес.`,
  pickTwo: 'Выберите два кредита для сравнения.',
  pickSpoken: (name) => `Сравнить «${name}»`,
  openLoan: 'Открыть в калькуляторе',
  deleteTitle: (name) => `Удалить «${name}»?`,
  deleteMessage: 'Этот сохранённый кредит будет удалён с телефона.',

  scheduleTitle: 'График платежей',
  yearRow: (year) => year,
  balance: 'Остаток',
  extra: 'Досрочно',
  paymentNo: (n) => `№ ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `Платёж ${n}, ${month}: внесено ${paid}, проценты ${interest}, основной долг ${principal}, остаток ${balance}`,

  compareTitle: 'Сравнение',
  cheaper: (name, amount) => `«${name}»: процентов меньше на ${amount}.`,
  sameCost: 'Проценты по обоим одинаковые.',
  lowerPayment: (name, amount) => `«${name}»: платёж в месяц меньше на ${amount}.`,
  samePayment: 'Ежемесячный платёж у обоих одинаковый.',

  settingsTitle: 'Настройки',
  data: 'Ваши данные',
  exportHint: 'Все сохранённые кредиты в файле CSV',
  backupHint: 'Файл с вашими сохранёнными кредитами',
  restoreHint: 'Заменить сохранённые кредиты данными из файла копии',
  backupNever: 'На этом телефоне файл копии ещё не создавался.',
  backupAge: (days) =>
    days === 0 ? 'Последний файл копии: сегодня.' : days === 1 ? 'Последний файл копии: вчера.' : `Последний файл копии: ${days} ${forms(days, 'день', 'дня', 'дней')} назад.`,
  restoreTitle: (loans) => `Восстановить ${loans} ${forms(loans, 'сохранённый кредит', 'сохранённых кредита', 'сохранённых кредитов')}?`,
  restoreMessage: 'Сохранённые кредиты на этом телефоне будут заменены. Сначала на телефоне сохранится их копия.',
  restoreDone: 'Восстановлено.',
  restoreBad: 'Этот файл не является полной копией Loanrail. Ничего не изменено.',
  shareFailed: 'Не удалось открыть меню «Поделиться».',
  about: 'О приложении',
  privacy: 'Конфиденциальность',
  support: 'Поддержка',
  terms: 'Условия использования',
  footer: 'Работает без интернета. Ваши кредиты остаются на этом телефоне.',
  unreadable: 'Не удалось прочитать сохранённые кредиты. Они отложены на этом телефоне; обратитесь в поддержку, и ничего не пропадёт.',

  csv: {
    n: 'Платёж',
    month: 'Месяц',
    paid: 'Внесено',
    interest: 'Проценты',
    principal: 'Основной долг',
    extra: 'Досрочно',
    balance: 'Остаток',
    name: 'Название',
    amount: 'Сумма',
    rate: 'Ставка %',
    months: 'Месяцы',
    first: 'Первый платёж',
    payment: 'Ежемесячный платёж',
    total: 'Всего выплат',
    payoff: 'Последний платёж',
  },
};

export default s;
