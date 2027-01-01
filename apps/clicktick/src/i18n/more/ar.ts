import type { MoreStrings } from '../moreTypes.ts';
import { pluralRules } from '../plural.ts';

const plural = pluralRules('ar');

const lastSessions = (n: number): string => {
  switch (plural.select(n)) {
    case 'one':
      return `آخر جلسة (${n})`;
    case 'two':
      return `آخر جلستين (${n})`;
    case 'few':
      return `آخر ${n} جلسات`;
    default:
      return `آخر ${n} جلسة`;
  }
};

const daysAgo = (n: number): string => {
  switch (plural.select(n)) {
    case 'two':
      return `منذ يومين (${n})`;
    case 'few':
      return `منذ ${n} أيام`;
    case 'many':
      return `منذ ${n} يومًا`;
    default:
      return `منذ ${n} يوم`;
  }
};

const m: MoreStrings = {
  quickAdd: (step, name) => `إضافة ${step} إلى ${name}`,
  best: (count) => `الأفضل ${count}`,
  average: (count) => `المتوسط ${count}`,
  chartSpoken: (sessions, best, average) => `${lastSessions(sessions)}. الأفضل ${best}، المتوسط ${average}.`,
  backupNever: 'لا يوجد ملف نسخة احتياطية بعد',
  backupAge: (days) =>
    days === 0
      ? 'أُنشئ ملف النسخة الاحتياطية اليوم'
      : days === 1
        ? 'أُنشئ ملف النسخة الاحتياطية أمس'
        : `أُنشئ ملف النسخة الاحتياطية ${daysAgo(days)}`,
};

export default m;
