import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const rules = pluralRules('ar');

type Forms = { zero: string; one: string; two: string; few: string; many: string; other: string };
const pick = (n: number, forms: Forms) => forms[rules.select(n)];

const inTray = (n: number) =>
  pick(n, { zero: 'لا شيء', one: 'حجر واحد', two: 'حجران', few: `${n} أحجار`, many: `${n} حجرًا`, other: `${n} حجر` });
const rollsCount = (n: number) =>
  pick(n, { zero: `${n} رمية`, one: 'رمية واحدة', two: 'رميتين', few: `${n} رميات`, many: `${n} رمية`, other: `${n} رمية` });
const savedCount = (n: number) =>
  pick(n, {
    zero: `${n} رمية محفوظة`,
    one: 'رمية محفوظة واحدة',
    two: 'رميتين محفوظتين',
    few: `${n} رميات محفوظة`,
    many: `${n} رمية محفوظة`,
    other: `${n} رمية محفوظة`,
  });
const daysCount = (n: number) =>
  pick(n, { zero: `${n} يوم`, one: 'يوم واحد', two: 'يومين', few: `${n} أيام`, many: `${n} يومًا`, other: `${n} يوم` });

const s: Strings = {
  trayTitle: 'النرد',
  roll: 'ارمِ',
  rollSpoken: (dice) => `ارمِ ${dice}`,
  chipSpoken: (die, count) => `${die}، ${inTray(count)} في الصينية`,
  chipHint: 'يضيف حجرًا. استخدم الإجراءات لإزالة واحد.',
  takeOne: (die) => `أزل ${die} واحدًا`,
  modifier: 'المُعدِّل',
  lessModifier: 'اخفض المُعدِّل',
  moreModifier: 'ارفع المُعدِّل',
  modeNormal: 'عادي',
  modeAdvantage: 'أفضلية',
  modeDisadvantage: 'إعاقة',
  clearTray: 'أفرغ الصينية',
  typeDice: 'اكتب النرد',
  emptyTray: 'المس حجر نرد لتضعه في الصينية',
  rangeLine: (min, max, mean) => (mean === null ? `المدى ${min}–${max}` : `المدى ${min}–${max} · المتوسط ${mean}`),
  resultSpoken: (total, dice) => `المجموع ${total}. ${dice}.`,
  faceSpoken: (face, kept) => (kept ? face : `${face}، مُستبعَد`),
  dropped: 'مُستبعَد',
  crit: '20 طبيعية',
  fumble: '1 طبيعي',
  lastRollHint: 'جاهز',

  saved: 'الرميات المحفوظة',
  saveTray: 'احفظ الرمية',
  savedEmpty: 'احفظ رمية تكررها كثيرًا، مثل ضربة السيف.',
  presetSpoken: (name, dice) => `${name}، ${dice}. يرمي الآن.`,
  presetHint: 'انقر مرتين للرمي. للتعديل استخدم الإجراءات.',
  editPreset: 'تعديل الرمية المحفوظة',
  newPreset: 'حفظ الرمية',

  name: 'الاسم',
  namePlaceholder: 'ضربة السيف',
  dice: 'النرد',
  dicePlaceholder: '1d8+3',
  useDice: 'استخدم النرد',
  parseError: {
    empty: 'اكتب نردًا، مثل 2d6.',
    syntax: 'هذه ليست صيغة نرد. جرّب 2d6+3.',
    sides: 'لحجر النرد من 2 إلى 1000 وجه.',
    count: 'حتى 100 حجر في الرمية الواحدة.',
    keep: 'احتفظ بحجر واحد على الأقل، وليس أكثر مما ترمي.',
    flat: 'الأعداد حتى 1000.',
    terms: 'حتى 12 جزءًا في الرمية الواحدة.',
    long: 'هذا أطول من أن يكون رمية واحدة.',
  },
  notationHelp: 'مثل 2d6+3 و d20 و 4d6kh3 (أعلى 3) و 2d20kl1.',
  save: 'احفظ',
  cancel: 'إلغاء',
  deletePreset: 'احذف',
  deleteTitle: (name) => `حذف ${name}؟`,
  deleteMessage: 'تُحذف الرمية المحفوظة. تبقى الرميات السابقة في السجل.',
  full: 'لديك 100 رمية محفوظة. احذف واحدة لتحفظ غيرها.',

  history: 'السجل',
  historyEmptyTitle: 'لا رميات بعد',
  historyEmptyHint: 'كل رمية تظهر هنا، الأحدث أولًا.',
  rollRow: (when, name, dice, total) => `${when}. ${name === null ? '' : `${name}، `}${dice}. المجموع ${total}.`,
  shareCsv: 'شارك CSV',
  clearHistory: 'امسح',
  clearTitle: (rolls) => `مسح ${rollsCount(rolls)}؟`,
  clearMessage: 'يُفرَّغ السجل. تبقى الرميات المحفوظة.',
  rollAgain: 'ارمِ هذه مجددًا',

  settingsTitle: 'الإعدادات',
  openSettings: 'الإعدادات',
  rolling: 'الرمي',
  haptics: 'نقرة الرمي',
  hapticsHint: 'اهتزاز قصير عندما يستقر النرد.',
  data: 'بياناتك',
  exportAll: 'صدّر الكل',
  exportHint: 'كل الرميات في ملف CSV لجداول البيانات.',
  backup: 'انسخ احتياطيًا',
  backupHint: 'الرميات المحفوظة والسجل في ملف واحد تحتفظ به.',
  restore: 'استعِد',
  restoreHint: 'استبدل ما هنا بملف نسخة احتياطية.',
  restoreTitle: (presets, rolls) => `استعادة ${savedCount(presets)}، مع ${rollsCount(rolls)} من السجل؟`,
  restoreMessage: 'سيُستبدل كل ما في التطبيق الآن. تبقى نسخة منه على الهاتف.',
  restoreConfirm: 'استبدل',
  restoreBad: 'هذا الملف ليس نسخة احتياطية من Rollstone، أو أنه تالف. لم يتغير شيء.',
  restoreDone: 'استُعيدت النسخة الاحتياطية.',
  backupNever: 'لا ملف نسخة احتياطية بعد',
  backupAge: (days) =>
    days === 0 ? 'أُنشئ ملف النسخة اليوم' : days === 1 ? 'أُنشئ ملف النسخة أمس' : `أُنشئ ملف النسخة قبل ${daysCount(days)}`,
  about: 'حول',
  privacy: 'الخصوصية',
  support: 'الدعم',
  terms: 'شروط الاستخدام',
  footer: 'نرد عادل من مصدر العشوائية الآمن في هاتفك. بلا إعلانات ولا حساب.',
  unreadable: 'تعذّرت قراءة البيانات المحفوظة. وُضعت جانبًا ولم يُكتب شيء فوقها.',
  shareFailed: 'تعذّرت مشاركة الملف.',
  back: 'رجوع',

  csv: { time: 'الوقت', name: 'الاسم', dice: 'النرد', faces: 'الأوجه', total: 'المجموع' },

  offerTitle: 'تذكير قبل ليلة اللعب؟',
  offerBody: 'عن رمياتك فقط، وبفاصل أيام على الأقل. يمكن إيقافه من الإعدادات.',
  offerYes: 'ذكّرني',
  offerNo: 'ليس الآن',
  nudgesSection: 'التذكيرات',
  turnOn: 'فعّل',
  kind: { rhythm: 'ليلة اللعب', recap: 'الجلسة الأخيرة', preset: 'رميات لم تُجرَّب' },
  kindHint: {
    rhythm: 'في اليوم الذي ترمي فيه عادةً.',
    recap: 'بعد أيام من جلسة ظهرت فيها 20 طبيعية.',
    preset: 'رمية حفظتها ولم ترمِها قط.',
  },
  hour: 'وقت التذكير',
  hours: { 9: 'صباحًا', 13: 'ظهرًا', 18: 'مساءً' },
  lines: {
    rhythm: [
      ['{day} من جديد', 'خرج نردك في {count} من آخر خمسة أيام {day}. وهو جاهز.'],
      ['تفقّد الطاولة', 'اليوم {day}. أحدهم على طاولتك بدأ يبحث عن قلم رصاص.'],
      ['النرد دافئ', 'إنه {day} كالعادة. أحضر الحظ الذي ادّخرته طوال الأسبوع.'],
      ['قبل الجلسة', 'عادة يوم {day}، وعدد الأسابيع: {count}. الصينية حيث تركتها.'],
      ['ليلة {day}', 'مقرمشات، أوراق شخصيات، نرد. واحد منها في جيبك الآن.'],
      ['نداء الأسماء', 'كل {day} مؤخرًا كان فيه نرد. وهذا يمكنه ذلك أيضًا.'],
    ],
    recap: [
      ['حصيلة العشرينات', 'جلسة {day}: 20 طبيعية بعدد {crits}، وعدد الرميات {rolls}. النرد لا ينسى.'],
      ['بخصوص تلك الجلسة', 'أفضل مجموع {best}، وعدد مرات 20 الطبيعية {crits}. قل للطاولة إنك خططت لذلك.'],
      ['ما زالوا يتحدثون', '{day}: الرميات {rolls}، والعشرينات الطبيعية {crits}. لم ينسَ أحد.'],
      ['حظ موثّق', 'السجل ما زال يذكر {day}: 20 طبيعية بعدد {crits}، وأفضل مجموع {best}.'],
      ['عشرون نظيفة', 'عدد المرات يوم {day}: {crits}. والسجل يحتفظ بالإيصالات.'],
      ['نرد {day}', 'الرميات {rolls}، أفضل مجموع {best}، والعشرينات الطبيعية {crits}. النرد نفسه في المرة القادمة.'],
    ],
    preset: [
      ['{name} في الانتظار', 'حفظت {dice} ولم ترمِها قط. لمسة واحدة حين يحين الجد.'],
      ['محفوظة لا مرمية', '{name} ({dice}) ما زالت على الرف. رميتها الأولى لك.'],
      ['جاهزة متى شئت', '{name} على بعد لمسة: {dice}، لم تُمس.'],
      ['لم تُرمَ بعد', '{name} لم تلمس الطاولة قط. {dice}، متى حانت اللحظة.'],
      ['حفظ هادئ', '{dice} باسم {name}، محفوظة وتنتظر رميتها الأولى.'],
      ['على أهبة الاستعداد', '{name}: {dice}. حفظتها لسبب. ربما الليلة موعدها.'],
    ],
  },
};
export default s;
