import type { Strings } from '../types.ts';

interface Noun {
  zero: string;
  one: string;
  two: string;
  few: string; // 3-10
  many: string; // 11-99
  other: string; // 100-102, 200-202, ...
}

/** Arabic count phrase following the CLDR plural categories. */
const count = (n: number, w: Noun): string => {
  if (n === 0) return w.zero;
  if (n === 1) return w.one;
  if (n === 2) return w.two;
  const h = n % 100;
  if (h >= 3 && h <= 10) return `${n} ${w.few}`;
  if (h >= 11) return `${n} ${w.many}`;
  return `${n} ${w.other}`;
};

// Duals are in the oblique case, as used after "خلال", "لمدة" and "كل".
const day: Noun = { zero: '0 يوم', one: 'يوم واحد', two: 'يومين', few: 'أيام', many: 'يومًا', other: 'يوم' };
const month: Noun = { zero: '0 شهر', one: 'شهر', two: 'شهرين', few: 'أشهر', many: 'شهرًا', other: 'شهر' };
const system: Noun = { zero: 'لا أنظمة', one: 'نظام واحد', two: 'نظامان', few: 'أنظمة', many: 'نظامًا', other: 'نظام' };
const service: Noun = {
  zero: 'لا أعمال صيانة',
  one: 'عملية صيانة واحدة',
  two: 'عمليتا صيانة',
  few: 'عمليات صيانة',
  many: 'عملية صيانة',
  other: 'عملية صيانة',
};

