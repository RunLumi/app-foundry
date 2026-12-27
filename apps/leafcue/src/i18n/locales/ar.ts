import type { Strings } from '../types.ts';

interface Forms {
  one: string;
  two: string;
  few: (n: number) => string;
  many: (n: number) => string;
  other: (n: number) => string;
}

const pl = (n: number, f: Forms): string => {
  if (n === 1) return f.one;
  if (n === 2) return f.two;
  const h = n % 100;
  if (h >= 3 && h <= 10) return f.few(n);
  return h >= 11 ? f.many(n) : f.other(n);
};
const dayForms = (one: string, two: string): Forms => ({
  one,
  two,
  few: (n) => `${n} أيام`,
  many: (n) => `${n} يومًا`,
  other: (n) => `${n} يوم`,
});
const dayCount = (n: number): string => pl(n, dayForms('يوم واحد', 'يومان'));
/** Days after a preposition or as an adverb (genitive/accusative dual). */
const span = (n: number): string => pl(n, dayForms('يوم واحد', 'يومين'));
const plantForms = (one: string, two: string): Forms => ({
  one,
  two,
  few: (n) => `${n} نباتات`,
  many: (n) => `${n} نبتة`,
  other: (n) => `${n} نبتة`,
});
const plantCount = (n: number): string => pl(n, plantForms('نبتة واحدة', 'نبتتين'));
const plantSubject = (n: number): string => pl(n, plantForms('نبتة واحدة', 'نبتتان'));
const every = (n: number): string => (n === 1 ? 'كل يوم' : `كل ${span(n)}`);
const needs = (n: number): string => (n === 2 ? 'تحتاجان' : 'تحتاج');

