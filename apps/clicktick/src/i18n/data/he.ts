import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'גיבוי',
  backupHint: 'כל המונים וההיסטוריה בקובץ אחד שנשאר אצלך.',
  restore: 'שחזור',
  restoreHint: 'החלפת מה שיש כאן בקובץ גיבוי.',
  restoreTitle: (counters, sessions) =>
    `לשחזר ${counters} ${counters === 1 ? 'מונה' : 'מונים'} ו־${sessions} ${sessions === 1 ? 'מפגש' : 'מפגשים'}?`,
  restoreMessage: 'כל מה שנמצא כעת בטלפון הזה יוחלף. עותק שלו יישמר בטלפון.',
  restoreConfirm: 'החלפה',
  restoreBad: 'הקובץ הזה אינו גיבוי של Clicktick, או שהוא פגום. שום דבר לא השתנה.',
  restoreDone: 'הגיבוי שוחזר.',
};

export default d;
