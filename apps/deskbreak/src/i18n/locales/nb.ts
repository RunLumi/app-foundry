import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Nakke', 'Skuldre', 'Hender', 'Øyne', 'Rygg', 'Ankler'],
  moves: [
    {
      title: 'En rolig dreining',
      detail:
        'Hold skuldrene lave. Drei hodet litt til venstre, tilbake til midten, og prøv så mot høyre.',
    },
    {
      title: 'Øre mot skulder',
      detail:
        'Sitt rakt. La det ene øret synke mot skulderen, gå tilbake til midten og bytt side. Hold begge skuldrene lave.',
    },
    {
      title: 'Åpne brystet',
      detail: 'Sitt rakt med avslappede armer. Før skuldrene rolig bakover og ned, og slipp.',
    },
    {
      title: 'Rolige skulderrullinger',
      detail:
        'Løft skuldrene mot ørene, rull dem bakover og la dem falle. Hold sirklene små og jevne.',
    },
    {
      title: 'Strekk ut hendene',
      detail: 'Slapp av i håndleddene. Åpne fingrene sakte, og la dem krølle seg løst igjen.',
    },
    {
      title: 'Vend håndflatene',
      detail:
        'Hvil underarmene på lårene. Vend håndflatene sakte opp og så ned. Hold håndleddene myke.',
    },
    {
      title: 'Se langt bort',
      detail:
        'Se forbi skjermen på noe langt unna. Blunk som vanlig. Fortsett å se til neste beskjed.',
    },
    {
      title: 'Tegn en rolig sirkel',
      detail:
        'Hold hodet stille. Tegn en rolig, stor sirkel med øynene, blunk, og gå så motsatt vei.',
    },
    {
      title: 'Vri deg på stolen',
      detail:
        'Kryss armene løst. Hold hoftene i ro og vri overkroppen litt til hver side, tilbake til midten.',
    },
    {
      title: 'Strekk til siden',
      detail:
        'Løft den ene armen og strekk den rolig opp og over. Hold begge setehalvdelene på stolen. Senk, og bytt side.',
    },
    {
      title: 'Strekk og bøy foten',
      detail:
        'Hold i setet. Strekk ut det ene beinet litt, pek tærne fra deg og trekk dem tilbake. Bytt fot.',
    },
    {
      title: 'Hæl- og tåhev',
      detail:
        'Føttene flatt under knærne. Løft begge hælene, senk dem, og løft så tærne. Ta det rolig.',
    },
  ],
  cues: {
    'Turn left': 'Drei til venstre',
    'Turn right': 'Drei til høyre',
    'Tilt left': 'Bøy til venstre',
    'Tilt right': 'Bøy til høyre',
    'Reach left': 'Strekk til venstre',
    'Reach right': 'Strekk til høyre',
    Hold: 'Hold',
    'Back to center': 'Tilbake til midten',
    'Back and down': 'Bakover og ned',
    Release: 'Slipp',
    Rest: 'Hvil',
    Lift: 'Løft',
    'Roll back': 'Rull bakover',
    'Let them drop': 'La dem falle',
    Settle: 'Finn roen',
    'Open wide': 'Åpne helt',
    'Curl loosely': 'Krøll løst',
    'Palms up': 'Håndflatene opp',
    'Palms down': 'Håndflatene ned',
    'Look far away': 'Se langt bort',
    Blink: 'Blunk',
    'Circle slowly': 'Rolig sirkel',
    'Circle back': 'Motsatt vei',
    'Lower the arm': 'Senk armen',
    'Point your toes': 'Pek tærne',
    'Draw them back': 'Trekk tilbake',
    'Switch feet': 'Bytt fot',
    'Heels up': 'Hælene opp',
    Lower: 'Senk',
    'Toes up': 'Tærne opp',
  },

  reminders: 'Påminnelser',
  cancel: 'Avbryt',
  home: 'Hjem',

  temporaryMode: 'Midlertidig modus. Lagring og påminnelser er ikke tilgjengelig.',
  storageUnavailable: 'Endringene er midlertidige. Lagringen på enheten er ikke tilgjengelig.',
  checkNotifications: 'Sjekk varslingsinnstillingene.',
  remindersBlocked:
    'Påminnelser er blokkert. Tillat varsler i systeminnstillingene, eller lagre med påminnelser av.',
  checkSystemNotifications: 'Sjekk systemets varslingsinnstillinger og prøv igjen.',
  allowOrTurnOff: 'Tillat varsler i systeminnstillingene, eller slå av påminnelser.',
  couldNotSchedule: 'Kunne ikke planlegge påminnelser. Prøv igjen.',
  systemSettings: 'Systeminnstillinger',

  updatingSchedule: 'Oppdaterer planen…',
  scheduleUnconfirmed: 'Planen er ubekreftet',
  remindersOff: 'Påminnelser av',
  nextBreak: (when) => `Neste pause · ${when}`,
  noBreaksInWindow: 'Ingen pauser i dette tidsrommet',

  breakReady: 'Neste pause er klar.',
  breaksTodayMicro: (n) => `${plural(n, 'pause', 'pauser')} i dag`,
  takeABreather: 'Ta en pust i bakken.',
  movesCount: (n) => `${n} × 30 sek`,
  sec30: '30 sek',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Start pause',
  startBreakSpoken: 'Starter en veiledet pause mens du sitter',
  safetyHome:
    'Bruk en stabil stol uten hjul. Beveg deg rolig og stopp hvis du kjenner smerte eller blir svimmel.',
  startWith: 'Start med',
  rotate: 'Varier',
  quietUntil: (when) => `Stille til ${when}`,
  meetingComingUp: 'Møte på gang?',
  resumeSchedule: 'Gjenoppta planen',
  pauseMinutes: (m) => `Stopp ${m} min`,
  pauseMinutesSpoken: (m) => `Sett påminnelser på pause i ${plural(m, 'minutt', 'minutter')}`,
  doneForToday: 'Ferdig for dagen',
  setWorkHours: 'Angi arbeidstid',
  browseGuides: 'Se øvelser',
  browseGuidesSpoken: 'Viser alle tolv sittende øvelser',
  browserTrial:
    'Prøveversjon i nettleser · Påminnelser vises bare mens denne siden er åpen og synlig.',

  seatedGuides: 'Sittende øvelser',
  guidesIntro:
    'Føttene støttet. Pust normalt og hold deg innenfor et behagelig utslag. Gjør bare bevegelser som kjennes behagelige. Snakk med helsepersonell hvis du har begrensninger.',
  chooseArea: (area) => `Velg ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Start pausene med ${area.toLowerCase()}`,

  secondsLeft: (n) => `${plural(n, 'sekund', 'sekunder')} igjen av denne øvelsen`,
  sec: 'sek',
  paused: 'Satt på pause',
  now: 'Nå',
  restWhenYouLike: 'Hvil når du vil',
  nextMove: (title) => `Neste · ${title}`,
  lastMovement: 'Siste øvelse',
  resume: 'Fortsett',
  pause: 'Pause',
  swapMove: 'Bytt øvelse',
  endEarly: 'Avslutt nå',
  stopIfUncomfortable: 'Stopp hvis det kjennes ubehagelig. Hvil når du vil.',
  moveOf: (n, count) => `Øvelse ${n} av ${count}`,
  moveAnnouncement: (n, count, title) => `Øvelse ${n} av ${count}: ${title}`,

  breakComplete: 'Pausen er fullført.',
  breaksTodayCount: (n) => (n === 1 ? 'pause i dag' : 'pauser i dag'),
  done: 'Ferdig',
  doneSpoken: 'Går tilbake til startskjermen',

  lastSevenDays: 'Siste sju dager',
  daysWithABreak: (n) => `${plural(n, 'dag', 'dager')} med pause`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pause', 'pauser')}`,

  yourWorkday: 'Arbeidsdagen din',
  settingsIntroWeb: 'Prøveversjon i nettleser. Hold fanen synlig for å få påminnelser på siden.',
  settingsIntro:
    'Stille, lokale påminnelser. Ingen tilgang til kalenderen. Vi ber om varslingstillatelse først når du lagrer med påminnelser på.',
  remindersOn: 'Påminnelser på',
  off: 'Av',
  workDays: 'Arbeidsdager',
  from: (time) => `Fra ${time}`,
  until: (time) => `Til ${time}`,
  later: 'Senere',
  earlier: 'Tidligere',
  startLater: 'Start én time senere',
  startEarlier: 'Start én time tidligere',
  endLater: 'Slutt én time senere',
  endEarlier: 'Slutt én time tidligere',
  remindEvery: 'Påminn hvert · minutt',
  lunchMuted: 'Stille lunsj · 12–13',
  muteLunch: 'Demp lunsj · 12–13',
  scheduleNote:
    'Første påminnelse kommer ett intervall etter arbeidsstart. Sluttimen er stille. Åpne appen hver uke og etter reiser for å fornye opptil 48 kommende varsler.',
  comingUp: 'Kommende',
  noUpcoming: 'Velg en dag og angi en lengre arbeidstid.',
  tapsOn: 'Vibrasjon på',
  tapsOff: 'Vibrasjon av',
  tapsOnSpoken: 'Lette haptiske trykk mellom øvelsene er på',
  tapsOffSpoken: 'Lette haptiske trykk mellom øvelsene er av',
  saveSchedule: 'Lagre planen',
  updatingReminders: 'Oppdaterer påminnelser…',
  onThisDevice: 'På denne enheten',
  storedNote:
    'Bare innstillingene dine og de siste 500 fullføringstidspunktene lagres på denne enheten. Ingen konto.',
  statsNote:
    ' Anonym bruksstatistikk (appåpninger, øktlengde, funksjonstellinger) sendes til vår egen server og er på til du slår den av nedenfor.',
  privacyPolicy: 'Personvernerklæring',
  privacyPolicySpoken: 'Åpner personvernerklæringen for DeskBreak i nettleseren',
  couldNotOpenPrivacy: 'Kunne ikke åpne personvernerklæringen.',
  shareHistory: 'Del historikk',
  shareHistorySpoken: 'Deler fullføringstidspunkter som CSV-tekst',
  couldNotShare: 'Kunne ikke dele historikken.',
  clearHistory: 'Slett historikk',
  clearTitle: 'Slette pausehistorikken?',
  clearMessage: (n) =>
    `Dette fjerner ${plural(n, 'lagret pausetidspunkt', 'lagrede pausetidspunkter')} fra denne enheten. Innstillingene beholdes.`,
  clearConfirm: 'Slett',
  undoClear: 'Angre sletting',
  undoClearSpoken: 'Henter tilbake pausehistorikken du nettopp slettet',
  historyCleared: 'Historikken er slettet.',

  channelName: 'Stille pauser ved pulten',
  notificationTitle: 'Et øyeblikk borte fra skjermen',
  notificationBody: 'Klar for en sittende pause? Åpne DeskBreak når det passer deg.',
};

export default s;