const s: Strings = {
  today: 'اليوم',
  addPlant: 'إضافة نبتة',
  settings: 'الإعدادات',
  allWatered: 'تم ري الجميع',
  nextUp: (name, due) => `التالي: ${name} · ${due}`,
  allWateredSpoken: (name, due) => `تم ري الجميع. التالي: ${name}، ${due}`,
  needWater: (n) =>
    pl(n, {
      one: 'نبتة تحتاج إلى الماء',
      two: 'نبتتان تحتاجان إلى الماء',
      few: () => 'نباتات تحتاج إلى الماء',
      many: () => 'نبتة تحتاج إلى الماء',
      other: () => 'نبتة تحتاج إلى الماء',
    }),
  needWaterSpoken: (n) => `${plantSubject(n)} ${needs(n)} إلى الماء اليوم`,
  waterAll: 'ري الكل',
  waterOneSpoken: (name) => `ري ${name}`,
  waterAllSpoken: (n) =>
    n === 1 ? 'ري نبتة واحدة' : n === 2 ? 'ري النبتتين' : `ري كل النباتات (${n})`,
  waterNow: 'للري الآن',
  comingUp: 'قريبًا',
  yourPlants: 'نباتاتك',
  due: (d) =>
    d < 0 ? `متأخر ${span(-d)}` : d === 0 ? 'موعده اليوم' : d === 1 ? 'غدًا' : `بعد ${span(d)}`,
  everyShort: (n) => `كل ${n} ي`,
  rowSpoken: (name, due, n) => `${name}، ${due}، ${every(n)}`,
  water: 'ري',
  snoozeDay: 'تأجيل يومًا',
  rowHintActions: 'يفتح النبتة. تتوفر إجراءات أخرى.',
  rowHintEdit: 'تعديل النبتة',
  wateredTodaySpoken: (name) => `تم ري ${name} اليوم`,
  emptyTitle: 'لا توجد نباتات بعد',
  emptyBody: 'أضف نبتة لتتلقى تذكيرًا عندما تعطش.',
  wateredOne: (name) => `تم ري ${name}`,
  wateredMany: (n) => `تم ري ${plantCount(n)}`,
  snoozedOne: (name) => `تم تأجيل ${name}`,
  undo: 'تراجع',
  undoWatering: 'التراجع عن الري',
  undoSnooze: 'التراجع عن التأجيل',

  plant: 'نبتة',
  editPlant: 'تعديل النبتة',
  newPlant: 'نبتة جديدة',
  name: 'الاسم',
  namePlaceholder: 'مونستيرا، ريحان…',
  plantName: 'اسم النبتة',
  livesIn: 'مكانها',
  spots: {
    living: 'غرفة المعيشة',
    bedroom: 'غرفة النوم',
    kitchen: 'المطبخ',
    bath: 'الحمّام',
    office: 'المكتب',
    outdoor: 'في الخارج',
  },
  waterEvery: 'الري كل',
  days: dayCount,
  daysShort: (n) => `${n} ي`,
  daysBetweenSpoken: 'عدد الأيام بين مرات الري',
  lastWatered: 'آخر ري',
  ago: (n) => (n === 0 ? 'اليوم' : n === 1 ? 'أمس' : `منذ ${span(n)}`),
  daysSinceSpoken: 'عدد الأيام منذ آخر ري',
  less: (what) => `إنقاص: ${what}`,
  more: (what) => `زيادة: ${what}`,
  recentWaterings: 'مرات الري الأخيرة',
  wateredOnSpoken: (days) => `تواريخ الري: ${days}`,
  habit: (n) => `تروي تقريبًا ${every(n)}`,
  useHabit: (n) => `اعتماد ${span(n)}`,
  nextWatering: 'الري التالي',
  save: 'حفظ',
  removePlant: 'إزالة النبتة',
  removeTitle: (name) => `إزالة «${name}»؟`,
  removeBody: 'سيُحذف سجل ريها أيضًا.',
  keep: 'إبقاء',
  remove: 'إزالة',
  maxPlants: (max) => `يتسع Leafcue لما يصل إلى ${plantCount(max)}.`,
  couldNotSave: 'تعذّر حفظ هذه النبتة.',
  errName: 'أدخل اسمًا للنبتة.',
  errNameLong: (max) => `يجب أن يكون الاسم أقل من ${max} حرفًا.`,
  errSpot: 'اختر مكان النبتة.',
  errInterval: (min, max) => `مدة الري: من ${min} إلى ${max} يومًا.`,
  errDay: 'اختر يومًا صالحًا لآخر ري.',
  errFuture: 'لا يمكن أن يكون آخر ري في المستقبل.',

  reminders: 'التذكيرات',
  wateringReminders: 'تذكيرات الري',
  remindersHint: 'تنبيه واحد في كل يوم ري.',
  remindAt: 'ذكّرني الساعة',
  reminderTime: 'وقت التذكير',
  notificationsOffTitle: 'الإشعارات متوقفة',
  notificationsOffBody: 'اسمح بإشعارات Leafcue في الإعدادات لتلقي تذكيرات الري.',
  notNow: 'ليس الآن',
  openSettings: 'فتح الإعدادات',
  data: 'البيانات',
  saveBackup: 'حفظ نسخة احتياطية',
  restoreBackup: 'استعادة نسخة احتياطية',
  saveBackupDialog: 'حفظ نسخة Leafcue الاحتياطية',
  about: 'حول',
  privacy: 'الخصوصية',
  support: 'الدعم',
  deleteAllPlants: 'حذف كل النباتات',
  deleteAllTitle: 'حذف كل النباتات؟',
  deleteAllBody: (n) => `ستُحذف النباتات (${n}) وسجل ريها. لا يمكن التراجع عن هذا الإجراء.`,
  cancel: 'إلغاء',
  deleteAll: 'حذف الكل',
  nothingToBackUp: 'لا يوجد ما يُنسخ',
  addFirst: 'أضف نبتة أولًا.',
  couldNotSaveBackup: 'تعذّر حفظ النسخة الاحتياطية',
  tryAgain: 'حاول مرة أخرى.',
  couldNotRestore: 'تعذّرت الاستعادة',
  couldNotRead: 'تعذّرت قراءة هذا الملف.',
  nothingToRestore: 'لا يوجد ما يُستعاد',
  backupEmpty: 'لا تحتوي هذه النسخة على نباتات.',
  restoreTitle: (n) => `استعادة ${plantCount(n)}؟`,
  backupFrom: (date) => `نسخة احتياطية بتاريخ ${date}.`,
  restoreAdds: 'ستُضاف نباتات النسخة الاحتياطية إلى Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'ستُستبدل نبتتك الحالية. لا يمكن التراجع عن هذا الإجراء.'
      : `ستُستبدل نباتاتك الحالية (${n}). لا يمكن التراجع عن هذا الإجراء.`,
  restore: 'استعادة',
  errNotBackup: 'هذا الملف ليس نسخة Leafcue احتياطية.',
  errNewerBackup: 'أُنشئت هذه النسخة بإصدار أحدث من Leafcue. حدّث التطبيق أولًا.',
  errTooManyInBackup: (max) => `تتسع النسخة الاحتياطية لما يصل إلى ${plantCount(max)}.`,
  errDamagedBackup: 'بعض النباتات في هذه النسخة تالفة، لذا لم يُستعَد أي شيء.',
  errBackupTooLarge: 'هذا الملف أكبر من أن يكون نسخة Leafcue احتياطية.',
  errSharing: 'مشاركة الملفات غير متاحة على هذا الجهاز.',
  footer: (version) => `Leafcue ${version} · بلا إعلانات ولا حساب. تبقى النباتات على هذا الجهاز.`,

  remindOneTitle: (name) => `حان وقت ري ${name}`,
  remindOneDue: (n) => `موعده اليوم · ${every(n)}`,
  remindOneLate: 'ما زالت بانتظار الماء',
  remindManyTitle: (n) => `${plantSubject(n)} ${needs(n)} إلى الماء`,
  remindManyBody: (names, more) => (more > 0 ? `${names} و${more} أخرى` : names),
};

export default s;
