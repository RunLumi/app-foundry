import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Læg ${step} til ${name}`,
  best: (count) => `Bedst ${count}`,
  average: (count) => `Gennemsnit ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Seneste ${sessions} session. Bedst ${best}, gennemsnit ${average}.`
      : `Seneste ${sessions} sessioner. Bedst ${best}, gennemsnit ${average}.`,
  backupNever: 'Ingen sikkerhedskopi endnu',
  backupAge: (days) =>
    days === 0 ? 'Sikkerhedskopi lavet i dag' : days === 1 ? 'Sikkerhedskopi lavet i går' : `Sikkerhedskopi lavet for ${days} dage siden`,
};

export default m;
