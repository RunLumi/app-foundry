import type { Strings } from '../types.ts';

const breaks = (n: number): string => (n === 1 ? 'הפסקה אחת' : `${n} הפסקות`);
const seconds = (n: number): string => (n === 1 ? 'שנייה אחת' : `${n} שניות`);

// Plural imperative keeps the wording gender-neutral.
const s: Strings = {
  areas: ['צוואר', 'כתפיים', 'ידיים', 'עיניים', 'גב', 'קרסוליים'],
  moves: [
    {
      title: 'סיבוב עדין',
      detail: 'שמרו על כתפיים נמוכות. סובבו מעט את הראש שמאלה, חזרו למרכז, ואז נסו ימינה.',
    },
    {
      title: 'אוזן אל הכתף',
      detail:
        'שבו זקוף. תנו לאוזן אחת להתקרב אל הכתף שמתחתיה, חזרו למרכז והחליפו צד. שמרו על שתי הכתפיים נמוכות.',
    },
    {
      title: 'פתיחת החזה',
      detail: 'שבו זקוף, הידיים רפויות. הביאו בעדינות את הכתפיים אחורה ולמטה, ואז שחררו.',
    },
    {
      title: 'גלגולי כתפיים איטיים',
      detail:
        'הרימו את הכתפיים לכיוון האוזניים, גלגלו אותן לאחור ותנו להן לרדת. שמרו על עיגולים קטנים וחלקים.',
    },
    {
      title: 'פתיחת כפות הידיים',
      detail: 'הרפו את פרקי הידיים. פתחו את האצבעות לאט, ואז תנו להן להתכופף שוב ברפיון.',
    },
    {
      title: 'היפוך כפות',
      detail:
        'הניחו את האמות על הירכיים. הפכו לאט את כפות הידיים כלפי מעלה ואז כלפי מטה. שמרו על פרקי ידיים רכים.',
    },
    {
      title: 'מבט למרחק',
      detail: 'הביטו מעבר למסך אל משהו רחוק. מצמצו באופן טבעי. המשיכו להביט עד ההנחיה הבאה.',
    },
    {
      title: 'ציור עיגול איטי',
      detail: 'שמרו על הראש במקום. ציירו בעיניים עיגול רחב ואיטי, מצמצו, ואז ציירו לכיוון השני.',
    },
    {
      title: 'סיבוב על הכיסא',
      detail:
        'שלבו ידיים ברפיון. השאירו את האגן במקום וסובבו מעט את פלג הגוף העליון לכל צד, עם חזרה למרכז.',
    },
    {
      title: 'הושטה לצד',
      detail:
        'הרימו יד אחת והושיטו אותה בעדינות למעלה ולצד. שני צידי האגן נשארים על המושב. הורידו והחליפו צד.',
    },
    {
      title: 'מתיחה וכיפוף',
      detail:
        'אחזו במושב. יישרו מעט רגל אחת, הפנו את האצבעות קדימה ואז משכו אותן חזרה. החליפו רגל.',
    },
    {
      title: 'הרמת עקבים ואצבעות',
      detail:
        'כפות הרגליים שטוחות מתחת לברכיים. הרימו את שני העקבים, הורידו, ואז הרימו את אצבעות הרגליים. לאט.',
    },
  ],
  cues: {
    'Turn left': 'סובבו שמאלה',
    'Turn right': 'סובבו ימינה',
    'Tilt left': 'הטו שמאלה',
    'Tilt right': 'הטו ימינה',
    'Reach left': 'הושיטו שמאלה',
    'Reach right': 'הושיטו ימינה',
    Hold: 'החזיקו',
    'Back to center': 'חזרה למרכז',
    'Back and down': 'אחורה ולמטה',
    Release: 'שחררו',
    Rest: 'מנוחה',
    Lift: 'הרימו',
    'Roll back': 'גלגלו לאחור',
    'Let them drop': 'תנו לרדת',
    Settle: 'התמקמו',
    'Open wide': 'פתחו לרווחה',
    'Curl loosely': 'כופפו ברפיון',
    'Palms up': 'כפות למעלה',
    'Palms down': 'כפות למטה',
    'Look far away': 'הביטו למרחק',
    Blink: 'מצמצו',
    'Circle slowly': 'עיגול איטי',
    'Circle back': 'עיגול הפוך',
    'Lower the arm': 'הורידו את היד',
    'Point your toes': 'אצבעות קדימה',
    'Draw them back': 'משכו אותן חזרה',
    'Switch feet': 'החליפו רגל',
    'Heels up': 'עקבים למעלה',
    Lower: 'הורידו',
    'Toes up': 'אצבעות למעלה',
  },

  reminders: 'תזכורות',
  cancel: 'ביטול',
  home: 'בית',

  temporaryMode: 'מצב זמני. שמירה ותזכורות אינן זמינות.',
  storageUnavailable: 'השינויים זמניים. האחסון במכשיר אינו זמין.',
  checkNotifications: 'בדקו את הגדרות ההתראות.',
  remindersBlocked: 'התזכורות חסומות. אפשרו התראות בהגדרות המערכת או שמרו כשהתזכורות כבויות.',
  checkSystemNotifications: 'בדקו את הגדרות ההתראות של המערכת ונסו שוב.',
  allowOrTurnOff: 'אפשרו התראות בהגדרות המערכת, או כבו את התזכורות.',
  couldNotSchedule: 'לא ניתן היה לתזמן תזכורות. נסו שוב.',
  systemSettings: 'הגדרות מערכת',

  updatingSchedule: 'מעדכן את לוח הזמנים…',
  scheduleUnconfirmed: 'לוח הזמנים לא אושר',
  remindersOff: 'תזכורות כבויות',
  nextBreak: (when) => `ההפסקה הבאה · ${when}`,
  noBreaksInWindow: 'אין הפסקות בטווח הזה',

  breakReady: 'הגיע זמן ההפסקה הבאה.',
  breaksTodayMicro: (n) => `${breaks(n)} היום`,
  takeABreather: 'קחו רגע לנשום.',
  movesCount: (n) => `${n} × 30 שנ׳`,
  sec30: '30 שנ׳',
  min1: 'דקה 1',
  min3: '3 דק׳',
  startBreak: 'התחלת הפסקה',
  startBreakSpoken: 'מתחיל הפסקה מודרכת בישיבה',
  safetyHome: 'השתמשו בכיסא יציב ללא גלגלים. זוזו בעדינות ועצרו אם אתם מרגישים כאב או סחרחורת.',
  startWith: 'להתחיל עם',
  rotate: 'לסירוגין',
  quietUntil: (when) => `שקט עד ${when}`,
  meetingComingUp: 'יש פגישה בקרוב?',
  resumeSchedule: 'חידוש התזמון',
  pauseMinutes: (m) => `השהיה ${m} דק׳`,
  pauseMinutesSpoken: (m) => `השהיית התזכורות ל-${m} דקות`,
  doneForToday: 'סיימתי להיום',
  setWorkHours: 'קביעת שעות עבודה',
  browseGuides: 'עיון במדריכים',
  browseGuidesSpoken: 'מציג את כל שתים-עשרה התנועות בישיבה',
  browserTrial: 'גרסת ניסיון בדפדפן · תזכורות מופיעות רק כשהדף פתוח וגלוי.',

  seatedGuides: 'מדריכים בישיבה',
  guidesIntro:
    'כפות הרגליים נתמכות. נשמו כרגיל והישארו בטווח נוח. בצעו רק תנועות שמרגישות נוחות. אם יש לכם מגבלות, התייעצו עם איש מקצוע רפואי.',
  chooseArea: (area) => `בחירת ${area}`,
  chooseAreaSpoken: (area) => `להתחיל הפסקות באזור: ${area}`,

  secondsLeft: (n) => `${n === 1 ? 'נותרה' : 'נותרו'} ${seconds(n)} בתנועה הזו`,
  sec: 'שנ׳',
  paused: 'מושהה',
  now: 'עכשיו',
  restWhenYouLike: 'נוחו מתי שתרצו',
  nextMove: (title) => `הבא · ${title}`,
  lastMovement: 'תנועה אחרונה',
  resume: 'המשך',
  pause: 'השהיה',
  swapMove: 'החלפת תנועה',
  endEarly: 'סיום מוקדם',
  stopIfUncomfortable: 'עצרו אם לא נוח. נוחו מתי שתרצו.',
  moveOf: (n, total) => `תנועה ${n} מתוך ${total}`,
  moveAnnouncement: (n, total, title) => `תנועה ${n} מתוך ${total}: ${title}`,

  breakComplete: 'ההפסקה הושלמה.',
  breaksTodayCount: (n) => (n === 1 ? 'הפסקה היום' : 'הפסקות היום'),
  done: 'סיום',
  doneSpoken: 'חוזר למסך הבית',

  lastSevenDays: 'שבעת הימים האחרונים',
  daysWithABreak: (n) => (n === 1 ? 'יום 1 עם הפסקה' : `${n} ימים עם הפסקה`),
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'יום העבודה שלכם',
  settingsIntroWeb: 'גרסת ניסיון בדפדפן. השאירו את הלשונית גלויה כדי לקבל תזכורות בדף.',
  settingsIntro:
    'תזכורות מקומיות ושקטות. ללא גישה ליומן. נבקש הרשאה להתראות רק כשתשמרו עם תזכורות פעילות.',
  remindersOn: 'תזכורות פעילות',
  off: 'כבוי',
  workDays: 'ימי עבודה',
  from: (time) => `מ-${time}`,
  until: (time) => `עד ${time}`,
  later: 'מאוחר יותר',
  earlier: 'מוקדם יותר',
  startLater: 'להתחיל שעה מאוחר יותר',
  startEarlier: 'להתחיל שעה מוקדם יותר',
  endLater: 'לסיים שעה מאוחר יותר',
  endEarlier: 'לסיים שעה מוקדם יותר',
  remindEvery: 'תזכורת כל · דקות',
  lunchMuted: 'צהריים בשקט · 12–13',
  muteLunch: 'השתקת צהריים · 12–13',
  scheduleNote:
    'התזכורת הראשונה מגיעה מרווח אחד אחרי תחילת העבודה. שעת הסיום שקטה. פתחו את האפליקציה פעם בשבוע ואחרי נסיעה כדי לרענן עד 48 התראות קרובות.',
  comingUp: 'בקרוב',
  noUpcoming: 'בחרו יום והגדירו טווח עבודה ארוך יותר.',
  tapsOn: 'נקישות פעילות',
  tapsOff: 'נקישות כבויות',
  tapsOnSpoken: 'נקישות רטט עדינות בין תנועות פעילות',
  tapsOffSpoken: 'נקישות רטט עדינות בין תנועות כבויות',
  saveSchedule: 'שמירת התזמון',
  updatingReminders: 'מעדכן תזכורות…',
  onThisDevice: 'במכשיר הזה',
  storedNote: 'במכשיר הזה נשמרים רק ההגדרות ו-500 זמני ההשלמה האחרונים. בלי חשבון.',
  statsNote:
    ' נתוני שימוש אנונימיים (פתיחות האפליקציה, משך השימוש, ספירת שימוש בתכונות) נשלחים לשרת שלנו, והאיסוף פעיל עד שתכבו אותו למטה.',
  privacyPolicy: 'מדיניות פרטיות',
  privacyPolicySpoken: 'פותח את מדיניות הפרטיות של DeskBreak בדפדפן',
  couldNotOpenPrivacy: 'לא ניתן היה לפתוח את מדיניות הפרטיות.',
  shareHistory: 'שיתוף היסטוריה',
  shareHistorySpoken: 'משתף את זמני ההשלמה כטקסט CSV',
  couldNotShare: 'לא ניתן היה לשתף את ההיסטוריה.',
  clearHistory: 'ניקוי היסטוריה',
  clearTitle: 'לנקות את היסטוריית ההפסקות?',
  clearMessage: (n) =>
    `הפעולה תסיר ${n === 1 ? 'זמן הפסקה שמור אחד' : `${n} זמני הפסקה שמורים`} מהמכשיר הזה. ההגדרות יישארו.`,
  clearConfirm: 'ניקוי',
  undoClear: 'ביטול הניקוי',
  undoClearSpoken: 'מחזיר את היסטוריית ההפסקות שניקיתם הרגע',
  historyCleared: 'ההיסטוריה נוקתה.',

  channelName: 'הפסקות שקטות ליד השולחן',
  notificationTitle: 'רגע הרחק מהמסך',
  notificationBody: 'בא לכם הפסקה בישיבה? פתחו את DeskBreak כשנוח לכם.',
};

export default s;
