import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `הוספת ${step} אל ${name}`,
  best: (count) => `שיא ${count}`,
  average: (count) => `ממוצע ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `המפגש האחרון (${sessions}). שיא ${best}, ממוצע ${average}.`
      : `${sessions} המפגשים האחרונים. שיא ${best}, ממוצע ${average}.`,
  backupNever: 'אין עדיין קובץ גיבוי',
  backupAge: (days) =>
    days === 0 ? 'קובץ הגיבוי נוצר היום' : days === 1 ? 'קובץ הגיבוי נוצר אתמול' : `קובץ הגיבוי נוצר לפני ${days} ימים`,
};

export default m;
