import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const rules = pluralRules('ar');

type Forms = { one: string; two: string; few: string; many: string; other: string };
/** The digit always shows; only the noun form changes. Zero takes the "other" form. */
const count = (n: number, forms: Forms) => {
  const c = rules.select(n);
  return `${n} ${forms[c === 'zero' ? 'other' : c]}`;
};

const payments = (n: number) => count(n, { one: 'دفعة', two: 'دفعتان', few: 'دفعات', many: 'دفعةً', other: 'دفعة' });

const s: Strings = {
  calcTitle: 'Loanrail',
  monthlyPayment: 'القسط الشهري',
  plusExtra: (amount) => `بالإضافة إلى ${amount} كمبلغ إضافي`,
  principal: 'أصل القرض',
  interest: 'الفائدة',
  totalInterest: 'إجمالي الفوائد',
  totalPaid: 'إجمالي المدفوع',
  lastPayment: 'آخر قسط',
  payments,
  saves: (amount, n) =>
    `توفّر المبالغ الإضافية ${amount} من الفوائد و${count(n, { one: 'دفعة', two: 'دفعتين', few: 'دفعات', many: 'دفعةً', other: 'دفعة' })}.`,
  savesInterestOnly: (amount) => `توفّر المبالغ الإضافية ${amount} من الفوائد.`,
  splitSpoken: (p, i) => `أصل القرض ${p} بالمئة، الفائدة ${i} بالمئة`,
  nothingBorrowed: 'أدخل مبلغًا لعرض القسط.',
  estimateNote: 'تقدير بمعدل فائدة ثابت وأقساط شهرية. قد تختلف أرقام الجهة المقرضة.',

  amount: 'المبلغ',
  rate: 'معدل الفائدة',
  rateHint: '% سنويًا',
  term: 'المدة',
  years: 'سنوات',
  months: 'أشهر',
  firstPayment: 'أول قسط',
  earlierMonth: 'شهر أبكر',
  laterMonth: 'شهر لاحق',
  extraMonthly: 'مبلغ إضافي شهريًا',
  extraHint: 'يُخصم من أصل القرض',
  lump: 'دفعة إضافية لمرة واحدة',
  lumpAt: (n) => `مع القسط ${n}`,
  earlierPayment: 'قسط أبكر',
  laterPayment: 'قسط لاحق',
  amountError: 'حتى 999,999,999.99، وبمنزلتين عشريتين كحد أقصى.',
  rateError: 'من 0 إلى 99.999.',
  termError: 'من شهر واحد إلى 50 سنة، بأعداد صحيحة.',

  schedule: 'جدول السداد',
  saveLoan: 'حفظ القرض',
  savedLoans: 'القروض المحفوظة',
  openSettings: 'الإعدادات',
  save: 'حفظ',
  cancel: 'إلغاء',
  delete: 'حذف',
  compare: 'مقارنة',
  shareCsv: 'مشاركة CSV',
  exportAll: 'تصدير القروض',
  backup: 'نسخ احتياطي',
  restore: 'استعادة',
  restoreConfirm: 'استبدال',
  startOver: 'البدء من جديد',

  savedAs: (name) => `محفوظ باسم ${name}`,

  saveTitle: 'حفظ القرض',
  name: 'الاسم',
  namePlaceholder: 'قرض السيارة',
  full: 'لديك 50 قرضًا محفوظًا. احذف واحدًا لحفظ آخر.',

  loansEmpty: 'لا توجد قروض محفوظة بعد',
  loansEmptyHint: 'احفظ قرضًا من الحاسبة لتقارنه لاحقًا.',
  loanSpoken: (name, payment, rate, term) => `${name}، ${payment} شهريًا، ${rate}، ${term}`,
  ratePerYear: (rate) => `${rate}%`,
  termYears: (n) => count(n, { one: 'سنة', two: 'سنتان', few: 'سنوات', many: 'سنة', other: 'سنة' }),
  termMonths: (n) => count(n, { one: 'شهر', two: 'شهران', few: 'أشهر', many: 'شهرًا', other: 'شهر' }),
  perMonth: (amount) => `${amount} / شهر`,
  pickTwo: 'اختر قرضين للمقارنة.',
  pickSpoken: (name) => `قارن ${name}`,
  openLoan: 'الفتح في الحاسبة',
  deleteTitle: (name) => `حذف ${name}؟`,
  deleteMessage: 'سيُزال هذا القرض المحفوظ من هذا الهاتف.',

  scheduleTitle: 'جدول السداد',
  yearRow: (year) => year,
  balance: 'الرصيد',
  extra: 'إضافي',
  paymentNo: (n) => `رقم ${n}`,
  rowSpoken: (n, month, paid, interest, principal, balance) =>
    `القسط ${n}، ${month}: المدفوع ${paid}، الفائدة ${interest}، أصل القرض ${principal}، الرصيد ${balance}`,

  compareTitle: 'المقارنة',
  cheaper: (name, amount) => `فوائد ${name} أقل بمقدار ${amount}.`,
  sameCost: 'تكلفة الفوائد متساوية في القرضين.',
  lowerPayment: (name, amount) => `القسط الشهري في ${name} أقل بمقدار ${amount}.`,
  samePayment: 'القسط الشهري متساوٍ في القرضين.',

  settingsTitle: 'الإعدادات',
  data: 'بياناتك',
  exportHint: 'كل القروض المحفوظة في ملف CSV',
  backupHint: 'ملف يحتوي على قروضك المحفوظة',
  restoreHint: 'استبدال القروض المحفوظة من ملف نسخة احتياطية',
  backupNever: 'لم يُنشأ أي ملف نسخة احتياطية على هذا الهاتف بعد.',
  backupAge: (days) =>
    days === 0
      ? 'آخر ملف نسخة احتياطية: اليوم.'
      : `آخر ملف نسخة احتياطية: منذ ${count(days, { one: 'يوم', two: 'يومين', few: 'أيام', many: 'يومًا', other: 'يوم' })}.`,
  restoreTitle: (loans) =>
    `استعادة ${count(loans, { one: 'قرض محفوظ', two: 'قرضين محفوظين', few: 'قروض محفوظة', many: 'قرضًا محفوظًا', other: 'قرض محفوظ' })}؟`,
  restoreMessage: 'ستُستبدل القروض المحفوظة على هذا الهاتف. وتُحفظ نسخة منها على الهاتف أولًا.',
  restoreDone: 'تمت الاستعادة.',
  restoreBad: 'هذا الملف ليس نسخة احتياطية كاملة من Loanrail. لم يتغير شيء.',
  shareFailed: 'تعذّر فتح قائمة المشاركة.',
  about: 'حول التطبيق',
  privacy: 'الخصوصية',
  support: 'الدعم',
  terms: 'شروط الاستخدام',
  footer: 'يعمل دون اتصال. تبقى قروضك على هذا الهاتف.',
  unreadable: 'تعذّرت قراءة قروضك المحفوظة. وهي محفوظة جانبًا على هذا الهاتف؛ تواصل مع الدعم ولن يضيع شيء.',

  csv: {
    n: 'رقم القسط',
    month: 'الشهر',
    paid: 'المدفوع',
    interest: 'الفائدة',
    principal: 'أصل القرض',
    extra: 'إضافي',
    balance: 'الرصيد',
    name: 'الاسم',
    amount: 'المبلغ',
    rate: 'الفائدة %',
    months: 'المدة بالأشهر',
    first: 'أول قسط',
    payment: 'القسط الشهري',
    total: 'إجمالي المدفوع',
    payoff: 'آخر قسط',
  },
};

export default s;
