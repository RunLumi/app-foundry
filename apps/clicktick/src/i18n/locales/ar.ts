import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ar');

const savedSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `جلسة محفوظة (${n})`;
    case 'two':
      return `جلستان محفوظتان (${n})`;
    case 'few':
      return `${n} جلسات محفوظة`;
    default:
      return `${n} جلسة محفوظة`;
  }
};

const s: Strings = {
  color: { brass: 'نحاسي', signal: 'أحمر', teal: 'أزرق مخضر', cobalt: 'أزرق', moss: 'أخضر', plum: 'برقوقي' },

  countersTitle: 'العدّادات',
  addCounter: 'إضافة عدّاد',
  defaultName: 'عدّاد',
  emptyTitle: 'عُدَّ أي شيء',
  emptyHint: 'الداخلون من الباب، اللفات، التكرارات، الصفوف. لمسة لكل واحد.',
  openSettings: 'الإعدادات',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}، ${count}` : `${name}، ${count} من ${goal}`),
  openHint: 'يفتح العدّاد.',
  goalShort: (goal) => `الهدف ${goal}`,

  back: 'رجوع',
  plateHint: (step) => `المس أي مكان لإضافة ${step}. اسحب لأعلى أو لأسفل لتغيير العدد.`,
  minus: (step) => `إنقاص ${step}`,
  undo: 'تراجع عن آخر لمسة',
  edit: 'تعديل العدّاد',
  history: 'السجل',
  reset: 'تصفير',
  resetHint: 'اضغط مطولًا للتصفير',
  savedToHistory: 'حُفظ في السجل',
  undoReset: 'تراجع',
  goalReached: 'تحقق الهدف',
  pace: (perMinute) => `${perMinute} في الدقيقة`,
  lastMinute: (n) => `${n} في آخر دقيقة`,
  sinceLast: (clock) => `آخر لمسة قبل ${clock}`,
  sessionTime: (clock) => `الجلسة ${clock}`,
  notStarted: 'المس لبدء العدّ',
  atLimit: 'هذا أعلى عدد ممكن.',

  editTitle: 'تعديل العدّاد',
  name: 'الاسم',
  step: 'الخطوة',
  stepSpoken: (n) => `الخطوة ${n}`,
  goal: 'الهدف',
  noGoal: 'بلا هدف',
  goalValue: (n) => `الهدف ${n}`,
  lessGoal: 'خفض الهدف',
  moreGoal: 'رفع الهدف',
  colorLabel: 'اللون',
  save: 'حفظ',
  cancel: 'إلغاء',
  deleteCounter: 'حذف',
  deleteTitle: (name) => `حذف ${name}؟`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `سيُحذف العدد ${count} نهائيًا.`
      : `سيُحذف نهائيًا العدد ${count} مع ${savedSessions(sessions)}.`,

  historyEmptyTitle: 'لا جلسات بعد',
  historyEmptyHint: 'صفّر عدّادًا لحفظ جلسته هنا.',
  sessionRow: (when, count, duration) => `${when} · ${count} خلال ${duration}`,
  shareCsv: 'مشاركة CSV',
  runningNow: 'العدّ جارٍ',

  settingsTitle: 'الإعدادات',
  counting: 'العدّ',
  tapClick: 'اهتزاز اللمس',
  tapClickHint: 'اهتزاز خفيف مع كل عدّة.',
  keepAwake: 'إبقاء الشاشة مضاءة',
  keepAwakeHint: 'ما دام العدّاد مفتوحًا.',
  data: 'بياناتك',
  exportAll: 'تصدير الكل',
  exportHint: 'كل الجلسات في ملف CSV لجداول البيانات.',
  about: 'حول التطبيق',
  privacy: 'الخصوصية',
  support: 'الدعم',
  terms: 'شروط الاستخدام',
  footer: 'بلا إعلانات ولا حساب. يعمل دون اتصال.',
  unreadable: 'تعذرت قراءة البيانات المحفوظة. وُضعت جانبًا ولم يُكتب شيء فوقها.',
  shareFailed: 'تعذرت مشاركة الملف.',

  csv: {
    counter: 'العدّاد', started: 'البدء', ended: 'الانتهاء', count: 'العدد', taps: 'اللمسات', perMinute: 'في الدقيقة',
    status: 'الحالة', running: 'جارية', filed: 'محفوظة',
  },
};

export default s;
