import type { Strings } from '../types.ts';

type Forms = { zero: string; one: string; two: string; few: string; many: string; other: string };

// zero is the noun after "0"; one and two are whole phrases; the rest is the noun after the number.
const pl = (n: number, f: Forms): string => {
  if (n === 0) return `0 ${f.zero}`;
  if (n === 1) return f.one;
  if (n === 2) return f.two;
  const h = n % 100;
  if (h >= 3 && h <= 10) return `${n} ${f.few}`;
  return `${n} ${h >= 11 ? f.many : f.other}`;
};
// The dual is genitive/accusative because these counts mostly follow a preposition or verb.
const days = (n: number): string =>
  pl(n, { zero: 'يوم', one: 'يوم واحد', two: 'يومين', few: 'أيام', many: 'يومًا', other: 'يوم' });
const entries = (n: number): string =>
  pl(n, { zero: 'سجل', one: 'سجل واحد', two: 'سجلين', few: 'سجلات', many: 'سجلًا', other: 'سجل' });
const animals = (n: number): string =>
  pl(n, { zero: 'حيوان', one: 'حيوان واحد', two: 'حيوانين', few: 'حيوانات', many: 'حيوانًا', other: 'حيوان' });

const s: Strings = {
  titleAnimal: 'الحيوان',
  titleLogEntry: 'سجل',
  titleSettings: 'الإعدادات',

  save: 'حفظ',
  saveChanges: 'حفظ التغييرات',
  cancel: 'إلغاء',
  delete: 'حذف',
  close: 'إغلاق',
  back: 'رجوع',
  backToRoster: 'العودة إلى قائمة الحيوانات',
  undo: 'تراجع',
  optional: 'اختياري',
  notInRecords: 'لم يعد هذا الحيوان في سجلاتك.',
  somethingWrong: 'حدث خطأ ما.',

  sex: { unknown: 'غير معروف', female: 'أنثى', male: 'ذكر' },
  eventKind: { feed: 'تغذية', shed: 'انسلاخ', weight: 'الوزن', care: 'العناية بالحوض', note: 'ملاحظة' },
  outcome: { eaten: 'أُكل', refused: 'رُفض', regurgitated: 'استُفرغ' },
  shedKind: { complete: 'كامل', partial: 'جزئي', stuck: 'لوحظ جلد عالق' },
  careKind: {
    'spot-clean': 'تنظيف موضعي',
    'full-clean': 'تنظيف كامل',
    substrate: 'تغيير الفرشة',
    water: 'تغيير الماء',
    lighting: 'تغيير المصباح / UVB',
    other: 'أخرى',
  },
  feedWord: {
    overdue: 'فات موعد التغذية',
    today: 'يوم التغذية',
    upcoming: 'ضمن الجدول',
    unlogged: 'لا تغذية مسجلة',
    'no-interval': 'بلا فاصل',
  },
  logKind: {
    feed: 'تسجيل تغذية',
    shed: 'تسجيل انسلاخ',
    weight: 'تسجيل الوزن',
    care: 'تسجيل عناية',
    note: 'تسجيل ملاحظة',
  },

  grams: (n) => `${n} غ`,
  cm: (n) => `${n} سم`,
  feedItems: (count, item) => `${count} × ${item}`,
  feedCount: (count) =>
    pl(count, { zero: 'عنصر', one: 'عنصر واحد', two: 'عنصران', few: 'عناصر', many: 'عنصرًا', other: 'عنصر' }),

  relDays: (d) => {
    if (d === 0) return 'اليوم';
    if (d === 1) return 'أمس';
    if (d > 1) return `قبل ${days(d)}`;
    if (d === -1) return 'غدًا';
    return `بعد ${days(-d)}`;
  },

  quick: { fed: 'تغذية', refused: 'رفض', shed: 'انسلاخ', weigh: 'وزن' },
  logFedSpoken: (name) => `تسجيل تغذية اليوم: ${name}`,
  logRefusedSpoken: (name) => `تسجيل رفض الطعام اليوم: ${name}`,
  logShedSpoken: (name) => `تسجيل انسلاخ اليوم: ${name}`,
  logWeightSpoken: (name) => `تسجيل وزن: ${name}`,
  fedLogged: (name) => `سُجلت التغذية: ${name}`,
  refusedLogged: (name) => `سُجل الرفض: ${name}`,
  shedLogged: (name) => `سُجل الانسلاخ: ${name}`,
  entrySaveFailed: 'تعذّر حفظ السجل.',
  entryRemoveFailed: 'تعذّرت إزالة السجل.',
  refusedLast: (n) =>
    n === 1 ? 'رفض آخر وجبة قُدمت' : n === 2 ? 'رفض آخر وجبتين قُدمتا' : `وجبات مرفوضة على التوالي: ${n}`,
  lastShedWhen: (when) => `آخر انسلاخ: ${when}`,
  lastWeightIs: (weight) => `آخر وزن: ${weight}`,
  animalsCount: (n) =>
    pl(n, { zero: 'حيوان', one: 'حيوان واحد', two: 'حيوانان', few: 'حيوانات', many: 'حيوانًا', other: 'حيوان' }),
  feedingToday: (n) => `أيام التغذية اليوم: ${n}`,
  pastFeeding: (n) => `فات موعد التغذية: ${n}`,
  settings: 'الإعدادات',
  addAnimal: 'إضافة حيوان',
  rosterKicker: (date) => `القائمة · ${date}`,
  yourAnimals: 'حيواناتك',
  recordsOpenFailed: (detail) => `تعذّر فتح السجلات: ${detail}`,
  loadingRecords: 'جارٍ تحميل السجلات',
  emptyTitle: 'ضع بطاقة لأول حوض.',
  emptyBody: 'اضغط على تغذية أو رفض أو انسلاخ أو وزن في البطاقة. على هذا الجهاز، دون حساب.',
  noEnclosure: 'لا توجد بطاقة للحوض',
  mealFigure: (d) => `${d} ي`,
  noMealCaption: 'لا وجبة مسجلة',
  sinceMealCaption: 'منذ آخر وجبة',
  aboutNumbers: 'حول هذه الأرقام',
  aboutNumbersBody:
    'تُحدَّد أيام التغذية من الفواصل التي تضعها أنت فقط. لا يقيّم ScaleRota الصحة؛ إذا كنت قلقًا فتواصل مع طبيب بيطري مختص بالزواحف.',
  freeLimitNote:
    'تشمل النسخة المجانية حيوانًا واحدًا. تضيف Pro مزيدًا من الحيوانات والتذكيرات والتصدير والنسخ الاحتياطي.',
  tileHint: 'يفتح سجل العناية. الإجراءات تسجّل التغذية أو الرفض أو الانسلاخ أو الوزن.',

  sinceMeal: (d) => {
    if (d === null) return 'لا وجبة مسجلة';
    if (d < 0) return 'تاريخ آخر وجبة في المستقبل';
    if (d === 0) return 'أكل اليوم';
    return `آخر وجبة قبل ${days(d)}`;
  },
  feedOverdue: (n) => `كان يوم التغذية قبل ${days(n)}`,
  feedToday: 'اليوم يوم التغذية',
  feedTomorrow: 'التغذية التالية غدًا',
  feedIn: (n) => `التغذية التالية بعد ${days(n)}`,
  feedUnlogged: 'سجّل تغذية لبدء حساب الفاصل',
  feedNoInterval: 'لم يُحدَّد فاصل للتغذية',
  noWeight: 'لا وزن مسجلًا',
  weightOn: (weight, date) => `${weight}، ${date}`,
  weightSame: (weight) => `${weight} · مثل السابق`,
  weightChange: (weight, change, date) => `${weight} · ${change} منذ ${date}`,
  chartSpoken: (n, min, max, latest) => `الوزن، عدد القياسات ${n}، من ${min} إلى ${max}، الأحدث ${latest}`,
  chartSameSpoken: (n, weight) => `الوزن، عدد القياسات ${n}، جميعها ${weight}`,
  chartMin: (weight) => `الأدنى ${weight}`,
  chartMax: (weight) => `الأعلى ${weight}`,

  sinceDate: (date) => `منذ ${date}`,
  everyDays: (n) => (n === 1 ? 'كل يوم (إعدادك)' : `كل ${days(n)} (إعدادك)`),
  setIntervalHint: 'حدّد فاصلًا لعرض أيام التغذية',
  editName: (name) => `تعديل: ${name}`,
  careLog: 'سجل العناية',
  careLogCount: (n) => `سجل العناية · ${n}`,
  statLastMeal: 'آخر وجبة',
  eatenWhen: (when) => `أُكلت: ${when}`,
  noEatenFeeding: 'لا توجد تغذية مأكولة مسجلة',
  statNextFeeding: 'التغذية التالية',
  statRefusals: 'الرفض المتتالي',
  none: 'لا شيء',
  fromLatestFeeding: 'من آخر سجل تغذية',
  statSheds: 'مرات الانسلاخ',
  lastShedOn: (date) => `الأخير: ${date}`,
  noShed: 'لا انسلاخ مسجلًا',
  shedGaps: (list) => `الأيام بين مرات الانسلاخ الأخيرة: ${list}`,
  shedGapsHint: 'تظهر الفترات بعد انسلاخين',
  statWeight: 'الوزن',
  lastWeighIns: (n) => `آخر قياسات الوزن: ${n}`,
  latestVsPrevious: 'الأحدث مقارنة بالسابق',
  notHealth: 'يصف ما سجّلته، لا الحالة الصحية. إذا كنت قلقًا فتواصل مع طبيب بيطري مختص بالزواحف.',
  filterCareLog: 'تصفية سجل العناية',
  all: 'الكل',
  showAll: (n) => `عرض كل السجلات، ${n}`,
  showKind: (kind, n) => `عرض سجلات «${kind}»، ${n}`,
  nothingLogged: 'لم يُسجَّل شيء بعد.',
  logEntry: 'إضافة سجل',
  logEntrySpoken: 'إضافة سجل جديد',
  entrySpoken: (kind, when, detail) => `${kind}، ${when}: ${detail}`,
  editEntryHint: 'تعديل هذا السجل',

  errInterval: (max) => `يجب أن يكون فاصل التغذية عددًا صحيحًا من الأيام من 1 إلى ${max}.`,
  animalSaveFailed: 'تعذّر حفظ هذا الحيوان.',
  animalDeleteFailed: 'تعذّر حذف هذا الحيوان.',
  deleteAnimalTitle: (name) => `حذف ${name}؟`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'لا يمكن التراجع عن هذا الإجراء.'
      : `سيؤدي هذا أيضًا إلى حذف ${entries(n)}. لا يمكن التراجع عن هذا الإجراء.`,
  addToRoster: 'إضافة إلى القائمة',
  name: 'الاسم',
  namePh: 'مثال: مانجو',
  species: 'النوع',
  speciesPh: 'اختياري، مثال: الأصلة الملكية',
  morph: 'المورف',
  sexLabel: 'الجنس',
  sinceField: 'تاريخ الفقس أو الاقتناء (اختياري)',
  enclosure: 'بطاقة الحوض',
  enclosurePh: 'اختياري، مثال: الرف A · الصندوق 3',
  enclosureHelp: 'تظهر على شريط التسمية في البطاقة.',
  interval: 'فاصل التغذية (بالأيام)',
  intervalHelp: 'جدولك الخاص، يُحسب من آخر تغذية. لا يقترحه التطبيق أبدًا.',
  notes: 'ملاحظات',
  notesPh: 'أي شيء تريد تدوينه',
  deleteAnimal: 'حذف الحيوان',
  deleteAnimalSpoken: 'حذف الحيوان وسجله',
  deleteAnimalHint: 'يزيل سجل العناية كاملًا من هذا الجهاز',

  chooseEntryDate: 'اختر تاريخ هذا السجل.',
  errGramsRequired: 'أدخل الوزن بالغرامات الصحيحة.',
  entryDeleteFailed: 'تعذّر حذف هذا السجل.',
  deleteEntryTitle: 'حذف هذا السجل؟',
  deleteEntryBody: (kind, date, detail) =>
    `سيُزال سجل «${kind}»، ${date} (${detail}). لا يمكن التراجع عن هذا الإجراء.`,
  entryType: 'نوع السجل',
  date: 'التاريخ',
  foodItem: 'نوع الطعام',
  foodItemPh: 'اختياري، مثال: جرذ صغير',
  howMany: 'العدد',
  outcomeLabel: 'النتيجة',
  weightGrams: 'الوزن (بالغرام)',
  weightPh: (example) => `مثال: ${example}`,
  weightHelp: 'غرامات صحيحة فقط.',
  lengthCm: 'الطول (سم)',
  lengthPh: (example) => `اختياري، مثال: ${example}`,
  lengthHelp: 'منزلة عشرية واحدة كحد أقصى.',
  note: 'ملاحظة',
  noteRequired: 'ملاحظة (مطلوبة)',
  notePh: 'ما الذي تريد تذكّره؟',
  deleteEntry: 'حذف السجل',
  deleteEntrySpoken: 'حذف هذا السجل',

  errNameRequired: 'أعطِ الحيوان اسمًا.',
  errTooLong: (max) => `يجب أن يكون عدد الأحرف أقل من ${max}.`,
  errNoteRequired: 'اكتب ملاحظة لهذا السجل.',
  errGramsFormat: (example) => `أدخل الوزن بالغرامات الصحيحة، مثل ${example}.`,
  errGramsMin: 'يجب ألا يقل الوزن عن 1 غ.',
  errTooLarge: 'هذا الرقم كبير جدًا.',
  errLengthFormat: (example) => `أدخل الطول بالسنتيمتر بمنزلة عشرية واحدة كحد أقصى، مثل ${example}.`,
  errLengthMin: 'يجب أن يكون الطول أكبر من 0 سم.',
  errCount: (max) => `يجب أن يكون العدد رقمًا صحيحًا من 1 إلى ${max}.`,
  errDate: 'اختر تاريخًا صالحًا.',

  dateHint: 'يفتح منتقي التاريخ',
  notSet: 'غير محدد',
  chooseDate: 'اختيار التاريخ',
  clearField: (label) => `مسح «${label}»`,
  dismiss: 'إغلاق الرسالة',
  undoSpoken: (message) => `تراجع: ${message}`,
  undoAvailable: (message) => `${message}. يمكنك التراجع.`,

  recoveryUnreadable: 'تعذّرت قراءة نسخة الاسترداد.',
  remindersOff: 'التذكيرات متوقفة.',
  remindersOn: 'ستتلقى تذكيرًا في كل يوم تغذية، للحيوانات التي حُدد لها فاصل.',
  notificationsBlocked: 'إشعارات ScaleRota متوقفة في إعدادات النظام.',
  restoreTitle: 'استبدال كل السجلات؟',
  backupHas: (a, e) => `في هذه النسخة الاحتياطية ${animals(a)} و${entries(e)}.`,
  backupMade: (date) => `تاريخ إنشائها: ${date}.`,
  restoreReplaces: 'سيُستبدل كل ما هو موجود حاليًا في ScaleRota.',
  recoveryNote: 'تبقى نسخة استرداد من سجلاتك الحالية على هذا الجهاز إلى أن تتخلص منها.',
  replace: 'استبدال',
  restoreCancelled: 'أُلغيت الاستعادة. لم يتغير شيء.',
  restoredUndo: 'استُعيدت النسخة الاحتياطية. يمكنك التراجع من «نسخة الاسترداد».',
  restored: 'استُعيدت النسخة الاحتياطية.',
  deleteAllTitle: 'حذف كل السجلات؟',
  deleteAllBody:
    'سيُزال كل حيوان وسجل على هذا الجهاز. تبقى نسخة استرداد على الجهاز إلى أن تتخلص منها. لن تتأثر الملفات التي صدّرتها إلى أماكن أخرى.',
  deleteEverything: 'حذف كل شيء',
  deletedUndo: 'حُذفت كل السجلات. يمكنك التراجع من «نسخة الاسترداد».',
  deleted: 'حُذفت كل السجلات من هذا الجهاز.',
  putBackTitle: 'إرجاع نسخة الاسترداد؟',
  putBackBody: 'ستحل نسخة الاسترداد محل سجلاتك الحالية. لا يمكن التراجع عن هذا الإجراء.',
  putBack: 'إرجاع',
  putBackDone: 'أُرجعت نسخة الاسترداد.',
  discardTitle: 'التخلص من نسخة الاسترداد؟',
  discardBody: 'لن تتمكن من التراجع عن آخر استعادة أو حذف.',
  discard: 'تخلّص',
  discarded: 'تم التخلص من نسخة الاسترداد.',
  recoveryCopy: 'نسخة الاسترداد',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'أُنشئت مؤخرًا'
        : daysAgo <= 0
          ? 'أُنشئت اليوم'
          : daysAgo === 1
            ? 'أُنشئت أمس'
            : `أُنشئت قبل ${days(daysAgo)}`;
    return `فيها ${animals(a)} و${entries(e)}، ${made}.`;
  },
  undoRecoverySpoken: 'التراجع باستخدام نسخة الاسترداد',
  discardSpoken: 'التخلص من نسخة الاسترداد',
  plan: 'الخطة',
  proActive: 'ScaleRota Pro مفعّل على هذا الجهاز.',
  freePlan: 'الخطة المجانية: حيوان واحد.',
  seePro: 'عرض Pro',
  seeProSpoken: 'عرض ScaleRota Pro',
  restorePurchases: 'استعادة المشتريات',
  reminders: 'التذكيرات',
  feedingReminders: 'تذكيرات يوم التغذية',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'تعتمد على فاصل كل حيوان. لا تُقترح أي جداول.',
  yourRecords: 'سجلاتك',
  recordsStay: 'تبقى السجلات على هذا الجهاز.',
  statisticsNote: 'إحصاءات الاستخدام المجهولة مفعّلة إلى أن توقفها من هنا.',
  exportCsv: 'تصدير CSV',
  exported: (n) => `عدد السجلات المصدَّرة: ${n}.`,
  saveBackup: 'حفظ نسخة احتياطية',
  saveBackupSpoken: 'حفظ ملف نسخة احتياطية',
  restoreBackup: 'استعادة نسخة احتياطية',
  restoreBackupSpoken: 'الاستعادة من نسخة احتياطية',
  deleteAll: 'حذف الكل',
  deleteAllSpoken: 'حذف كل السجلات',
  about: 'حول التطبيق',
  aboutBody:
    'ScaleRota تطبيق لحفظ السجلات. لا يقدّم أي نصيحة بيطرية أو صحية أو نصيحة في التربية، ولا يفسّر رفض الطعام أو الانسلاخ أو تغيّرات الوزن. إذا كنت قلقًا على حيوانك فتواصل مع طبيب بيطري مختص بالزواحف.',
  privacy: 'الخصوصية',
  support: 'الدعم',
  version: (v) => `الإصدار ${v}`,

  sharingUnavailable: 'مشاركة الملفات غير متاحة على هذا الجهاز.',
  exportTitle: 'تصدير سجل العناية',
  backupTitle: 'حفظ نسخة ScaleRota الاحتياطية',
  fileTooLarge: 'هذا الملف أكبر من أن يكون نسخة ScaleRota احتياطية.',
  recoveryUnreadableNothing: 'تعذّرت قراءة نسخة الاسترداد. لم يتغير شيء.',
  errNotBackup: 'هذا الملف ليس نسخة ScaleRota احتياطية.',
  errNewer: 'أُنشئت هذه النسخة بإصدار أحدث من ScaleRota.',
  errUnsupported: 'إصدار هذه النسخة الاحتياطية غير مدعوم.',
  errBackupInvalid: 'هذه النسخة الاحتياطية تالفة أو ناقصة. لم يتغير شيء.',
  errBackupTooLarge: 'هذه النسخة الاحتياطية كبيرة جدًا.',
  channelName: 'أيام التغذية',
  remindTitle: (name) => `يوم التغذية: ${name}`,
  remindBody: (n) => `ينتهي اليوم الفاصل الذي حددته (${days(n)}) منذ آخر سجل تغذية.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro مفعّل.',
  proTitle: 'متسع لكل الأحواض.',
  proReasonAnimals: 'تتسع النسخة المجانية لحيوان واحد. تضيف Pro المزيد.',
  perks: {
    animals: ['المجموعة كاملة', 'كل الحيوانات في القائمة. تشمل النسخة المجانية واحدًا.'],
    reminders: ['تذكيرات يوم التغذية', 'إشعار محلي في كل يوم تغذية، وفق الفاصل الذي تحدده. دون حساب.'],
    csv: ['تصدير CSV', 'سجل التغذية والانسلاخ والوزن والعناية في أي جدول بيانات.'],
    backup: ['النسخ الاحتياطي والاستعادة', 'احفظ ملفًا تتحكم فيه، واستعده على هاتف جديد.'],
  },
  proThanks: 'شكرًا لك. كل الميزات مفتوحة على هذا الجهاز.',
  loadingPrices: 'جارٍ تحميل الأسعار',
  storeUnreachable: 'يتعذّر الوصول إلى المتجر الآن. تحقق من اتصالك وحاول مرة أخرى — سجلاتك آمنة في كل الأحوال.',
  subsUnavailable: 'الاشتراكات غير متاحة من المتجر الآن. يرجى المحاولة لاحقًا — سجلاتك آمنة في كل الأحوال.',
  perYear: (price) => `${price} سنويًا`,
  perMonth: (price) => `${price} شهريًا`,
  annualHint: 'يبدأ اشتراكًا سنويًا عبر حسابك في المتجر',
  monthlyHint: 'يبدأ اشتراكًا شهريًا عبر حسابك في المتجر',
  waitingStore: 'في انتظار المتجر',
  legal: (account) =>
    `تتجدد الاشتراكات تلقائيًا بالسعر المعروض ما لم تُلغَ قبل 24 ساعة على الأقل من نهاية الفترة الحالية. يُخصم المبلغ من ${account} الخاص بك. يمكنك إدارة الاشتراك أو إلغاؤه في أي وقت من إعدادات المتجر. تبقى سجلاتك على هذا الجهاز سواء اشتركت أم لا.`,
  appleAccount: 'حساب Apple',
  googleAccount: 'حساب Google Play',
  manageSub: 'إدارة الاشتراك',
  terms: 'شروط الاستخدام',
};

export default s;
