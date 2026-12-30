import type { Strings } from '../types.ts';

const n1 = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const plants = (n: number): string => n1(n, 'φυτό', 'φυτά');
const days = (n: number): string => n1(n, 'ημέρα', 'ημέρες');
const everyDays = (n: number): string => (n === 1 ? 'κάθε ημέρα' : `κάθε ${n} ημέρες`);
const lower = (text: string): string => text.toLocaleLowerCase('el');

const s: Strings = {
  today: 'Σήμερα',
  addPlant: 'Προσθήκη φυτού',
  settings: 'Ρυθμίσεις',
  allWatered: 'Όλα ποτισμένα',
  nextUp: (name, due) => `Επόμενο: ${name} · ${lower(due)}`,
  allWateredSpoken: (name, due) => `Όλα ποτισμένα. Επόμενο: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'φυτό χρειάζεται νερό' : 'φυτά χρειάζονται νερό'),
  needWaterSpoken: (n) => `${plants(n)} ${n === 1 ? 'χρειάζεται' : 'χρειάζονται'} νερό σήμερα`,
  waterAll: 'Πότισμα όλων',
  waterOneSpoken: (name) => `Πότισμα: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Πότισμα 1 φυτού' : `Πότισμα και των ${n} φυτών`),
  waterNow: 'Για πότισμα τώρα',
  comingUp: 'Προσεχώς',
  yourPlants: 'Τα φυτά σας',
  due: (d) =>
    d < 0
      ? `${days(-d)} καθυστέρηση`
      : d === 0
        ? 'Για σήμερα'
        : d === 1
          ? 'Αύριο'
          : `Σε ${d} ημέρες`,
  everyShort: (n) => `ανά ${n} ημ.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${everyDays(n)}`,
  water: 'Πότισμα',
  snoozeDay: 'Αναβολή μίας ημέρας',
  rowHintActions: 'Ανοίγει το φυτό. Υπάρχουν και άλλες ενέργειες.',
  rowHintEdit: 'Επεξεργασία φυτού',
  wateredTodaySpoken: (name) => `${name}: ποτίστηκε σήμερα`,
  emptyTitle: 'Δεν υπάρχουν φυτά ακόμη',
  emptyBody: 'Προσθέστε ένα και θα λάβετε υπενθύμιση όταν διψάσει.',
  wateredOne: (name) => `Ποτίστηκε: ${name}`,
  wateredMany: (n) => `${n === 1 ? 'Ποτίστηκε' : 'Ποτίστηκαν'} ${plants(n)}`,
  snoozedOne: (name) => `Αναβλήθηκε: ${name}`,
  undo: 'Αναίρεση',
  undoWatering: 'Αναίρεση ποτίσματος',
  undoSnooze: 'Αναίρεση αναβολής',

  plant: 'Φυτό',
  editPlant: 'Επεξεργασία φυτού',
  newPlant: 'Νέο φυτό',
  name: 'Όνομα',
  namePlaceholder: 'Μονστέρα, βασιλικός…',
  plantName: 'Όνομα φυτού',
  livesIn: 'Βρίσκεται',
  spots: {
    living: 'Σαλόνι',
    bedroom: 'Υπνοδωμάτιο',
    kitchen: 'Κουζίνα',
    bath: 'Μπάνιο',
    office: 'Γραφείο',
    outdoor: 'Εξωτερικός χώρος',
  },
  waterEvery: 'Πότισμα κάθε',
  days,
  daysShort: (n) => `${n} ημ.`,
  daysBetweenSpoken: 'Ημέρες μεταξύ ποτισμάτων',
  lastWatered: 'Τελευταίο πότισμα',
  ago: (n) => (n === 0 ? 'Σήμερα' : n === 1 ? 'Χθες' : `Πριν από ${n} ημέρες`),
  daysSinceSpoken: 'Ημέρες από το τελευταίο πότισμα',
  less: (what) => `Λιγότερο: ${what}`,
  more: (what) => `Περισσότερο: ${what}`,
  recentWaterings: 'Πρόσφατα ποτίσματα',
  wateredOnSpoken: (dates) => `Ποτίστηκε στις ${dates}`,
  habit: (n) => `Ποτίζετε περίπου ${everyDays(n)}`,
  useHabit: (n) => `Ορισμός ${days(n)}`,
  nextWatering: 'Επόμενο πότισμα',
  save: 'Αποθήκευση',
  removePlant: 'Αφαίρεση φυτού',
  removeTitle: (name) => `Αφαίρεση: ${name};`,
  removeBody: 'Διαγράφεται και το ιστορικό ποτίσματός του.',
  keep: 'Διατήρηση',
  remove: 'Αφαίρεση',
  maxPlants: (max) => `Το Leafcue χωράει έως ${plants(max)}.`,
  couldNotSave: 'Δεν ήταν δυνατή η αποθήκευση του φυτού.',
  errName: 'Δώστε ένα όνομα στο φυτό.',
  errNameLong: (max) => `Το όνομα πρέπει να έχει λιγότερους από ${max} χαρακτήρες.`,
  errSpot: 'Επιλέξτε πού βρίσκεται το φυτό.',
  errInterval: (min, max) => `Πότισμα κάθε ${min}–${max} ημέρες.`,
  errDay: 'Επιλέξτε έγκυρη ημέρα τελευταίου ποτίσματος.',
  errFuture: 'Το τελευταίο πότισμα δεν μπορεί να είναι στο μέλλον.',

  reminders: 'Υπενθυμίσεις',
  wateringReminders: 'Υπενθυμίσεις ποτίσματος',
  remindersHint: 'Μία ειδοποίηση κάθε ημέρα ποτίσματος.',
  remindAt: 'Υπενθύμιση στις',
  reminderTime: 'Ώρα υπενθύμισης',
  notificationsOffTitle: 'Οι ειδοποιήσεις είναι ανενεργές',
  notificationsOffBody:
    'Επιτρέψτε τις ειδοποιήσεις για το Leafcue στις Ρυθμίσεις, για να λαμβάνετε υπενθυμίσεις ποτίσματος.',
  notNow: 'Όχι τώρα',
  openSettings: 'Άνοιγμα Ρυθμίσεων',
  data: 'Δεδομένα',
  saveBackup: 'Αποθήκευση αντιγράφου',
  restoreBackup: 'Επαναφορά αντιγράφου',
  saveBackupDialog: 'Αποθήκευση αντιγράφου ασφαλείας Leafcue',
  about: 'Πληροφορίες',
  privacy: 'Απόρρητο',
  support: 'Υποστήριξη',
  deleteAllPlants: 'Διαγραφή κάθε φυτού',
  deleteAllTitle: 'Διαγραφή όλων των φυτών;',
  deleteAllBody: (n) =>
    n === 1
      ? 'Θα διαγραφεί 1 φυτό και το ιστορικό ποτίσματός του. Η ενέργεια δεν αναιρείται.'
      : `Θα διαγραφούν ${n} φυτά και το ιστορικό ποτίσματός τους. Η ενέργεια δεν αναιρείται.`,
  cancel: 'Ακύρωση',
  deleteAll: 'Διαγραφή όλων',
  nothingToBackUp: 'Δεν υπάρχει κάτι για αντίγραφο',
  addFirst: 'Προσθέστε πρώτα ένα φυτό.',
  couldNotSaveBackup: 'Δεν αποθηκεύτηκε το αντίγραφο',
  tryAgain: 'Δοκιμάστε ξανά.',
  couldNotRestore: 'Η επαναφορά απέτυχε',
  couldNotRead: 'Δεν ήταν δυνατή η ανάγνωση του αρχείου.',
  nothingToRestore: 'Δεν υπάρχει κάτι για επαναφορά',
  backupEmpty: 'Αυτό το αντίγραφο δεν έχει φυτά.',
  restoreTitle: (n) => `Επαναφορά ${n === 1 ? '1 φυτού' : `${n} φυτών`};`,
  backupFrom: (date) => `Αντίγραφο ασφαλείας από ${date}.`,
  restoreAdds: 'Τα φυτά του αντιγράφου προστίθενται στο Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Το τρέχον φυτό σας αντικαθίσταται. Η ενέργεια δεν αναιρείται.'
      : `Τα τρέχοντα ${n} φυτά σας αντικαθίστανται. Η ενέργεια δεν αναιρείται.`,
  restore: 'Επαναφορά',
  errNotBackup: 'Το αρχείο δεν είναι αντίγραφο ασφαλείας του Leafcue.',
  errNewerBackup:
    'Το αντίγραφο δημιουργήθηκε από νεότερη έκδοση του Leafcue. Ενημερώστε πρώτα την εφαρμογή.',
  errTooManyInBackup: (max) => `Ένα αντίγραφο χωράει έως ${plants(max)}.`,
  errDamagedBackup:
    'Ορισμένα φυτά σε αυτό το αντίγραφο είναι κατεστραμμένα, γι’ αυτό δεν έγινε καμία επαναφορά.',
  errBackupTooLarge: 'Το αρχείο είναι πολύ μεγάλο για αντίγραφο ασφαλείας του Leafcue.',
  errSharing: 'Η κοινή χρήση αρχείων δεν είναι διαθέσιμη σε αυτήν τη συσκευή.',
  footer: (version) =>
    `Leafcue ${version} · Χωρίς διαφημίσεις, χωρίς λογαριασμό. Τα φυτά μένουν στη συσκευή.`,

  remindOneTitle: (name) => `${name}: χρειάζεται νερό`,
  remindOneDue: (n) => `Για σήμερα · ${everyDays(n)}`,
  remindOneLate: 'Περιμένει ακόμη λίγο νερό',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'χρειάζεται' : 'χρειάζονται'} νερό`,
  remindManyBody: (names, more) => (more > 0 ? `${names} και ${more} ακόμη` : names),
};

export default s;
