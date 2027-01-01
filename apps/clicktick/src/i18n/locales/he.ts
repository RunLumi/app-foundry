import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'פליז', signal: 'אדום', teal: 'טורקיז', cobalt: 'כחול', moss: 'ירוק', plum: 'סגול שזיף' },

  countersTitle: 'מונים',
  addCounter: 'הוספת מונה',
  defaultName: 'מונה',
  emptyTitle: 'לספור כל דבר',
  emptyHint: 'אנשים בכניסה, הקפות, חזרות, שורות. הקשה אחת לכל אחד.',
  openSettings: 'הגדרות',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} מתוך ${goal}`),
  openHint: 'פתיחת המונה.',
  goalShort: (goal) => `יעד ${goal}`,

  back: 'חזרה',
  plateHint: (step) => `הקשה בכל מקום מוסיפה ${step}. החלקה למעלה או למטה משנה את הספירה.`,
  minus: (step) => `הפחתה של ${step}`,
  undo: 'ביטול ההקשה האחרונה',
  edit: 'עריכת מונה',
  history: 'היסטוריה',
  reset: 'איפוס',
  resetHint: 'לחיצה ארוכה לאיפוס',
  savedToHistory: 'נשמר בהיסטוריה',
  undoReset: 'ביטול',
  goalReached: 'היעד הושג',
  pace: (perMinute) => `${perMinute} לדקה`,
  lastMinute: (n) => `${n} בדקה האחרונה`,
  sinceLast: (clock) => `הקשה אחרונה לפני ${clock}`,
  sessionTime: (clock) => `מפגש ${clock}`,
  notStarted: 'הקישו כדי להתחיל לספור',
  atLimit: 'זו הספירה הגבוהה ביותר.',

  editTitle: 'עריכת מונה',
  name: 'שם',
  step: 'צעד',
  stepSpoken: (n) => `צעד ${n}`,
  goal: 'יעד',
  noGoal: 'ללא יעד',
  goalValue: (n) => `יעד ${n}`,
  lessGoal: 'הקטנת היעד',
  moreGoal: 'הגדלת היעד',
  colorLabel: 'צבע',
  save: 'שמירה',
  cancel: 'ביטול',
  deleteCounter: 'מחיקה',
  deleteTitle: (name) => `למחוק את ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `הספירה שלו (${count}) תימחק לצמיתות.`
      : `הספירה שלו (${count}) ו-${sessions} ${sessions === 1 ? 'מפגש שמור' : 'מפגשים שמורים'} יימחקו לצמיתות.`,

  historyEmptyTitle: 'אין עדיין מפגשים',
  historyEmptyHint: 'איפוס של מונה שומר כאן את המפגש שלו.',
  sessionRow: (when, count, duration) => `${when} · ${count} תוך ${duration}`,
  shareCsv: 'שיתוף CSV',
  runningNow: 'בספירה כעת',

  settingsTitle: 'הגדרות',
  counting: 'ספירה',
  tapClick: 'רטט בהקשה',
  tapClickHint: 'רטט קל בכל ספירה.',
  keepAwake: 'השארת המסך דולק',
  keepAwakeHint: 'כל עוד מונה פתוח.',
  data: 'הנתונים שלך',
  exportAll: 'ייצוא הכול',
  exportHint: 'כל המפגשים בקובץ CSV לגיליון אלקטרוני.',
  about: 'אודות',
  privacy: 'פרטיות',
  support: 'תמיכה',
  terms: 'תנאי שימוש',
  footer: 'בלי פרסומות ובלי חשבון. פועל גם ללא אינטרנט.',
  unreadable: 'לא ניתן היה לקרוא את הנתונים השמורים. הם נשמרו בצד ולא נכתב עליהם דבר.',
  shareFailed: 'לא ניתן היה לשתף את הקובץ.',

  csv: {
    counter: 'מונה', started: 'התחלה', ended: 'סיום', count: 'ספירה', taps: 'הקשות', perMinute: 'לדקה',
    status: 'מצב', running: 'פעיל', filed: 'נשמר',
  },
};

export default s;
