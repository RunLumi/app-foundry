import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const plants = (n: number): string => count(n, 'pianta', 'piante');
const days = (n: number): string => count(n, 'giorno', 'giorni');
const every = (n: number): string => (n === 1 ? 'ogni giorno' : `ogni ${n} giorni`);

const s: Strings = {
  today: 'Oggi',
  addPlant: 'Aggiungi pianta',
  settings: 'Impostazioni',
  allWatered: 'Tutto annaffiato',
  nextUp: (name, due) => `Prossima: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Tutto annaffiato. Prossima: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'pianta ha sete' : 'piante hanno sete'),
  needWaterSpoken: (n) => `${plants(n)} da annaffiare oggi`,
  waterAll: 'Annaffia tutte',
  waterOneSpoken: (name) => `Annaffia ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Annaffia 1 pianta' : `Annaffia tutte le ${n} piante`),
  waterNow: 'Da annaffiare',
  comingUp: 'In arrivo',
  yourPlants: 'Le tue piante',
  due: (d) =>
    d < 0
      ? `${days(-d)} di ritardo`
      : d === 0
        ? 'Per oggi'
        : d === 1
          ? 'Domani'
          : `Tra ${d} giorni`,
  everyShort: (n) => (n === 1 ? 'ogni giorno' : `ogni ${n} g`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Annaffia',
  snoozeDay: 'Posticipa un giorno',
  rowHintActions: 'Apre la pianta. Sono disponibili altre azioni.',
  rowHintEdit: 'Modifica pianta',
  wateredTodaySpoken: (name) => `Hai annaffiato ${name} oggi`,
  emptyTitle: 'Ancora nessuna pianta',
  emptyBody: 'Aggiungine una e ricevi un promemoria quando ha sete.',
  wateredOne: (name) => `Hai annaffiato ${name}`,
  wateredMany: (n) => `Hai annaffiato ${plants(n)}`,
  snoozedOne: (name) => `Hai posticipato ${name}`,
  undo: 'Annulla',
  undoWatering: 'Annulla annaffiatura',
  undoSnooze: 'Annulla rinvio',

  plant: 'Pianta',
  editPlant: 'Modifica pianta',
  newPlant: 'Nuova pianta',
  name: 'Nome',
  namePlaceholder: 'Monstera, basilico…',
  plantName: 'Nome della pianta',
  livesIn: 'Posizione',
  spots: {
    living: 'Soggiorno',
    bedroom: 'Camera da letto',
    kitchen: 'Cucina',
    bath: 'Bagno',
    office: 'Ufficio',
    outdoor: 'Esterno',
  },
  waterEvery: 'Annaffia ogni',
  days,
  daysShort: (n) => `${n} g`,
  daysBetweenSpoken: 'Giorni tra le annaffiature',
  lastWatered: 'Ultima annaffiatura',
  ago: (n) => (n === 0 ? 'Oggi' : n === 1 ? 'Ieri' : `${n} giorni fa`),
  daysSinceSpoken: 'Giorni dall’ultima annaffiatura',
  less: (what) => `Meno: ${what}`,
  more: (what) => `Più: ${what}`,
  recentWaterings: 'Annaffiature recenti',
  wateredOnSpoken: (dates) => `Annaffiature: ${dates}`,
  habit: (n) => `Annaffi circa ${every(n)}`,
  useHabit: (n) => `Usa ${days(n)}`,
  nextWatering: 'Prossima annaffiatura',
  save: 'Salva',
  removePlant: 'Rimuovi pianta',
  removeTitle: (name) => `Rimuovere ${name}?`,
  removeBody: 'Verrà eliminata anche la cronologia delle annaffiature.',
  keep: 'Mantieni',
  remove: 'Rimuovi',
  maxPlants: (max) => `Leafcue può contenere fino a ${max} piante.`,
  couldNotSave: 'Impossibile salvare questa pianta.',
  errName: 'Dai un nome alla pianta.',
  errNameLong: (max) => `Il nome deve avere meno di ${max} caratteri.`,
  errSpot: 'Scegli dove si trova la pianta.',
  errInterval: (min, max) => `Annaffia ogni ${min}–${max} giorni.`,
  errDay: 'Scegli una data valida per l’ultima annaffiatura.',
  errFuture: 'L’ultima annaffiatura non può essere nel futuro.',

  reminders: 'Promemoria',
  wateringReminders: 'Promemoria annaffiature',
  remindersHint: 'Un avviso in ogni giorno di annaffiatura.',
  remindAt: 'Avvisami alle',
  reminderTime: 'Ora del promemoria',
  notificationsOffTitle: 'Notifiche disattivate',
  notificationsOffBody:
    'Consenti le notifiche di Leafcue in Impostazioni per ricevere i promemoria delle annaffiature.',
  notNow: 'Non ora',
  openSettings: 'Apri Impostazioni',
  data: 'Dati',
  saveBackup: 'Salva backup',
  restoreBackup: 'Ripristina backup',
  saveBackupDialog: 'Salva backup di Leafcue',
  about: 'Informazioni',
  privacy: 'Privacy',
  support: 'Assistenza',
  deleteAllPlants: 'Elimina le piante',
  deleteAllTitle: 'Eliminare tutte le piante?',
  deleteAllBody: (n) =>
    n === 1
      ? 'Verranno eliminate 1 pianta e la sua cronologia delle annaffiature. L’azione non può essere annullata.'
      : `Verranno eliminate ${n} piante e la loro cronologia delle annaffiature. L’azione non può essere annullata.`,
  cancel: 'Annulla',
  deleteAll: 'Elimina tutto',
  nothingToBackUp: 'Niente da salvare',
  addFirst: 'Aggiungi prima una pianta.',
  couldNotSaveBackup: 'Backup non salvato',
  tryAgain: 'Riprova.',
  couldNotRestore: 'Ripristino non riuscito',
  couldNotRead: 'Impossibile leggere il file.',
  nothingToRestore: 'Niente da ripristinare',
  backupEmpty: 'Questo backup non contiene piante.',
  restoreTitle: (n) => `Ripristinare ${plants(n)}?`,
  backupFrom: (date) => `Backup di ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Le piante del backup vengono aggiunte a Leafcue.',
  restoreReplaces: (n) =>
    `${n === 1 ? 'La pianta attuale verrà sostituita' : `Le ${n} piante attuali verranno sostituite`}. L’azione non può essere annullata.`,
  restore: 'Ripristina',
  errNotBackup: 'Questo file non è un backup di Leafcue.',
  errNewerBackup:
    'Questo backup è stato creato da una versione più recente di Leafcue. Aggiorna prima l’app.',
  errTooManyInBackup: (max) => `Un backup può contenere fino a ${max} piante.`,
  errDamagedBackup:
    'Alcune piante in questo backup sono danneggiate, quindi non è stato ripristinato nulla.',
  errBackupTooLarge: 'Il file è troppo grande per essere un backup di Leafcue.',
  errSharing: 'La condivisione di file non è disponibile su questo dispositivo.',
  footer: (version) =>
    `Leafcue ${version} · Niente pubblicità né account. Le piante restano su questo dispositivo.`,

  remindOneTitle: (name) => `${name} ha sete`,
  remindOneDue: (n) => `Da annaffiare oggi · ${every(n)}`,
  remindOneLate: 'Aspetta ancora un po’ d’acqua',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'ha' : 'hanno'} sete`,
  remindManyBody: (names, more) =>
    more > 0 ? `${names} e ${more === 1 ? 'un’altra' : `altre ${more}`}` : names,
};

export default s;
