import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${name} में ${step} जोड़ें`,
  best: (count) => `सर्वश्रेष्ठ ${count}`,
  average: (count) => `औसत ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `पिछला ${sessions} सेशन। सर्वश्रेष्ठ ${best}, औसत ${average}।`
      : `पिछले ${sessions} सेशन। सर्वश्रेष्ठ ${best}, औसत ${average}।`,
  backupNever: 'अभी कोई बैकअप फ़ाइल नहीं',
  backupAge: (days) =>
    days === 0 ? 'बैकअप फ़ाइल आज बनाई गई' : days === 1 ? 'बैकअप फ़ाइल कल बनाई गई' : `बैकअप फ़ाइल ${days} दिन पहले बनाई गई`,
};

export default m;
