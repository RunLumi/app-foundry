import type { Strings } from '../types.ts';

type Forms = {
  zero: string;
  one: string;
  two: string;
  few: string;
  many: string;
  other: string;
};

const plural = (n: number, f: Forms): string => {
  if (n === 0) return `${n} ${f.zero}`;
  if (n === 1) return `${f.one} (${n})`;
  if (n === 2) return `${f.two} (${n})`;
  const rest = n % 100;
  if (rest >= 3 && rest <= 10) return `${n} ${f.few}`;
  if (rest >= 11) return `${n} ${f.many}`;
  return `${n} ${f.other}`;
};

const breaks = (n: number): string =>
  plural(n, {
    zero: 'استراحة',
    one: 'استراحة واحدة',
    two: 'استراحتان',
    few: 'استراحات',
    many: 'استراحة',
    other: 'استراحة',
  });

const minutes = (n: number): string =>
  plural(n, {
    zero: 'دقيقة',
    one: 'دقيقة واحدة',
    two: 'دقيقتين',
    few: 'دقائق',
    many: 'دقيقة',
    other: 'دقيقة',
  });

const spokenAreas: Readonly<Record<string, string>> = {
  الرقبة: 'بالرقبة',
  الكتفان: 'بالكتفين',
  اليدان: 'باليدين',
  العينان: 'بالعينين',
  الظهر: 'بالظهر',
  الكاحلان: 'بالكاحلين',
};

const chosenAreas: Readonly<Record<string, string>> = {
  الكتفان: 'الكتفين',
  اليدان: 'اليدين',
  العينان: 'العينين',
  الكاحلان: 'الكاحلين',
};

