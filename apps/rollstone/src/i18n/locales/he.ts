import type { Strings } from '../types.ts';

const rollCount = (n: number) => (n === 1 ? 'הטלה אחת' : `${n} הטלות`);
const savedCount = (n: number) => (n === 1 ? 'הטלה שמורה אחת' : `${n} הטלות שמורות`);
/** Left-to-right isolate, so a range keeps its order inside right-to-left text. */
const ltr = (text: string) => `\u2066${text}\u2069`;

const s: Strings = {
  trayTitle: 'קוביות',
  roll: 'הטלה',
  rollSpoken: (dice) => `הטלת ${dice}`,
  chipSpoken: (die, count) => (count === 0 ? `${die}, אין במגש` : `${die}, ${count} במגש`),
  chipHint: 'מוסיף קובייה. אפשר להוריד אחת דרך הפעולות.',
  takeOne: (die) => `להוריד ${die} אחת`,
  modifier: 'בונוס',
  lessModifier: 'להקטין בונוס',
  moreModifier: 'להגדיל בונוס',
  modeNormal: 'רגיל',
  modeAdvantage: 'יתרון',
  modeDisadvantage: 'חיסרון',
  clearTray: 'לרוקן את המגש',
  typeDice: 'להקליד קוביות',
  emptyTray: 'הקישו על קובייה כדי להניח אותה במגש',
  rangeLine: (min, max, mean) =>
    mean === null ? `טווח ${ltr(`${min}–${max}`)}` : `טווח ${ltr(`${min}–${max}`)} · ממוצע ${mean}`,
  resultSpoken: (total, dice) => `סך הכול ${total}. ${dice}.`,
  faceSpoken: (face, kept) => (kept ? face : `${face}, נפסלה`),
  dropped: 'נפסלה',
  crit: '20 טבעי',
  fumble: '1 טבעי',
  lastRollHint: 'מוכן',

  saved: 'הטלות שמורות',
  saveTray: 'לשמור הטלה',
  savedEmpty: 'שמרו הטלה שאתם עושים הרבה, כמו מכת חרב.',
  presetSpoken: (name, dice) => `${name}, ${dice}. מטיל מיד.`,
  presetHint: 'הקשה כפולה להטלה. פעולות לעריכה.',
  editPreset: 'עריכת הטלה שמורה',
  newPreset: 'שמירת הטלה',

  name: 'שם',
  namePlaceholder: 'מכת חרב',
  dice: 'קוביות',
  dicePlaceholder: '1d8+3',
  useDice: 'להשתמש בקוביות',
  parseError: {
    empty: 'הקלידו קוביות, למשל 2d6.',
    syntax: 'זה לא סימון קוביות. נסו 2d6+3.',
    sides: 'לקובייה יש בין 2 ל־1000 פאות.',
    count: 'עד 100 קוביות בהטלה אחת.',
    keep: 'שמרו לפחות קובייה אחת, ולא יותר ממה שמטילים.',
    flat: 'מספרים עד 1000.',
    terms: 'עד 12 חלקים בהטלה אחת.',
    long: 'זה ארוך מדי להטלה אחת.',
  },
  notationHelp: 'למשל 2d6+3, d20, 4d6kh3 (שומרים את 3 הגבוהות), 2d20kl1.',
  save: 'שמירה',
  cancel: 'ביטול',
  deletePreset: 'מחיקה',
  deleteTitle: (name) => `למחוק את ${name}?`,
  deleteMessage: 'ההטלה השמורה תימחק. הטלות קודמות נשארות בהיסטוריה.',
  full: 'יש לכם 100 הטלות שמורות. מחקו אחת כדי לשמור חדשה.',

  history: 'היסטוריה',
  historyEmptyTitle: 'עדיין אין הטלות',
  historyEmptyHint: 'כל הטלה נרשמת כאן, החדשה ביותר למעלה.',
  rollRow: (when, name, dice, total) => `${when}. ${name === null ? '' : `${name}, `}${dice}. סך הכול ${total}.`,
  shareCsv: 'שיתוף CSV',
  clearHistory: 'ניקוי',
  clearTitle: (rolls) => `למחוק ${rollCount(rolls)}?`,
  clearMessage: 'ההיסטוריה תתרוקן. ההטלות השמורות נשארות.',
  rollAgain: 'להטיל שוב',

  settingsTitle: 'הגדרות',
  openSettings: 'הגדרות',
  rolling: 'הטלה',
  haptics: 'רטט בהטלה',
  hapticsHint: 'רטט קצר כשהקוביות נוחתות.',
  data: 'הנתונים שלכם',
  exportAll: 'לייצא הכול',
  exportHint: 'כל ההטלות בקובץ CSV לגיליון אלקטרוני.',
  backup: 'לגבות',
  backupHint: 'הטלות שמורות והיסטוריה בקובץ אחד שנשאר אצלכם.',
  restore: 'לשחזר',
  restoreHint: 'החלפת התוכן הנוכחי בקובץ גיבוי.',
  restoreTitle: (presets, rolls) => `לשחזר ${savedCount(presets)} ועוד ${rollCount(rolls)} מההיסטוריה?`,
  restoreMessage: 'כל מה שיש באפליקציה כעת יוחלף. עותק שלו נשמר בטלפון.',
  restoreConfirm: 'להחליף',
  restoreBad: 'הקובץ אינו גיבוי של Rollstone, או שהוא פגום. שום דבר לא השתנה.',
  restoreDone: 'הגיבוי שוחזר.',
  backupNever: 'עדיין אין קובץ גיבוי',
  backupAge: (days) =>
    days === 0
      ? 'קובץ הגיבוי נוצר היום'
      : days === 1
        ? 'קובץ הגיבוי נוצר אתמול'
        : days === 2
          ? 'קובץ הגיבוי נוצר לפני יומיים'
          : `קובץ הגיבוי נוצר לפני ${days} ימים`,
  about: 'אודות',
  privacy: 'פרטיות',
  support: 'תמיכה',
  terms: 'תנאי שימוש',
  footer: 'קוביות הוגנות ממקור האקראיות המאובטח של הטלפון. בלי פרסומות ובלי חשבון.',
  unreadable: 'לא ניתן היה לקרוא את הנתונים השמורים. הם נשמרו בצד ושום דבר לא נכתב עליהם.',
  shareFailed: 'לא ניתן היה לשתף את הקובץ.',
  back: 'חזרה',

  csv: { time: 'זמן', name: 'שם', dice: 'קוביות', faces: 'תוצאות', total: 'סך הכול' },

  offerTitle: 'תזכורת לפני ערב משחק?',
  offerBody: 'רק על ההטלות שלכם, לכל היותר פעם בכמה ימים. אפשר לכבות בהגדרות.',
  offerYes: 'תזכירו לי',
  offerNo: 'לא עכשיו',
  nudgesSection: 'תזכורות',
  turnOn: 'להפעיל',
  kind: { rhythm: 'ערב משחק', recap: 'המשחק האחרון', preset: 'שמורות שלא הוטלו' },
  kindHint: {
    rhythm: 'ביום בשבוע שבו אתם מטילים בדרך כלל.',
    recap: 'כמה ימים אחרי משחק עם 20 טבעי.',
    preset: 'הטלה שמורה שעוד לא הטלתם.',
  },
  hour: 'שעה ביום',
  hours: { 9: 'בוקר', 13: 'צהריים', 18: 'ערב' },
  lines: {
    rhythm: [
      ['שוב {day}', 'מתוך חמשת השבועות האחרונים, הקוביות יצאו ב{day} כך וכך פעמים: {count}. הן מוכנות.'],
      ['בדיקת שולחן', 'היום {day}. מישהו בשולחן שלכם כבר מחפש עיפרון.'],
      ['הקוביות חמות', '{day}, כרגיל. תביאו את המזל שחסכתם כל השבוע.'],
      ['לפני המשחק', 'הרגל של {day}, שבועות ברצף: {count}. המגש נשאר איפה שהשארתם.'],
      ['הערב של {day}', 'נשנושים, דפי דמות, קוביות. אחד מהם כבר בכיס שלכם.'],
      ['מפקד נוכחות', 'בכל {day} לאחרונה היו קוביות. גם הפעם אפשר.'],
    ],
    recap: [
      ['20 טבעי: {crits}', 'המשחק של {day}: 20 טבעי יצא {crits} פעמים, מספר הטלות: {rolls}. הקוביות זוכרות.'],
      ['בעניין {day}', 'הסכום הטוב ביותר {best}, ו־20 טבעי: {crits}. ספרו לשולחן שתכננתם את זה.'],
      ['עוד מדברים על זה', '{day}: הטלות: {rolls}, 20 טבעי: {crits}. אף אחד לא שכח.'],
      ['מזל מתועד', 'ההיסטוריה עדיין מראה את {day}: 20 טבעי: {crits}, שיא {best}.'],
      ['עשרים נקי', 'ספירת ה־20 הטבעי של {day}: {crits}. ההיסטוריה שמרה את ההוכחות.'],
      ['הקוביות של {day}', 'הטלות: {rolls}, שיא: {best}, 20 טבעי: {crits}. אותן קוביות בפעם הבאה.'],
    ],
    preset: [
      ['{name} מחכה', 'שמרתם {dice} ומעולם לא הטלתם. הקשה אחת כשזה יהיה חשוב.'],
      ['נשמר, לא הוטל', '{name} ({dice}) עדיין על המדף. ההטלה הראשונה שלכם.'],
      ['מתי שתרצו', '{name} במרחק הקשה: {dice}, עוד באריזה.'],
      ['טרם הוטל', '{name} עוד לא פגש את השולחן. {dice}, כשיגיע הרגע.'],
      ['שמורה שקטה', '{dice} עבור {name}, שמור ועדיין מחכה להטלה ראשונה.'],
      ['בכוננות', '{name}: {dice}. שמרתם את זה מסיבה טובה. אולי הערב.'],
    ],
  },
};

export default s;
