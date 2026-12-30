import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const breaks = (n: number): string => plural(n, 'pause', 'pauser');

const spokenAreas: Readonly<Record<string, string>> = {
  Nakke: 'nakken',
  Skuldre: 'skuldrene',
  Hænder: 'hænderne',
  Øjne: 'øjnene',
  Ryg: 'ryggen',
  Ankler: 'anklerne',
};

const s: Strings = {
  areas: ['Nakke', 'Skuldre', 'Hænder', 'Øjne', 'Ryg', 'Ankler'],
  moves: [
    {
      title: 'Et blidt drej',
      detail:
        'Hold skuldrene nede. Drej hovedet lidt til venstre, vend tilbage til midten, og prøv så til højre.',
    },
    {
      title: 'Øre mod skulder',
      detail:
        'Sid rank. Lad det ene øre søge ned mod skulderen, vend tilbage til midten, og skift side. Hold begge skuldre nede.',
    },
    {
      title: 'Åbn brystet',
      detail: 'Sid rank med afslappede arme. Før skuldrene blidt tilbage og ned, og slip så.',
    },
    {
      title: 'Rolige skulderrul',
      detail:
        'Løft skuldrene op mod ørerne, rul dem bagud, og lad dem falde. Hold cirklerne små og jævne.',
    },
    {
      title: 'Fold hænderne ud',
      detail: 'Slap af i håndleddene. Åbn langsomt fingrene, og lad dem så krumme løst igen.',
    },
    {
      title: 'Vend håndfladerne',
      detail:
        'Hvil underarmene på lårene. Vend langsomt håndfladerne opad og derefter nedad. Hold håndleddene bløde.',
    },
    {
      title: 'Se ud i det fjerne',
      detail:
        'Se forbi skærmen på noget langt væk. Blink naturligt. Bliv ved med at kigge til næste signal.',
    },
    {
      title: 'Tegn en rolig cirkel',
      detail:
        'Hold hovedet stille. Tegn en langsom, bred cirkel med øjnene, blink, og kør den anden vej rundt.',
    },
    {
      title: 'Drej i stolen',
      detail:
        'Kryds armene løst. Hold hofterne stille, drej overkroppen lidt til hver side, og vend tilbage til midten.',
    },
    {
      title: 'Stræk til siden',
      detail:
        'Løft den ene arm, og ræk blidt op og over. Hold begge baller på sædet. Sænk armen, og skift side.',
    },
    {
      title: 'Stræk og bøj foden',
      detail:
        'Hold fast i sædet. Stræk det ene ben lidt, peg tæerne væk fra dig, og træk dem så tilbage. Skift fod.',
    },
    {
      title: 'Hæl- og tåløft',
      detail:
        'Fødderne fladt under knæene. Løft begge hæle, sænk dem, og løft så tæerne. Tag det roligt.',
    },
  ],
  cues: {
    'Turn left': 'Drej til venstre',
    'Turn right': 'Drej til højre',
    'Tilt left': 'Hæld til venstre',
    'Tilt right': 'Hæld til højre',
    'Reach left': 'Ræk mod venstre',
    'Reach right': 'Ræk mod højre',
    Hold: 'Hold',
    'Back to center': 'Tilbage til midten',
    'Back and down': 'Tilbage og ned',
    Release: 'Slip',
    Rest: 'Hvil',
    Lift: 'Løft',
    'Roll back': 'Rul bagud',
    'Let them drop': 'Lad dem falde',
    Settle: 'Find ro',
    'Open wide': 'Åbn helt',
    'Curl loosely': 'Krum løst',
    'Palms up': 'Håndflader op',
    'Palms down': 'Håndflader ned',
    'Look far away': 'Se langt væk',
    Blink: 'Blink',
    'Circle slowly': 'Langsom cirkel',
    'Circle back': 'Modsat vej',
    'Lower the arm': 'Sænk armen',
    'Point your toes': 'Stræk tæerne',
    'Draw them back': 'Træk dem tilbage',
    'Switch feet': 'Skift fod',
    'Heels up': 'Hæle op',
    Lower: 'Sænk',
    'Toes up': 'Tæer op',
  },

  reminders: 'Påmindelser',
  cancel: 'Annuller',
  home: 'Hjem',

  temporaryMode: 'Midlertidig tilstand. Lagring og påmindelser er ikke tilgængelige.',
  storageUnavailable: 'Ændringer er midlertidige. Enhedens lager er ikke tilgængeligt.',
  checkNotifications: 'Tjek indstillingerne for notifikationer.',
  remindersBlocked:
    'Påmindelser er blokeret. Tillad notifikationer i systemindstillingerne, eller gem med påmindelser slået fra.',
  checkSystemNotifications: 'Tjek systemets notifikationsindstillinger, og prøv igen.',
  allowOrTurnOff: 'Tillad notifikationer i systemindstillingerne, eller slå påmindelser fra.',
  couldNotSchedule: 'Påmindelserne kunne ikke planlægges. Prøv igen.',
  systemSettings: 'Systemindstillinger',

  updatingSchedule: 'Opdaterer tidsplanen…',
  scheduleUnconfirmed: 'Tidsplan ikke bekræftet',
  remindersOff: 'Påmindelser slået fra',
  nextBreak: (when) => `Næste pause · ${when}`,
  noBreaksInWindow: 'Ingen pauser i tidsrummet',

  breakReady: 'Din næste pause er klar.',
  breaksTodayMicro: (n) => `${breaks(n)} i dag`,
  takeABreather: 'Træk vejret.',
  movesCount: (n) => `${n} × 30 sek.`,
  sec30: '30 sek.',
  min1: '1 min.',
  min3: '3 min.',
  startBreak: 'Start pause',
  startBreakSpoken: 'Starter en guidet siddende pause',
  safetyHome:
    'Brug en stabil stol uden hjul. Bevæg dig blidt, og stop, hvis du mærker smerte eller svimmelhed.',
  startWith: 'Start med',
  rotate: 'Skiftevis',
  quietUntil: (when) => `Stille indtil ${when}`,
  meetingComingUp: 'Møde lige om lidt?',
  resumeSchedule: 'Genoptag tidsplan',
  pauseMinutes: (m) => `Pause ${m} min.`,
  pauseMinutesSpoken: (m) => `Sæt påmindelser på pause i ${plural(m, 'minut', 'minutter')}`,
  doneForToday: 'Færdig i dag',
  setWorkHours: 'Angiv arbejdstid',
  browseGuides: 'Se guider',
  browseGuidesSpoken: 'Viser alle tolv siddende øvelser',
  browserTrial: 'Prøve i browseren · Påmindelser vises kun, mens denne side er åben og synlig.',

  seatedGuides: 'Siddende guider',
  guidesIntro:
    'Fødderne understøttet. Træk vejret normalt, og bliv inden for et behageligt område. Lav kun bevægelser, der føles rare. Spørg din behandler, hvis du har begrænsninger.',
  chooseArea: (area) => `Vælg ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Start pauser med ${spokenAreas[area] ?? area.toLowerCase()}`,

  secondsLeft: (n) => `${plural(n, 'sekund', 'sekunder')} tilbage af øvelsen`,
  sec: 'sek.',
  paused: 'På pause',
  now: 'Nu',
  restWhenYouLike: 'Hvil, når du vil',
  nextMove: (title) => `Næste · ${title}`,
  lastMovement: 'Sidste øvelse',
  resume: 'Fortsæt',
  pause: 'Pause',
  swapMove: 'Skift øvelse',
  endEarly: 'Slut nu',
  stopIfUncomfortable: 'Stop, hvis det er ubehageligt. Hvil, når du vil.',
  moveOf: (n, count) => `Øvelse ${n} af ${count}`,
  moveAnnouncement: (n, count, title) => `Øvelse ${n} af ${count}: ${title}`,

  breakComplete: 'Pausen er slut.',
  breaksTodayCount: (n) => (n === 1 ? 'pause i dag' : 'pauser i dag'),
  done: 'Færdig',
  doneSpoken: 'Går tilbage til startskærmen',

  lastSevenDays: 'Seneste syv dage',
  daysWithABreak: (n) => `${plural(n, 'dag', 'dage')} med pause`,
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'Din arbejdsdag',
  settingsIntroWeb: 'Prøve i browseren. Hold fanen synlig for at få påmindelser på siden.',
  settingsIntro:
    'Stille lokale påmindelser. Ingen adgang til kalenderen. Vi beder kun om tilladelse til notifikationer, når du gemmer med påmindelser slået til.',
  remindersOn: 'Påmindelser til',
  off: 'Fra',
  workDays: 'Arbejdsdage',
  from: (time) => `Fra ${time}`,
  until: (time) => `Til ${time}`,
  later: 'Senere',
  earlier: 'Tidligere',
  startLater: 'Start en time senere',
  startEarlier: 'Start en time tidligere',
  endLater: 'Slut en time senere',
  endEarlier: 'Slut en time tidligere',
  remindEvery: 'Påmind hvert · minut',
  lunchMuted: 'Frokost dæmpet · 12–13',
  muteLunch: 'Dæmp frokost · 12–13',
  scheduleNote:
    'Første påmindelse kommer ét interval efter arbejdsdagens start. I sluttimen er der stille. Åbn appen hver uge og efter rejser for at forny op til 48 kommende påmindelser.',
  comingUp: 'På vej',
  noUpcoming: 'Vælg en dag, og gør arbejdstiden længere.',
  tapsOn: 'Blide tap til',
  tapsOff: 'Blide tap fra',
  tapsOnSpoken: 'Blide haptiske tap mellem øvelserne er slået til',
  tapsOffSpoken: 'Blide haptiske tap mellem øvelserne er slået fra',
  saveSchedule: 'Gem tidsplan',
  updatingReminders: 'Opdaterer påmindelser…',
  onThisDevice: 'På denne enhed',
  storedNote:
    'Kun dine indstillinger og de seneste 500 gennemførelsestidspunkter gemmes på denne enhed. Ingen konto.',
  statsNote:
    ' Anonyme brugsstatistikker (appåbninger, sessionslængde, antal brug af funktioner) sendes til vores egen server og er slået til, indtil du slår dem fra nedenfor.',
  privacyPolicy: 'Privatlivspolitik',
  privacyPolicySpoken: 'Åbner DeskBreaks privatlivspolitik i din browser',
  couldNotOpenPrivacy: 'Privatlivspolitikken kunne ikke åbnes.',
  shareHistory: 'Del historik',
  shareHistorySpoken: 'Deler gennemførelsestidspunkter som CSV-tekst',
  couldNotShare: 'Historikken kunne ikke deles.',
  clearHistory: 'Ryd historik',
  clearTitle: 'Ryd pausehistorikken?',
  clearMessage: (n) =>
    `Dette fjerner ${plural(n, 'gemt pausetidspunkt', 'gemte pausetidspunkter')} fra denne enhed. Indstillingerne bevares.`,
  clearConfirm: 'Ryd',
  undoClear: 'Fortryd rydning',
  undoClearSpoken: 'Gendanner den pausehistorik, du lige har ryddet',
  historyCleared: 'Historikken er ryddet.',

  channelName: 'Stille skrivebordspauser',
  notificationTitle: 'Et øjeblik væk fra skærmen',
  notificationBody: 'Klar til en siddende pause? Åbn DeskBreak, når det passer dig.',
};

export default s;
