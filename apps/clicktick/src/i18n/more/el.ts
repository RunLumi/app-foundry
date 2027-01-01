import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Προσθήκη ${step} στον μετρητή ${name}`,
  best: (count) => `Καλύτερο ${count}`,
  average: (count) => `Μέσος όρος ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Τελευταία ${sessions} συνεδρία. Καλύτερο ${best}, μέσος όρος ${average}.`
      : `Τελευταίες ${sessions} συνεδρίες. Καλύτερο ${best}, μέσος όρος ${average}.`,
  backupNever: 'Δεν υπάρχει ακόμη αρχείο αντιγράφου',
  backupAge: (days) =>
    days === 0 ? 'Αρχείο αντιγράφου: δημιουργήθηκε σήμερα' : days === 1 ? 'Αρχείο αντιγράφου: δημιουργήθηκε χθες' : `Αρχείο αντιγράφου: δημιουργήθηκε πριν από ${days} ημέρες`,
};

export default m;
