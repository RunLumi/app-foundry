import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'giorno', 'giorni');
const entries = (n: number): string => count(n, 'voce', 'voci');
const animals = (n: number): string => count(n, 'animale', 'animali');
const weighIns = (n: number): string => count(n, 'pesata', 'pesate');

const s: Strings = {
  titleAnimal: 'Animale',
  titleLogEntry: 'Voce',
  titleSettings: 'Impostazioni',

  save: 'Salva',
  saveChanges: 'Salva le modifiche',
  cancel: 'Annulla',
  delete: 'Elimina',
  close: 'Chiudi',
  back: 'Indietro',
  backToRoster: 'Torna all’elenco',
  undo: 'Annulla',
  optional: 'Facoltativo',
  notInRecords: 'Questo animale non è più nei tuoi dati.',
  somethingWrong: 'Qualcosa è andato storto.',

  sex: { unknown: 'Sconosciuto', female: 'Femmina', male: 'Maschio' },
  eventKind: {
    feed: 'Pasto',
    shed: 'Muta',
    weight: 'Peso',
    care: 'Cura del terrario',
    note: 'Nota',
  },
  outcome: { eaten: 'Mangiato', refused: 'Rifiutato', regurgitated: 'Rigurgitato' },
  shedKind: { complete: 'Completa', partial: 'Parziale', stuck: 'Muta trattenuta annotata' },
  careKind: {
    'spot-clean': 'Pulizia localizzata',
    'full-clean': 'Pulizia completa',
    substrate: 'Cambio del substrato',
    water: 'Cambio dell’acqua',
    lighting: 'Cambio lampada / UVB',
    other: 'Altro',
  },
  feedWord: {
    overdue: 'Giorno passato',
    today: 'Giorno del pasto',
    upcoming: 'In programma',
    unlogged: 'Nessun pasto',
    'no-interval': 'Senza intervallo',
  },
  logKind: {
    feed: 'Registra pasto',
    shed: 'Registra muta',
    weight: 'Registra peso',
    care: 'Registra cura',
    note: 'Registra nota',
  },

  grams: (n) => `${n}\u00a0g`,
  cm: (n) => `${n}\u00a0cm`,
  feedItems: (n, item) => `${n} × ${item}`,
  feedCount: (n) => `${n} pezzi`,

  relDays: (d) => {
    if (d === 0) return 'oggi';
    if (d === 1) return 'ieri';
    if (d > 1) return `${d} giorni fa`;
    if (d === -1) return 'domani';
    return `tra ${-d} giorni`;
  },

  quick: { fed: 'Mangiato', refused: 'Rifiutato', shed: 'Muta', weigh: 'Pesa' },
  logFedSpoken: (name) => `Registra il pasto di oggi per ${name}`,
  logRefusedSpoken: (name) => `Registra il rifiuto di oggi per ${name}`,
  logShedSpoken: (name) => `Registra la muta di oggi per ${name}`,
  logWeightSpoken: (name) => `Registra un peso per ${name}`,
  fedLogged: (name) => `Pasto registrato per ${name}`,
  refusedLogged: (name) => `Rifiuto registrato per ${name}`,
  shedLogged: (name) => `Muta registrata per ${name}`,
  entrySaveFailed: 'Impossibile salvare la voce.',
  entryRemoveFailed: 'Impossibile rimuovere la voce.',
  refusedLast: (n) =>
    n === 1 ? 'Ha rifiutato l’ultima offerta' : `Ha rifiutato le ultime ${n} offerte`,
  lastShedWhen: (when) => `Ultima muta ${when}`,
  lastWeightIs: (weight) => `Ultimo peso ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'pasto previsto', 'pasti previsti')} oggi`,
  pastFeeding: (n) => count(n, 'giorno del pasto passato', 'giorni del pasto passati'),
  settings: 'Impostazioni',
  addAnimal: 'Aggiungi animale',
  rosterKicker: (date) => `Elenco · ${date}`,
  yourAnimals: 'I tuoi animali',
  recordsOpenFailed: (detail) => `Impossibile aprire i dati: ${detail}`,
  loadingRecords: 'Caricamento dei dati',
  emptyTitle: 'Etichetta il tuo primo terrario.',
  emptyBody:
    'Tocca Mangiato, Rifiutato, Muta o Pesa su un riquadro. Su questo dispositivo, senza account.',
  noEnclosure: 'Terrario senza etichetta',
  mealFigure: (d) => `${d}\u00a0gg`,
  noMealCaption: 'nessun pasto',
  sinceMealCaption: 'dall’ultimo pasto',
  aboutNumbers: 'Informazioni su questi numeri',
  aboutNumbersBody:
    'I giorni del pasto derivano solo dai tuoi intervalli. ScaleRota non valuta la salute; se hai dubbi, contatta un veterinario per rettili.',
  freeLimitNote:
    'La versione gratuita include un animale. Pro aggiunge altri animali, promemoria, esportazione e backup.',
  tileHint:
    'Apre il diario delle cure. Azioni per registrare pasto, rifiuto, muta o peso.',

  sinceMeal: (d) => {
    if (d === null) return 'Nessun pasto registrato';
    if (d < 0) return 'L’ultimo pasto ha una data futura';
    if (d === 0) return 'Ha mangiato oggi';
    return `${days(d)} dall’ultimo pasto`;
  },
  feedOverdue: (n) => `Il giorno del pasto era ${days(n)} fa`,
  feedToday: 'Oggi è giorno di pasto',
  feedTomorrow: 'Prossimo pasto domani',
  feedIn: (n) => `Prossimo pasto tra ${days(n)}`,
  feedUnlogged: 'Registra un pasto per avviare l’intervallo',
  feedNoInterval: 'Nessun intervallo tra i pasti impostato',
  noWeight: 'Nessun peso registrato',
  weightOn: (weight, date) => `${weight} · ${date}`,
  weightSame: (weight) => `${weight} · come il precedente`,
  weightChange: (weight, change, date) => `${weight} · ${change} da ${date}`,
  chartSpoken: (n, min, max, latest) =>
    `Peso, ${weighIns(n)} da ${min} a ${max}, ultimo valore ${latest}`,
  chartSameSpoken: (n, weight) =>
    `Peso, ${weighIns(n)}, ${n === 1 ? 'di' : 'tutte di'} ${weight}`,
  chartMin: (weight) => `min ${weight}`,
  chartMax: (weight) => `max ${weight}`,

  sinceDate: (date) => `da ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Ogni giorno (tua impostazione)' : `Ogni ${n} giorni (tua impostazione)`,
  setIntervalHint: 'Imposta un intervallo per vedere i giorni del pasto',
  editName: (name) => `Modifica ${name}`,
  careLog: 'Diario delle cure',
  careLogCount: (n) => `Diario delle cure · ${n}`,
  statLastMeal: 'Ultimo pasto',
  eatenWhen: (when) => `Ha mangiato ${when}`,
  noEatenFeeding: 'Nessun pasto consumato registrato',
  statNextFeeding: 'Prossimo pasto',
  statRefusals: 'Rifiuti di fila',
  none: 'Nessuno',
  fromLatestFeeding: 'Dall’ultima voce di pasto',
  statSheds: 'Mute',
  lastShedOn: (date) => `Ultima: ${date}`,
  noShed: 'Nessuna muta registrata',
  shedGaps: (list) => `Giorni tra le ultime mute: ${list}`,
  shedGapsHint: 'Gli intervalli compaiono dopo due mute',
  statWeight: 'Peso',
  lastWeighIns: (n) => (n === 1 ? 'Ultima pesata' : `Ultime ${n} pesate`),
  latestVsPrevious: 'L’ultima rispetto alla precedente',
  notHealth:
    'Descrive ciò che hai registrato, non la salute. Se hai dubbi, contatta un veterinario per rettili.',
  filterCareLog: 'Filtra il diario delle cure',
  all: 'Tutto',
  showAll: (n) => `Mostra tutte le voci, ${n}`,
  showKind: (kind, n) => `Mostra le voci «${kind}», ${n}`,
  nothingLogged: 'Ancora nulla di registrato.',
  logEntry: 'Aggiungi voce',
  logEntrySpoken: 'Aggiungi una voce',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Modifica questa voce',

  errInterval: (max) =>
    `L’intervallo tra i pasti deve essere un numero intero di giorni da 1 a ${max}.`,
  animalSaveFailed: 'Impossibile salvare questo animale.',
  animalDeleteFailed: 'Impossibile eliminare questo animale.',
  deleteAnimalTitle: (name) => `Eliminare ${name}?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'L’azione non può essere annullata.'
      : `${n === 1 ? 'Verrà eliminata anche' : 'Verranno eliminate anche'} ${entries(n)} del diario. L’azione non può essere annullata.`,
  addToRoster: 'Aggiungi all’elenco',
  name: 'Nome',
  namePh: 'es. Mango',
  species: 'Specie',
  speciesPh: 'Facoltativo, es. pitone reale',
  morph: 'Morph',
  sexLabel: 'Sesso',
  sinceField: 'Nascita o acquisizione (facoltativo)',
  enclosure: 'Etichetta del terrario',
  enclosurePh: 'Facoltativo, es. Rack A · Box 3',
  enclosureHelp: 'Compare sull’etichetta del riquadro.',
  interval: 'Intervallo tra i pasti (giorni)',
  intervalHelp: 'Il tuo calendario, contato dall’ultimo pasto. Mai suggerito.',
  notes: 'Note',
  notesPh: 'Tutto ciò che vuoi annotare',
  deleteAnimal: 'Elimina animale',
  deleteAnimalSpoken: 'Elimina l’animale e il suo diario',
  deleteAnimalHint: 'Rimuove l’intero diario delle cure da questo dispositivo',

  chooseEntryDate: 'Scegli la data di questa voce.',
  errGramsRequired: 'Inserisci il peso in grammi interi.',
  entryDeleteFailed: 'Impossibile eliminare questa voce.',
  deleteEntryTitle: 'Eliminare questa voce?',
  deleteEntryBody: (kind, date, detail) =>
    `Questa voce verrà rimossa: ${kind}, ${date} (${detail}). L’azione non può essere annullata.`,
  entryType: 'Tipo di voce',
  date: 'Data',
  foodItem: 'Preda o alimento',
  foodItemPh: 'Facoltativo, es. ratto piccolo',
  howMany: 'Quantità',
  outcomeLabel: 'Esito',
  weightGrams: 'Peso (grammi)',
  weightPh: (example) => `es. ${example}`,
  weightHelp: 'Solo grammi interi.',
  lengthCm: 'Lunghezza (cm)',
  lengthPh: (example) => `Facoltativo, es. ${example}`,
  lengthHelp: 'Al massimo un decimale.',
  note: 'Nota',
  noteRequired: 'Nota (obbligatoria)',
  notePh: 'Che cosa vuoi ricordare?',
  deleteEntry: 'Elimina voce',
  deleteEntrySpoken: 'Elimina questa voce',

  errNameRequired: 'Dai un nome all’animale.',
  errTooLong: (max) => `Usa meno di ${max} caratteri.`,
  errNoteRequired: 'Scrivi una nota per questa voce.',
  errGramsFormat: (example) => `Inserisci il peso in grammi interi, per esempio ${example}.`,
  errGramsMin: 'Il peso deve essere di almeno 1 g.',
  errTooLarge: 'Il numero è troppo grande.',
  errLengthFormat: (example) =>
    `Inserisci la lunghezza in cm con al massimo un decimale, per esempio ${example}.`,
  errLengthMin: 'La lunghezza deve essere maggiore di 0 cm.',
  errCount: (max) => `La quantità deve essere un numero intero da 1 a ${max}.`,
  errDate: 'Scegli una data valida.',

  dateHint: 'Apre il selettore della data',
  notSet: 'non impostato',
  chooseDate: 'Scegli data',
  clearField: (label) => `Cancella ${label}`,
  dismiss: 'Chiudi il messaggio',
  undoSpoken: (message) => `Annulla: ${message}`,
  undoAvailable: (message) => `${message}. Puoi annullare.`,

  recoveryUnreadable: 'Impossibile leggere la copia di recupero.',
  remindersOff: 'I promemoria sono disattivati.',
  remindersOn:
    'Riceverai un promemoria a ogni giorno del pasto, per gli animali con un intervallo impostato.',
  notificationsBlocked:
    'Le notifiche di ScaleRota sono disattivate nelle impostazioni di sistema.',
  restoreTitle: 'Sostituire tutti i dati?',
  backupHas: (a, e) => `Questo backup contiene ${animals(a)} e ${entries(e)}.`,
  backupMade: (date) => `Data di creazione: ${date}.`,
  restoreReplaces: 'Tutto ciò che è ora in ScaleRota verrà sostituito.',
  recoveryNote:
    'Una copia di recupero dei dati attuali resta su questo dispositivo finché non la scarti.',
  replace: 'Sostituisci',
  restoreCancelled: 'Ripristino annullato. Non è stato modificato nulla.',
  restoredUndo: 'Backup ripristinato. Puoi annullare da Copia di recupero.',
  restored: 'Backup ripristinato.',
  deleteAllTitle: 'Eliminare tutti i dati?',
  deleteAllBody:
    'Tutti gli animali e le voci su questo dispositivo verranno rimossi. Una copia di recupero resta su questo dispositivo finché non la scarti. I file esportati altrove non vengono toccati.',
  deleteEverything: 'Elimina tutto',
  deletedUndo: 'Tutti i dati sono stati eliminati. Puoi annullare da Copia di recupero.',
  deleted: 'Tutti i dati sono stati eliminati da questo dispositivo.',
  putBackTitle: 'Rimettere la copia di recupero?',
  putBackBody:
    'I dati attuali verranno sostituiti dalla copia di recupero. L’azione non può essere annullata.',
  putBack: 'Rimetti',
  putBackDone: 'Copia di recupero rimessa.',
  discardTitle: 'Scartare la copia di recupero?',
  discardBody: 'Non potrai più annullare l’ultimo ripristino o l’ultima eliminazione.',
  discard: 'Scarta',
  discarded: 'Copia di recupero scartata.',
  recoveryCopy: 'Copia di recupero',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'copia recente'
        : daysAgo <= 0
          ? 'copia di oggi'
          : daysAgo === 1
            ? 'copia di ieri'
            : `copia di ${daysAgo} giorni fa`;
    return `${animals(a)} e ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Annulla usando la copia di recupero',
  discardSpoken: 'Scarta la copia di recupero',
  plan: 'Piano',
  proActive: 'ScaleRota Pro è attivo su questo dispositivo.',
  freePlan: 'Piano gratuito: un animale.',
  seePro: 'Scopri Pro',
  seeProSpoken: 'Scopri ScaleRota Pro',
  restorePurchases: 'Ripristina acquisti',
  reminders: 'Promemoria',
  feedingReminders: 'Promemoria dei pasti',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Usa l’intervallo di ogni animale. Nessun calendario suggerito.',
  yourRecords: 'I tuoi dati',
  recordsStay: 'I dati restano su questo dispositivo.',
  statisticsNote: 'Le statistiche d’uso anonime sono attive finché non le disattivi qui.',
  exportCsv: 'Esporta CSV',
  exported: (n) => (n === 1 ? 'Esportata 1 voce.' : `Esportate ${n} voci.`),
  saveBackup: 'Salva backup',
  saveBackupSpoken: 'Salva un backup',
  restoreBackup: 'Ripristina backup',
  restoreBackupSpoken: 'Ripristina da un backup',
  deleteAll: 'Elimina tutto',
  deleteAllSpoken: 'Elimina tutti i dati',
  about: 'Informazioni',
  aboutBody:
    'ScaleRota serve a tenere un registro. Non dà consigli veterinari, sanitari o di allevamento e non interpreta rifiuti, mute o variazioni di peso. Se sei preoccupato per il tuo animale, contatta un veterinario per rettili.',
  privacy: 'Privacy',
  support: 'Assistenza',
  version: (v) => `Versione ${v}`,

  sharingUnavailable: 'La condivisione di file non è disponibile su questo dispositivo.',
  exportTitle: 'Esporta il diario delle cure',
  backupTitle: 'Salva backup di ScaleRota',
  fileTooLarge: 'Il file è troppo grande per essere un backup di ScaleRota.',
  recoveryUnreadableNothing:
    'Impossibile leggere la copia di recupero. Non è stato modificato nulla.',
  errNotBackup: 'Questo file non è un backup di ScaleRota.',
  errNewer: 'Questo backup è stato creato da una versione più recente di ScaleRota.',
  errUnsupported: 'Questa versione di backup non è supportata.',
  errBackupInvalid: 'Questo backup è danneggiato o incompleto. Non è stato modificato nulla.',
  errBackupTooLarge: 'Questo backup è troppo grande.',
  channelName: 'Giorni del pasto',
  remindTitle: (name) => `Giorno del pasto: ${name}`,
  remindBody: (n) =>
    `Il tuo intervallo di ${days(n)} dall’ultima voce di pasto termina oggi.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro è attivo.',
  proTitle: 'Spazio per tutto il rack.',
  proReasonAnimals: 'La versione gratuita include un animale. Pro ne aggiunge altri.',
  perks: {
    animals: [
      'Tutta la collezione',
      'Tutti gli animali in elenco. La versione gratuita ne include uno.',
    ],
    reminders: [
      'Promemoria dei pasti',
      'Una notifica locale a ogni giorno del pasto, in base al tuo intervallo. Senza account.',
    ],
    csv: [
      'Esportazione CSV',
      'Lo storico di pasti, mute, peso e cure in qualsiasi foglio di calcolo.',
    ],
    backup: [
      'Backup e ripristino',
      'Salva un file che controlli tu; ripristinalo su un nuovo telefono.',
    ],
  },
  proThanks: 'Grazie. Su questo dispositivo è tutto sbloccato.',
  loadingPrices: 'Caricamento dei prezzi',
  storeUnreachable:
    'Al momento lo store non è raggiungibile. Controlla la connessione e riprova: i tuoi dati sono comunque al sicuro.',
  subsUnavailable:
    'Al momento gli abbonamenti non sono disponibili nello store. Riprova più tardi: i tuoi dati sono comunque al sicuro.',
  perYear: (price) => `${price} all’anno`,
  perMonth: (price) => `${price} al mese`,
  annualHint: 'Avvia un abbonamento annuale tramite il tuo account dello store',
  monthlyHint: 'Avvia un abbonamento mensile tramite il tuo account dello store',
  waitingStore: 'In attesa dello store',
  legal: (account) =>
    `Gli abbonamenti si rinnovano automaticamente al prezzo indicato finché non vengono annullati almeno 24 ore prima della fine del periodo in corso. Il pagamento viene addebitato sul tuo ${account}. Puoi gestire o annullare l’abbonamento in qualsiasi momento nelle impostazioni dello store. I tuoi dati restano su questo dispositivo, con o senza abbonamento.`,
  appleAccount: 'Apple Account',
  googleAccount: 'account Google Play',
  manageSub: 'Gestisci abbonamento',
  terms: 'Termini di utilizzo',
};

export default s;
