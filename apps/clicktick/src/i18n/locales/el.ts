import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Ορειχάλκινο', signal: 'Κόκκινο', teal: 'Πετρόλ', cobalt: 'Μπλε', moss: 'Πράσινο', plum: 'Δαμασκηνί' },

  countersTitle: 'Μετρητές',
  addCounter: 'Προσθήκη μετρητή',
  defaultName: 'Μετρητής',
  emptyTitle: 'Μετρήστε οτιδήποτε',
  emptyHint: 'Άτομα στην πόρτα, γύροι, επαναλήψεις, σειρές. Ένα άγγιγμα το καθένα.',
  openSettings: 'Ρυθμίσεις',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} από ${goal}`),
  openHint: 'Ανοίγει τον μετρητή.',
  goalShort: (goal) => `Στόχος ${goal}`,

  back: 'Πίσω',
  plateHint: (step) => `Αγγίξτε οπουδήποτε για προσθήκη ${step}. Σαρώστε πάνω ή κάτω για αλλαγή της μέτρησης.`,
  minus: (step) => `Αφαίρεση ${step}`,
  undo: 'Αναίρεση τελευταίου αγγίγματος',
  edit: 'Επεξεργασία μετρητή',
  history: 'Ιστορικό',
  reset: 'Μηδενισμός',
  resetHint: 'Κρατήστε για μηδενισμό',
  savedToHistory: 'Αποθηκεύτηκε στο ιστορικό',
  undoReset: 'Αναίρεση',
  goalReached: 'Ο στόχος επιτεύχθηκε',
  pace: (perMinute) => `${perMinute} ανά λεπτό`,
  lastMinute: (n) => `${n} το τελευταίο λεπτό`,
  sinceLast: (clock) => `Τελευταίο άγγιγμα πριν από ${clock}`,
  sessionTime: (clock) => `Συνεδρία ${clock}`,
  notStarted: 'Αγγίξτε για να ξεκινήσετε',
  atLimit: 'Αυτή είναι η μέγιστη μέτρηση.',

  editTitle: 'Επεξεργασία μετρητή',
  name: 'Όνομα',
  step: 'Βήμα',
  stepSpoken: (n) => `Βήμα ${n}`,
  goal: 'Στόχος',
  noGoal: 'Χωρίς στόχο',
  goalValue: (n) => `Στόχος ${n}`,
  lessGoal: 'Μείωση στόχου',
  moreGoal: 'Αύξηση στόχου',
  colorLabel: 'Χρώμα',
  save: 'Αποθήκευση',
  cancel: 'Ακύρωση',
  deleteCounter: 'Διαγραφή',
  deleteTitle: (name) => `Διαγραφή «${name}»;`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Η μέτρηση ${count} θα διαγραφεί οριστικά.`
      : `Η μέτρηση ${count} και ${sessions} ${sessions === 1 ? 'αποθηκευμένη συνεδρία' : 'αποθηκευμένες συνεδρίες'} θα διαγραφούν οριστικά.`,

  historyEmptyTitle: 'Καμία συνεδρία ακόμη',
  historyEmptyHint: 'Μηδενίστε έναν μετρητή για να αποθηκευτεί εδώ η συνεδρία του.',
  sessionRow: (when, count, duration) => `${when} · ${count} σε ${duration}`,
  shareCsv: 'Κοινοποίηση CSV',
  runningNow: 'Μετράει τώρα',

  settingsTitle: 'Ρυθμίσεις',
  counting: 'Μέτρηση',
  tapClick: 'Δόνηση αφής',
  tapClickHint: 'Μια ελαφριά δόνηση σε κάθε μέτρηση.',
  keepAwake: 'Οθόνη πάντα ανοιχτή',
  keepAwakeHint: 'Όσο είναι ανοιχτός ένας μετρητής.',
  data: 'Τα δεδομένα σας',
  exportAll: 'Εξαγωγή όλων',
  exportHint: 'Όλες οι συνεδρίες σε αρχείο CSV για υπολογιστικό φύλλο.',
  about: 'Πληροφορίες',
  privacy: 'Απόρρητο',
  support: 'Υποστήριξη',
  terms: 'Όροι χρήσης',
  footer: 'Χωρίς διαφημίσεις, χωρίς λογαριασμό. Λειτουργεί εκτός σύνδεσης.',
  unreadable: 'Δεν ήταν δυνατή η ανάγνωση των αποθηκευμένων δεδομένων. Φυλάχτηκαν χωριστά και τίποτα δεν γράφτηκε πάνω τους.',
  shareFailed: 'Δεν ήταν δυνατή η κοινοποίηση του αρχείου.',

  csv: {
    counter: 'Μετρητής', started: 'Έναρξη', ended: 'Λήξη', count: 'Μέτρηση', taps: 'Αγγίγματα', perMinute: 'Ανά λεπτό',
    status: 'Κατάσταση', running: 'σε εξέλιξη', filed: 'αποθηκευμένη',
  },
};

export default s;
