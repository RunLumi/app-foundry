import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Δημιουργία αντιγράφου',
  backupHint: 'Όλοι οι μετρητές και το ιστορικό σε ένα αρχείο που κρατάτε.',
  restore: 'Επαναφορά',
  restoreHint: 'Αντικαταστήστε όσα υπάρχουν εδώ με ένα αρχείο αντιγράφου.',
  restoreTitle: (counters, sessions) =>
    `Επαναφορά ${counters} ${counters === 1 ? 'μετρητή' : 'μετρητών'} και ${sessions} ${sessions === 1 ? 'συνεδρίας' : 'συνεδριών'};`,
  restoreMessage: 'Όλα όσα υπάρχουν τώρα σε αυτό το τηλέφωνο θα αντικατασταθούν. Ένα αντίγραφό τους φυλάσσεται στο τηλέφωνο.',
  restoreConfirm: 'Αντικατάσταση',
  restoreBad: 'Αυτό το αρχείο δεν είναι αντίγραφο του Clicktick ή είναι κατεστραμμένο. Δεν άλλαξε τίποτα.',
  restoreDone: 'Το αντίγραφο επαναφέρθηκε.',
};

export default d;
