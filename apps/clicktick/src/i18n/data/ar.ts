import type { DataStrings } from '../dataTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ar');

const countersText = (n: number): string => {
  switch (plural.select(n)) {
    case 'zero':
      return `${n} عدّاد`;
    case 'one':
      return `${n} عدّاد`;
    case 'two':
      return `${n} عدّادَين`;
    case 'few':
      return `${n} عدّادات`;
    case 'many':
      return `${n} عدّادًا`;
    default:
      return `${n} عدّاد`;
  }
};

const sessionsText = (n: number): string => {
  switch (plural.select(n)) {
    case 'zero':
      return `${n} جلسة`;
    case 'one':
      return `${n} جلسة`;
    case 'two':
      return `${n} جلستين`;
    case 'few':
      return `${n} جلسات`;
    case 'many':
      return `${n} جلسة`;
    default:
      return `${n} جلسة`;
  }
};

const d: DataStrings = {
  backup: 'نسخ احتياطي',
  backupHint: 'كل العدّادات والسجل في ملف واحد تحتفظ به.',
  restore: 'استعادة',
  restoreHint: 'استبدل ما هو موجود هنا بملف نسخة احتياطية.',
  restoreTitle: (counters, sessions) =>
    `استعادة ${countersText(counters)} و${sessionsText(sessions)}؟`,
  restoreMessage: 'سيُستبدل كل ما في هذا الهاتف الآن. وستبقى نسخة منه محفوظة على الهاتف.',
  restoreConfirm: 'استبدال',
  restoreBad: 'هذا الملف ليس نسخة احتياطية من Clicktick، أو أنه تالف. لم يتغير شيء.',
  restoreDone: 'تمت استعادة النسخة الاحتياطية.',
};

export default d;
