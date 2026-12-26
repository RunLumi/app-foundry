import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Collo', 'Spalle', 'Mani', 'Occhi', 'Schiena', 'Caviglie'],
  moves: [
    {
      title: 'Una dolce rotazione',
      detail:
        'Tieni le spalle basse. Gira la testa un po’ a sinistra, torna al centro, poi prova a destra.',
    },
    {
      title: 'Orecchio verso la spalla',
      detail:
        'Siedi con la schiena dritta. Avvicina un orecchio alla spalla, torna al centro, poi cambia lato. Tieni le spalle basse.',
    },
    {
      title: 'Apri il petto',
      detail:
        'Siedi con la schiena dritta e le braccia rilassate. Porta le spalle indietro e in basso, poi rilascia.',
    },
    {
      title: 'Cerchi lenti con le spalle',
      detail:
        'Solleva le spalle verso le orecchie, ruotale indietro, poi lasciale cadere. Fai cerchi piccoli e fluidi.',
    },
    {
      title: 'Distendi le mani',
      detail: 'Rilassa i polsi. Apri lentamente le dita, poi lasciale richiudere morbide.',
    },
    {
      title: 'Palmi su e giù',
      detail:
        'Appoggia gli avambracci sulle cosce. Gira lentamente i palmi in su, poi in giù. Tieni i polsi morbidi.',
    },
    {
      title: 'Guarda lontano',
      detail:
        'Guarda oltre lo schermo qualcosa di lontano. Sbatti le palpebre in modo naturale. Continua fino alla prossima indicazione.',
    },
    {
      title: 'Disegna un cerchio lento',
      detail:
        'Tieni ferma la testa. Disegna con gli occhi un cerchio lento e ampio, sbatti le palpebre, poi cambia verso.',
    },
    {
      title: 'Ruota sulla sedia',
      detail:
        'Incrocia le braccia senza stringere. Tieni fermi i fianchi e ruota un po’ il busto da entrambi i lati, tornando al centro.',
    },
    {
      title: 'Allungo laterale',
      detail:
        'Solleva un braccio e allungalo dolcemente in alto e di lato. Tieni i glutei sulla sedia. Abbassalo, poi cambia lato.',
    },
    {
      title: 'Punta e fletti',
      detail:
        'Tieniti alla seduta. Stendi un po’ una gamba, allunga le punte in avanti, poi riportale verso di te. Cambia piede.',
    },
    {
      title: 'Talloni e punte',
      detail:
        'Piedi a terra sotto le ginocchia. Solleva i talloni, abbassali, poi solleva le punte. Con calma.',
    },
  ],
  cues: {
    'Turn left': 'Gira a sinistra',
    'Turn right': 'Gira a destra',
    'Tilt left': 'Inclina a sinistra',
    'Tilt right': 'Inclina a destra',
    'Reach left': 'Allunga a sinistra',
    'Reach right': 'Allunga a destra',
    Hold: 'Tieni',
    'Back to center': 'Torna al centro',
    'Back and down': 'Indietro e giù',
    Release: 'Rilascia',
    Rest: 'Riposa',
    Lift: 'Solleva',
    'Roll back': 'Ruota indietro',
    'Let them drop': 'Lascia cadere',
    Settle: 'Rilassa',
    'Open wide': 'Apri bene',
    'Curl loosely': 'Chiudi morbido',
    'Palms up': 'Palmi in su',
    'Palms down': 'Palmi in giù',
    'Look far away': 'Guarda lontano',
    Blink: 'Sbatti le palpebre',
    'Circle slowly': 'Cerchio lento',
    'Circle back': 'Verso opposto',
    'Lower the arm': 'Abbassa il braccio',
    'Point your toes': 'Allunga le punte',
    'Draw them back': 'Riporta indietro',
    'Switch feet': 'Cambia piede',
    'Heels up': 'Su i talloni',
    Lower: 'Abbassa',
    'Toes up': 'Su le punte',
  },

  reminders: 'Promemoria',
  cancel: 'Annulla',
  home: 'Home',

  temporaryMode: 'Modalità temporanea. Salvataggio e promemoria non disponibili.',
  storageUnavailable: 'Le modifiche sono temporanee. La memoria del dispositivo non è disponibile.',
  checkNotifications: 'Controlla le impostazioni delle notifiche.',
  remindersBlocked:
    'I promemoria sono bloccati. Consenti le notifiche nelle impostazioni di sistema o salva con i promemoria disattivati.',
  checkSystemNotifications: 'Controlla le impostazioni delle notifiche di sistema e riprova.',
  allowOrTurnOff: 'Consenti le notifiche nelle impostazioni di sistema o disattiva i promemoria.',
  couldNotSchedule: 'Impossibile programmare i promemoria. Riprova.',
  systemSettings: 'Impostazioni di sistema',

  updatingSchedule: 'Aggiornamento programma…',
  scheduleUnconfirmed: 'Programma non confermato',
  remindersOff: 'Promemoria disattivati',
  nextBreak: (when) => `Prossima pausa · ${when}`,
  noBreaksInWindow: 'Nessuna pausa in questa fascia',

  breakReady: 'La tua prossima pausa è pronta.',
  breaksTodayMicro: (n) => `${plural(n, 'pausa', 'pause')} oggi`,
  takeABreather: 'Prendi fiato.',
  movesCount: (n) => `${n} × 30 sec`,
  sec30: '30 sec',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Inizia pausa',
  startBreakSpoken: 'Avvia una pausa guidata da seduti',
  safetyHome:
    'Usa una sedia stabile, senza rotelle. Muoviti con delicatezza e fermati se senti dolore o capogiri.',
  startWith: 'Inizia con',
  rotate: 'A rotazione',
  quietUntil: (when) => `Silenzio fino alle ${when}`,
  meetingComingUp: 'Riunione in arrivo?',
  resumeSchedule: 'Riprendi programma',
  pauseMinutes: (m) => `Pausa ${m} min`,
  pauseMinutesSpoken: (m) => `Sospendi i promemoria per ${plural(m, 'minuto', 'minuti')}`,
  doneForToday: 'Basta per oggi',
  setWorkHours: 'Imposta orario',
  browseGuides: 'Vedi guide',
  browseGuidesSpoken: 'Mostra tutti i dodici movimenti da seduti',
  browserTrial:
    'Prova nel browser · I promemoria compaiono solo mentre questa pagina è aperta e visibile.',

  seatedGuides: 'Guide da seduti',
  guidesIntro:
    'Piedi ben appoggiati. Respira normalmente e resta in un’ampiezza comoda. Fai solo movimenti che ti risultano confortevoli. Se hai limitazioni, chiedi al tuo medico.',
  chooseArea: (area) => `Scegli: ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Inizia le pause con: ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    n === 1 ? `Manca ${n} secondo in questo movimento` : `Mancano ${n} secondi in questo movimento`,
  sec: 'sec',
  paused: 'In pausa',
  now: 'Ora',
  restWhenYouLike: 'Riposa quando vuoi',
  nextMove: (title) => `Dopo · ${title}`,
  lastMovement: 'Ultimo movimento',
  resume: 'Riprendi',
  pause: 'Pausa',
  swapMove: 'Cambia movimento',
  endEarly: 'Termina ora',
  stopIfUncomfortable: 'Fermati se senti fastidio. Riposa quando vuoi.',
  moveOf: (n, count) => `Movimento ${n} di ${count}`,
  moveAnnouncement: (n, count, title) => `Movimento ${n} di ${count}: ${title}`,

  breakComplete: 'Pausa completata.',
  breaksTodayCount: (n) => (n === 1 ? 'pausa oggi' : 'pause oggi'),
  done: 'Fine',
  doneSpoken: 'Torna alla schermata iniziale',

  lastSevenDays: 'Ultimi sette giorni',
  daysWithABreak: (n) => `${plural(n, 'giorno', 'giorni')} con una pausa`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pausa', 'pause')}`,

  yourWorkday: 'La tua giornata',
  settingsIntroWeb:
    'Prova nel browser. Tieni visibile questa scheda per i promemoria nella pagina.',
  settingsIntro:
    'Promemoria locali e silenziosi. Nessun accesso al calendario. Chiediamo il permesso per le notifiche solo quando salvi con i promemoria attivi.',
  remindersOn: 'Promemoria attivi',
  off: 'No',
  workDays: 'Giorni lavorativi',
  from: (time) => `Dalle ${time}`,
  until: (time) => `Alle ${time}`,
  later: 'Più tardi',
  earlier: 'Prima',
  startLater: 'Inizia un’ora più tardi',
  startEarlier: 'Inizia un’ora prima',
  endLater: 'Termina un’ora più tardi',
  endEarlier: 'Termina un’ora prima',
  remindEvery: 'Ricorda ogni · minuti',
  lunchMuted: 'Pranzo silenzioso · 12–13',
  muteLunch: 'Silenzia pranzo · 12–13',
  scheduleNote:
    'Il primo promemoria arriva un intervallo dopo l’inizio del lavoro. L’ora di fine è silenziosa. Apri l’app ogni settimana e dopo un viaggio per aggiornare fino a 48 avvisi futuri.',
  comingUp: 'In programma',
  noUpcoming: 'Scegli un giorno e imposta una fascia di lavoro più lunga.',
  tapsOn: 'Vibrazione attiva',
  tapsOff: 'Vibrazione disattivata',
  tapsOnSpoken: 'I leggeri tocchi aptici tra i movimenti sono attivi',
  tapsOffSpoken: 'I leggeri tocchi aptici tra i movimenti sono disattivati',
  saveSchedule: 'Salva programma',
  updatingReminders: 'Aggiornamento promemoria…',
  onThisDevice: 'Su questo dispositivo',
  storedNote:
    'Su questo dispositivo vengono salvati solo le impostazioni e gli ultimi 500 orari di completamento. Nessun account.',
  statsNote:
    ' Statistiche d’uso anonime (aperture dell’app, durata delle sessioni, conteggi delle funzioni) vengono inviate al nostro server e restano attive finché non le disattivi qui sotto.',
  privacyPolicy: 'Informativa privacy',
  privacyPolicySpoken: 'Apre l’informativa sulla privacy di DeskBreak nel browser',
  couldNotOpenPrivacy: 'Impossibile aprire l’informativa sulla privacy.',
  shareHistory: 'Condividi cronologia',
  shareHistorySpoken: 'Condivide gli orari di completamento come testo CSV',
  couldNotShare: 'Impossibile condividere la cronologia.',
  clearHistory: 'Cancella cronologia',
  clearTitle: 'Cancellare la cronologia delle pause?',
  clearMessage: (n) =>
    n === 1
      ? `Verrà rimosso da questo dispositivo ${n} orario di pausa salvato. Le impostazioni restano.`
      : `Verranno rimossi da questo dispositivo ${n} orari di pausa salvati. Le impostazioni restano.`,
  clearConfirm: 'Cancella',
  undoClear: 'Annulla cancellazione',
  undoClearSpoken: 'Ripristina la cronologia delle pause appena cancellata',
  historyCleared: 'Cronologia cancellata.',

  channelName: 'Pause silenziose alla scrivania',
  notificationTitle: 'Un momento lontano dallo schermo',
  notificationBody: 'Ti va una pausa da seduti? Apri DeskBreak quando ti è comodo.',
};

export default s;