const strings: Strings = {
  titleSystems: 'الأنظمة',
  titleSystem: 'النظام',
  titleService: 'الصيانة',
  titleSettings: 'الإعدادات',

  save: 'حفظ',
  saveChanges: 'حفظ التغييرات',
  cancel: 'إلغاء',
  delete: 'حذف',
  close: 'إغلاق',
  back: 'رجوع',
  backToSystems: 'الرجوع إلى كل الأنظمة',
  optional: 'اختياري',
  notInRecords: 'لم يعد هذا النظام موجودًا في سجلاتك.',
  somethingWrong: 'حدث خطأ ما.',
  discardTitle: 'تجاهل التغييرات؟',
  discardBody: 'لم تُحفظ تعديلاتك في هذه الشاشة.',
  keepEditing: 'متابعة التعديل',
  discard: 'تجاهل',
  dismissMessage: 'إغلاق الرسالة',

  systemKind: {
    septic: 'خزان الصرف',
    well: 'بئر خاصة',
    propane: 'البروبان',
    generator: 'المولّد',
    sump: 'مضخة التصريف',
    softener: 'جهاز تيسير المياه',
    other: 'أخرى',
  },
  workKind: {
    pumped: 'تم الشفط',
    inspected: 'تمت المعاينة',
    tested: 'تم الفحص',
    repaired: 'تم الإصلاح',
    serviced: 'تمت الصيانة',
    other: 'أخرى',
  },
  status: { overdue: 'متأخر', soon: 'يستحق قريبًا', scheduled: 'في الموعد', unscheduled: 'بلا تاريخ' },

  overdueBy: (d) => `متأخر بمقدار ${count(d, day)}`,
  dueToday: 'يستحق اليوم',
  dueTomorrow: 'يستحق غدًا',
  dueIn: (d) => `يستحق خلال ${count(d, day)}`,
  noDueDate: 'لم يُحدد موعد',

  parcelKicker: (date) => `سجل الأرض · ${date}`,
  homeTitle: 'أنظمة العقار',
  settings: 'الإعدادات',
  addSystem: 'إضافة نظام',
  recordsOpenFailed: (detail) => `تعذّر فتح السجلات: ${detail}`,
  recordsOpenFailedPlain: 'تعذّر فتح سجلاتك.',
  loadingRecords: 'جارٍ تحميل السجلات',
  emptyTitle: 'ابدأ بنظام واحد.',
  emptyBody: 'خزان صرف أو بئر أو بروبان أو مولّد. يُحفظ على هذا الجهاز دون حساب.',
  tallySystems: (n) => {
    if (n === 2) return 'نظامان';
    const h = n % 100;
    if (n === 0 || (h >= 3 && h <= 10)) return 'أنظمة';
    return h >= 11 ? 'نظامًا' : 'نظام';
  },
  tallyOverdue: () => 'متأخر',
  tallySoon: () => 'خلال ≤30 يومًا',
  tallySystemsSpoken: (n) => count(n, system),
  tallyOverdueSpoken: (n) => `المتأخر: ${n}`,
  tallySoonSpoken: (n) => `المستحق خلال 30 يومًا: ${n}`,
  byDueDate: 'حسب الموعد',
  noServiceYet: 'لم تُسجل صيانة بعد',
  lastService: (work, date) => `الأخير: ${work} ${date}`,
  freeLimitNote: 'النسخة المجانية لنظام واحد. يضيف Pro أنظمة أخرى والتذكيرات والتصدير والنسخ الاحتياطي.',
  cardHint: 'يفتح سجل الصيانة',

  editSystem: (name) => `تعديل: ${name}`,
  nextDue: 'الموعد القادم',
  notSet: 'غير محدد',
  planSetByYou: 'تاريخ حددته أنت',
  planRepeats: (m) => `يتكرر كل ${count(m, month)}`,
  planNone: 'لم تُحدد فترة تكرار',
  dueSpoken: (date, status, due, plan) =>
    `${date === null ? 'الموعد القادم غير محدد' : `الموعد القادم: ${date}`}. ${status}. ${due}. ${plan}.`,
  historyCount: (n) => `سجل الصيانة · ${n}`,
  noServices: 'لا توجد أعمال صيانة بعد.',
  logService: 'تسجيل صيانة',
  logServiceSpoken: 'تسجيل عملية صيانة',
  recordedSpend: (amount) => `المصروفات المسجلة: ${amount}`,
  entrySpoken: (work, date, contractor, cost, note) =>
    `${work}، ${date}${contractor ? `، المقاول: ${contractor}` : ''}${cost ? `، التكلفة: ${cost}` : ''}${note ? `. ${note}` : ''}`,
  editServiceHint: 'تعديل عملية الصيانة هذه',

  nameLabel: 'الاسم أو الموقع',
  namePlaceholder: 'مثال: خزان صرف الحقل الخلفي',
  systemType: 'نوع النظام',
  repeatLabel: 'التكرار كل (أشهر)',
  repeatHelp: 'استخدم جدول المقاول أو دليل التشغيل. لا يقترح Acrefolio أي جدول.',
  dueLabel: 'الموعد القادم (اختياري)',
  dueRule: 'يظل التاريخ المحدد ساريًا حتى تسجل صيانة في ذلك اليوم أو بعده.',
  notesLabel: 'ملاحظات',
  notesPlaceholder: 'حجم الخزان، مكان الغطاء، رقم التصريح…',
  deleteSystem: 'حذف النظام',
  deleteSystemSpoken: 'حذف النظام وسجله',
  deleteSystemTitle: (name) => `حذف: ${name}؟`,
  deleteSystemWithServices: (n) => `سيُحذف معه أيضًا: ${count(n, service)}. لا يمكن التراجع عن ذلك.`,
  cannotUndo: 'لا يمكن التراجع عن ذلك.',
  systemSaveFailed: 'تعذّر حفظ هذا النظام.',
  systemDeleteFailed: 'تعذّر حذف هذا النظام.',

  workDate: 'تاريخ العمل',
  whatWasDone: 'ما تم إنجازه',
  contractorLabel: 'المقاول',
  useContractor: 'استخدام',
  costLabel: 'التكلفة',
  costPlaceholder: (example) => `اختياري، مثال: ${example}`,
  costHelp: 'بعملتك، بدقة حتى أصغر وحدة.',
  noteLabel: 'ملاحظة',
  notePlaceholder: 'رقم الفاتورة، النتائج، القطع المستبدلة…',
  deleteService: 'حذف الصيانة',
  deleteServiceSpoken: 'حذف عملية الصيانة هذه',
  deleteServiceTitle: 'حذف عملية الصيانة هذه؟',
  deleteServiceBody: (work, date) => `سيُحذف السجل «${work}، ${date}». لا يمكن التراجع عن ذلك.`,
  chooseWorkDate: 'اختر تاريخ تنفيذ العمل.',
  workDateFuture: 'لا يمكن أن يكون تاريخ العمل في المستقبل.',
  serviceSaveFailed: 'تعذّر حفظ عملية الصيانة.',
  serviceDeleteFailed: 'تعذّر حذف عملية الصيانة.',
  serviceSaved: (due) => (due ? `حُفظت الصيانة. الموعد القادم: ${due}.` : 'حُفظت الصيانة. لم يُحدد موعد قادم.'),
  serviceDeleted: (due) => (due ? `حُذفت الصيانة. الموعد القادم: ${due}.` : 'حُذفت الصيانة. لم يُحدد موعد قادم.'),

  chooseDate: 'اختر تاريخًا',
  dateFieldSpoken: (label, date) => `${label}: ${date ?? 'غير محدد'}`,
  datePickerHint: 'يفتح منتقي التاريخ',
  clearField: (label) => `مسح: ${label}`,

  errNameRequired: 'الاسم مطلوب.',
  errTooLong: (max) => `الحد الأقصى لعدد الأحرف: ${max}.`,
  errInterval: (max) => `يجب أن تكون فترة التكرار عددًا صحيحًا من 1 إلى ${max}.`,
  errCostFormat: (a, b) => `أدخل تكلفة مثل ${a} أو ${b}.`,
  errCostLarge: 'هذه التكلفة كبيرة جدًا.',
  errDate: 'هذا التاريخ غير موجود.',

  plan: 'الخطة',
  proActive: 'Acrefolio Pro مفعّل على هذا الجهاز.',
  freePlan: 'الخطة المجانية: نظام واحد وسجل صيانة غير محدود.',
  seePro: 'عرض Pro',
  seeProSpoken: 'عرض Acrefolio Pro',
  restorePurchases: 'استعادة المشتريات',
  reminders: 'التذكيرات',
  dueReminders: 'تذكيرات المواعيد',
  proOnly: (label) => `${label} (Pro)`,
  remindersOff: 'التذكيرات متوقفة.',
  remindersOn: 'ستصلك تذكيرات قبل كل موعد بأسبوع وفي يومه.',
  notificationsBlocked: 'إشعارات Acrefolio متوقفة في إعدادات النظام.',
  yourRecords: 'سجلاتك',
  recordsStay: 'تبقى سجلاتك على هذا الجهاز. مشاركة ملف إجراء منفصل.',
  statisticsNote:
    'يتحكم المفتاح أدناه في إحصاءات الاستخدام المجهولة المستخدمة لعدّ عمليات التثبيت النشطة شهريًا، ولا تشمل سجلاتك.',
  exportCsv: 'تصدير CSV',
  exported: (n) => `تم التصدير: ${count(n, service)}.`,
  saveBackup: 'نسخ احتياطي',
  saveBackupSpoken: 'حفظ نسخة احتياطية',
  restoreBackup: 'استعادة نسخة',
  restoreBackupSpoken: 'الاستعادة من نسخة احتياطية',
  deleteAll: 'حذف الكل',
  deleteAllSpoken: 'حذف كل السجلات',
  replaceTitle: 'استبدال كل السجلات؟',
  replaceBody: (holds) => `${holds}. سيُستبدل كل ما في Acrefolio حاليًا. لا يمكن التراجع عن ذلك.`,
  backupHolds: (sy, se) => `محتوى النسخة: ${count(sy, system)}، ${count(se, service)}`,
  backupHoldsDated: (sy, se, date) =>
    `محتوى النسخة: ${count(sy, system)}، ${count(se, service)}، تاريخ الحفظ: ${date}`,
  backUpFirst: 'انسخ احتياطيًا أولًا',
  replace: 'استبدال',
  restoreCancelled: 'أُلغيت الاستعادة. لم يتغير شيء.',
  backupFirstDone: 'لم يُستبدل شيء. أعد الاستعادة بعد حفظ نسختك الاحتياطية.',
  restored: 'تمت استعادة النسخة الاحتياطية.',
  deleteAllTitle: 'حذف كل السجلات؟',
  deleteAllBody:
    'سيُحذف كل نظام وكل سجل صيانة على هذا الجهاز. لن تتأثر الملفات التي صدّرتها أو حفظتها في مكان آخر. لا يمكن التراجع عن ذلك.',
  deleteEverything: 'حذف كل شيء',
  allDeleted: 'حُذفت كل السجلات من هذا الجهاز.',
  about: 'حول التطبيق',
  disclaimer:
    'أداة لحفظ السجلات، وليست مشورة بشأن سلامة المياه أو الصحة أو اللوائح. اتبع إرشادات المقاول والجهة المحلية المختصة.',
  privacy: 'الخصوصية',
  support: 'الدعم',
  version: (v) => `الإصدار ${v}`,

  sharingUnavailable: 'مشاركة الملفات غير متاحة على هذا الجهاز.',
  exportDialog: 'تصدير سجل الصيانة',
  backupDialog: 'حفظ نسخة Acrefolio الاحتياطية',

  errNotBackup: 'هذا الملف ليس نسخة احتياطية من Acrefolio.',
  errNewer: 'أُنشئت هذه النسخة بإصدار أحدث من Acrefolio.',
  errBackupIncomplete: 'هذه النسخة الاحتياطية غير مكتملة.',
  errBackupTooLarge: 'هذه النسخة الاحتياطية كبيرة جدًا.',
  errBackupDuplicate: 'تتضمن هذه النسخة السجل نفسه مرتين.',
  errBackupOrphan: 'تتضمن هذه النسخة أعمال صيانة لنظام غير موجود فيها.',
  errBackupInvalid: 'هذه النسخة تالفة ولم تُستعد.',

  reminderChannel: 'مواعيد الصيانة',
  reminderToday: (name) => `${name}: يستحق اليوم`,
  reminderWeek: (name) => `${name}: يستحق بعد أسبوع`,
  reminderBody: (kind, date) => `${kind} · الموعد ${date}. سجّل الصيانة في Acrefolio بعد إتمامها.`,

  proKicker: 'Acrefolio Pro',
  proTitleActive: 'Pro مفعّل.',
  proTitle: 'احتفظ بكل شيء مسجلًا.',
  proReasonSystems: 'النسخة المجانية تحفظ نظامًا واحدًا. يضيف Pro البقية.',
  perkSystems: 'كل الأنظمة',
  perkSystemsText: 'المجانية لنظام واحد.',
  perkReminders: 'تذكيرات المواعيد',
  perkRemindersText: 'محلية، قبل الموعد بأسبوع وفي يومه.',
  perkExport: 'تصدير CSV',
  perkExportText: 'سجل كامل لمشترٍ أو مفتش.',
  perkBackup: 'النسخ والاستعادة',
  perkBackupText: 'ملف تتحكم فيه.',
  proThanks: 'شكرًا لك. أصبح كل شيء متاحًا.',
  loadingPrices: 'جارٍ تحميل الأسعار',
  storeUnreachable:
    'يتعذّر الوصول إلى المتجر الآن. تحقق من اتصالك وحاول مجددًا — سجلاتك آمنة في كل الأحوال.',
  subsUnavailable: 'الاشتراكات غير متاحة من المتجر الآن. حاول مرة أخرى لاحقًا — سجلاتك آمنة في كل الأحوال.',
  perYear: (price) => `${price} سنويًا`,
  perMonth: (price) => `${price} شهريًا`,
  annualHint: 'يبدأ اشتراكًا سنويًا عبر حسابك في المتجر',
  monthlyHint: 'يبدأ اشتراكًا شهريًا عبر حسابك في المتجر',
  waitingStore: 'في انتظار المتجر',
  legal: (account) =>
    `تتجدد الاشتراكات تلقائيًا بالسعر المعروض ما لم تُلغَ قبل 24 ساعة على الأقل من نهاية الفترة الحالية. يُحصَّل المبلغ من ${account}. يمكنك إدارة الاشتراك أو إلغاؤه في أي وقت من إعدادات المتجر. تبقى سجلاتك على هذا الجهاز سواء اشتركت أم لا.`,
  appleAccount: 'حساب Apple',
  googleAccount: 'حساب Google Play',
  manageSub: 'إدارة الاشتراك',
  terms: 'شروط الاستخدام',
};

export default strings;