const s: Strings = {
  areas: ['الرقبة', 'الكتفان', 'اليدان', 'العينان', 'الظهر', 'الكاحلان'],
  moves: [
    {
      title: 'التفاتة لطيفة',
      detail: 'أبقِ كتفيك منخفضين. أدر رأسك قليلًا إلى اليسار، ثم عُد إلى الوسط، ثم جرّب اليمين.',
    },
    {
      title: 'الأذن نحو الكتف',
      detail:
        'اجلس منتصبًا. دع إحدى أذنيك تميل نحو كتفها، ثم عُد إلى الوسط وبدّل الجانب. أبقِ كتفيك منخفضين.',
    },
    {
      title: 'افتح صدرك',
      detail: 'اجلس منتصبًا وذراعاك مسترخيتان. أرجع كتفيك برفق إلى الخلف والأسفل، ثم أرخِهما.',
    },
    {
      title: 'دوران بطيء للكتفين',
      detail: 'ارفع كتفيك نحو أذنيك، ثم أدرهما إلى الخلف ودعهما ينزلان. اجعل الدوائر صغيرة وسلسة.',
    },
    {
      title: 'ابسط يديك',
      detail: 'أرخِ رسغيك. افتح أصابعك ببطء، ثم دعها تنثني برخاوة من جديد.',
    },
    {
      title: 'قلب الكفين',
      detail: 'أسند ساعديك على فخذيك. اقلب كفيك ببطء إلى الأعلى ثم إلى الأسفل. أبقِ رسغيك مرتخيين.',
    },
    {
      title: 'انظر إلى البعيد',
      detail:
        'انظر إلى ما وراء الشاشة، إلى شيء بعيد. ارمش بشكل طبيعي. واصل النظر حتى الإشارة التالية.',
    },
    {
      title: 'ارسم دائرة بطيئة',
      detail: 'أبقِ رأسك ثابتًا. ارسم بعينيك دائرة واسعة وبطيئة، ثم ارمش وارسمها في الاتجاه الآخر.',
    },
    {
      title: 'التفّ على كرسيك',
      detail:
        'شبّك ذراعيك برخاوة. أبقِ وركيك ثابتين وأدر جذعك قليلًا إلى كل جانب، مع العودة إلى الوسط.',
    },
    {
      title: 'مدّة جانبية',
      detail:
        'ارفع ذراعًا ومدّها برفق إلى الأعلى وفوق رأسك. أبقِ وركيك على المقعد. أنزلها ثم بدّل الجانب.',
    },
    {
      title: 'مدّ القدم وثنيها',
      detail: 'أمسك بالمقعد. مدّ ساقًا قليلًا، ووجّه أصابع قدمك بعيدًا عنك، ثم اسحبها نحوك. بدّل القدم.',
    },
    {
      title: 'رفع الكعبين والأصابع',
      detail: 'ضع قدميك مسطحتين تحت ركبتيك. ارفع كعبيك ثم أنزلهما، ثم ارفع أصابع قدميك. على مهل.',
    },
  ],
  cues: {
    'Turn left': 'التفت يسارًا',
    'Turn right': 'التفت يمينًا',
    'Tilt left': 'مِل يسارًا',
    'Tilt right': 'مِل يمينًا',
    'Reach left': 'امتد يسارًا',
    'Reach right': 'امتد يمينًا',
    Hold: 'اثبت',
    'Back to center': 'عُد للوسط',
    'Back and down': 'للخلف والأسفل',
    Release: 'أرخِ',
    Rest: 'استرح',
    Lift: 'ارفع',
    'Roll back': 'أدِر للخلف',
    'Let them drop': 'دعهما ينزلان',
    Settle: 'اهدأ',
    'Open wide': 'افتح بالكامل',
    'Curl loosely': 'اثنِ برخاوة',
    'Palms up': 'الكفان للأعلى',
    'Palms down': 'الكفان للأسفل',
    'Look far away': 'انظر بعيدًا',
    Blink: 'ارمش',
    'Circle slowly': 'دوّر ببطء',
    'Circle back': 'دوّر بالعكس',
    'Lower the arm': 'أنزل الذراع',
    'Point your toes': 'مدّ أصابعك',
    'Draw them back': 'اسحبها نحوك',
    'Switch feet': 'بدّل القدم',
    'Heels up': 'ارفع الكعبين',
    Lower: 'أنزل',
    'Toes up': 'ارفع الأصابع',
  },

  reminders: 'التذكيرات',
  cancel: 'إلغاء',
  home: 'الرئيسية',

  temporaryMode: 'وضع مؤقت. الحفظ والتذكيرات غير متاحين.',
  storageUnavailable: 'التغييرات مؤقتة. تخزين الجهاز غير متاح.',
  checkNotifications: 'تحقق من إعدادات الإشعارات.',
  remindersBlocked:
    'التذكيرات محظورة. اسمح بالإشعارات في إعدادات النظام أو احفظ مع إيقاف التذكيرات.',
  checkSystemNotifications: 'تحقق من إعدادات إشعارات النظام ثم حاول مجددًا.',
  allowOrTurnOff: 'اسمح بالإشعارات في إعدادات النظام، أو أوقف التذكيرات.',
  couldNotSchedule: 'تعذرت جدولة التذكيرات. حاول مجددًا.',
  systemSettings: 'إعدادات النظام',

  updatingSchedule: 'جارٍ تحديث الجدول…',
  scheduleUnconfirmed: 'الجدول غير مؤكد',
  remindersOff: 'التذكيرات متوقفة',
  nextBreak: (when) => `الاستراحة التالية · ${when}`,
  noBreaksInWindow: 'لا استراحات في هذه الفترة',

  breakReady: 'حان وقت استراحتك التالية.',
  breaksTodayMicro: (n) => `${breaks(n)} اليوم`,
  takeABreather: 'خذ نفَسًا.',
  movesCount: (n) => `${n} × 30 ث`,
  sec30: '30 ثانية',
  min1: 'دقيقة واحدة',
  min3: '3 دقائق',
  startBreak: 'ابدأ الاستراحة',
  startBreakSpoken: 'يبدأ استراحة موجهة وأنت جالس',
  safetyHome: 'استخدم كرسيًا ثابتًا بلا عجلات. تحرك برفق وتوقف إذا شعرت بألم أو دوار.',
  startWith: 'ابدأ بـ',
  rotate: 'بالتناوب',
  quietUntil: (when) => `هدوء حتى ${when}`,
  meetingComingUp: 'لديك اجتماع قريب؟',
  resumeSchedule: 'استئناف الجدول',
  pauseMinutes: (m) => `إيقاف ${m} د`,
  pauseMinutesSpoken: (m) => `إيقاف التذكيرات مؤقتًا لمدة ${minutes(m)}`,
  doneForToday: 'انتهيت اليوم',
  setWorkHours: 'ساعات العمل',
  browseGuides: 'تصفح الأدلة',
  browseGuidesSpoken: 'يعرض الحركات الاثنتي عشرة أثناء الجلوس',
  browserTrial: 'تجربة في المتصفح · تظهر التذكيرات فقط ما دامت هذه الصفحة مفتوحة وظاهرة.',

  seatedGuides: 'أدلة الجلوس',
  guidesIntro:
    'أسند قدميك. تنفس بشكل طبيعي وابقَ ضمن مدى مريح. لا تؤدِّ إلا الحركات التي تشعر معها بالراحة. استشر طبيبك إذا كانت لديك قيود.',
  chooseArea: (area) => `اختر ${chosenAreas[area] ?? area}`,
  chooseAreaSpoken: (area) => `ابدأ الاستراحات ${spokenAreas[area] ?? area}`,

  secondsLeft: (n) =>
    `المتبقي في هذه الحركة: ${plural(n, {
      zero: 'ثانية',
      one: 'ثانية واحدة',
      two: 'ثانيتان',
      few: 'ثوانٍ',
      many: 'ثانية',
      other: 'ثانية',
    })}`,
  sec: 'ث',
  paused: 'متوقف مؤقتًا',
  now: 'الآن',
  restWhenYouLike: 'استرح متى شئت',
  nextMove: (title) => `التالي · ${title}`,
  lastMovement: 'الحركة الأخيرة',
  resume: 'استئناف',
  pause: 'إيقاف مؤقت',
  swapMove: 'تبديل الحركة',
  endEarly: 'إنهاء مبكر',
  stopIfUncomfortable: 'توقف إذا شعرت بانزعاج. استرح متى شئت.',
  moveOf: (n, count) => `الحركة ${n} من ${count}`,
  moveAnnouncement: (n, count, title) => `الحركة ${n} من ${count}: ${title}`,

  breakComplete: 'اكتملت الاستراحة.',
  breaksTodayCount: (n) => {
    if (n === 1) return 'استراحة اليوم';
    if (n === 2) return 'استراحتان اليوم';
    const rest = n % 100;
    return rest >= 3 && rest <= 10 ? 'استراحات اليوم' : 'استراحة اليوم';
  },
  done: 'تم',
  doneSpoken: 'يعود إلى الشاشة الرئيسية',

  lastSevenDays: 'آخر سبعة أيام',
  daysWithABreak: (n) =>
    `أيام فيها استراحة: ${plural(n, {
      zero: 'يوم',
      one: 'يوم واحد',
      two: 'يومان',
      few: 'أيام',
      many: 'يومًا',
      other: 'يوم',
    })}`,
  dayBreaks: (day, n) => `${day}، ${breaks(n)}`,

  yourWorkday: 'يوم عملك',
  settingsIntroWeb: 'تجربة في المتصفح. أبقِ علامة التبويب هذه ظاهرة لتصلك التذكيرات داخل الصفحة.',
  settingsIntro:
    'تذكيرات محلية هادئة. لا وصول إلى التقويم. لا نطلب إذن الإشعارات إلا عند الحفظ مع تشغيل التذكيرات.',
  remindersOn: 'التذكيرات مفعّلة',
  off: 'إيقاف',
  workDays: 'أيام العمل',
  from: (time) => `من ${time}`,
  until: (time) => `حتى ${time}`,
  later: 'لاحقًا',
  earlier: 'أبكر',
  startLater: 'تأخير البدء ساعة واحدة',
  startEarlier: 'تقديم البدء ساعة واحدة',
  endLater: 'تأخير الانتهاء ساعة واحدة',
  endEarlier: 'تقديم الانتهاء ساعة واحدة',
  remindEvery: 'ذكّرني كل · دقيقة',
  lunchMuted: 'الغداء صامت · 12–13',
  muteLunch: 'صمت الغداء · 12–13',
  scheduleNote:
    'يأتي أول تذكير بعد فاصل واحد من بدء العمل. ساعة الانتهاء هادئة. افتح التطبيق أسبوعيًا وبعد السفر لتجديد ما يصل إلى 48 تنبيهًا قادمًا.',
  comingUp: 'القادم',
  noUpcoming: 'اختر يومًا وحدد فترة عمل أطول.',
  tapsOn: 'النقرات مفعّلة',
  tapsOff: 'النقرات متوقفة',
  tapsOnSpoken: 'النقرات اللمسية اللطيفة بين الحركات مفعّلة',
  tapsOffSpoken: 'النقرات اللمسية اللطيفة بين الحركات متوقفة',
  saveSchedule: 'حفظ الجدول',
  updatingReminders: 'جارٍ تحديث التذكيرات…',
  onThisDevice: 'على هذا الجهاز',
  storedNote: 'لا يُحفظ على هذا الجهاز سوى إعداداتك وآخر 500 وقت إكمال. لا حاجة إلى حساب.',
  statsNote:
    ' تُرسل إحصاءات استخدام مجهولة الهوية (مرات فتح التطبيق، ومدة الجلسة، وعدد استخدام الميزات) إلى خادمنا، وهي مفعّلة إلى أن توقفها أدناه.',
  privacyPolicy: 'سياسة الخصوصية',
  privacyPolicySpoken: 'يفتح سياسة خصوصية DeskBreak في المتصفح',
  couldNotOpenPrivacy: 'تعذر فتح سياسة الخصوصية.',
  shareHistory: 'مشاركة السجل',
  shareHistorySpoken: 'يشارك أوقات الإكمال كنص CSV',
  couldNotShare: 'تعذرت مشاركة السجل.',
  clearHistory: 'مسح السجل',
  clearTitle: 'هل تريد مسح سجل الاستراحات؟',
  clearMessage: (n) =>
    `سيُزال من هذا الجهاز ما يلي من أوقات الاستراحة المحفوظة: ${plural(n, {
      zero: 'وقت',
      one: 'وقت واحد',
      two: 'وقتان',
      few: 'أوقات',
      many: 'وقتًا',
      other: 'وقت',
    })}. ستبقى الإعدادات.`,
  clearConfirm: 'مسح',
  undoClear: 'تراجع عن المسح',
  undoClearSpoken: 'يعيد سجل الاستراحات الذي مسحته للتو',
  historyCleared: 'مُسح السجل.',

  channelName: 'استراحات مكتبية هادئة',
  notificationTitle: 'لحظة بعيدًا عن الشاشة',
  notificationBody: 'هل أنت مستعد لاستراحة وأنت جالس؟ افتح DeskBreak متى ناسبك.',
};

export default s;
