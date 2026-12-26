import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Nek', 'Schouders', 'Handen', 'Ogen', 'Rug', 'Enkels'],
  moves: [
    {
      title: 'Rustig draaien',
      detail:
        'Houd je schouders laag. Draai je hoofd een beetje naar links, terug naar het midden en probeer dan rechts.',
    },
    {
      title: 'Oor naar schouder',
      detail:
        'Zit rechtop. Laat één oor richting je schouder zakken, ga terug naar het midden en wissel van kant. Houd beide schouders laag.',
    },
    {
      title: 'Borst openen',
      detail:
        'Zit rechtop met ontspannen armen. Breng je schouders rustig naar achteren en omlaag en laat weer los.',
    },
    {
      title: 'Rustig schouderrollen',
      detail:
        'Til je schouders op naar je oren, rol ze naar achteren en laat ze zakken. Houd de cirkels klein en vloeiend.',
    },
    {
      title: 'Handen openen',
      detail: 'Ontspan je polsen. Open langzaam je vingers en laat ze weer losjes krullen.',
    },
    {
      title: 'Handpalmen draaien',
      detail:
        'Leg je onderarmen op je bovenbenen. Draai je handpalmen langzaam omhoog en dan omlaag. Houd je polsen soepel.',
    },
    {
      title: 'In de verte kijken',
      detail:
        'Kijk voorbij je scherm naar iets ver weg. Knipper gewoon. Blijf kijken tot de volgende aanwijzing.',
    },
    {
      title: 'Langzame cirkel',
      detail:
        'Houd je hoofd stil. Trek met je ogen een langzame, ruime cirkel, knipper en ga dan de andere kant op.',
    },
    {
      title: 'Draaien op je stoel',
      detail:
        'Kruis je armen losjes. Houd je heupen stil, draai je bovenlichaam een beetje naar beide kanten en keer terug.',
    },
    {
      title: 'Zijwaarts reiken',
      detail:
        'Til één arm op en reik rustig omhoog en opzij. Houd beide billen op de zitting. Laat zakken en wissel van kant.',
    },
    {
      title: 'Voet strekken',
      detail:
        'Houd de zitting vast. Strek één been een stukje, wijs je tenen van je af en trek ze terug. Wissel van voet.',
    },
    {
      title: 'Hielen en tenen heffen',
      detail:
        'Voeten plat onder je knieën. Til beide hielen op, zet ze neer en til dan je tenen op. Doe het rustig.',
    },
  ],
  cues: {
    'Turn left': 'Draai naar links',
    'Turn right': 'Draai naar rechts',
    'Tilt left': 'Kantel naar links',
    'Tilt right': 'Kantel naar rechts',
    'Reach left': 'Reik naar links',
    'Reach right': 'Reik naar rechts',
    Hold: 'Vasthouden',
    'Back to center': 'Terug naar midden',
    'Back and down': 'Naar achter, omlaag',
    Release: 'Loslaten',
    Rest: 'Rust',
    Lift: 'Optillen',
    'Roll back': 'Rol naar achteren',
    'Let them drop': 'Laat ze zakken',
    Settle: 'Kom tot rust',
    'Open wide': 'Wijd openen',
    'Curl loosely': 'Losjes krullen',
    'Palms up': 'Handpalmen omhoog',
    'Palms down': 'Handpalmen omlaag',
    'Look far away': 'Kijk ver weg',
    Blink: 'Knipperen',
    'Circle slowly': 'Langzame cirkel',
    'Circle back': 'Andere kant op',
    'Lower the arm': 'Arm omlaag',
    'Point your toes': 'Tenen wijzen',
    'Draw them back': 'Trek terug',
    'Switch feet': 'Wissel van voet',
    'Heels up': 'Hielen omhoog',
    Lower: 'Omlaag',
    'Toes up': 'Tenen omhoog',
  },

  reminders: 'Herinneringen',
  cancel: 'Annuleer',
  home: 'Home',

  temporaryMode: 'Tijdelijke modus. Opslaan en herinneringen zijn niet beschikbaar.',
  storageUnavailable: 'Wijzigingen zijn tijdelijk. De opslag van het apparaat is niet beschikbaar.',
  checkNotifications: 'Controleer de meldingsinstellingen.',
  remindersBlocked:
    'Herinneringen zijn geblokkeerd. Sta meldingen toe in de systeeminstellingen of sla op met herinneringen uit.',
  checkSystemNotifications:
    'Controleer de meldingsinstellingen van je systeem en probeer het opnieuw.',
  allowOrTurnOff: 'Sta meldingen toe in de systeeminstellingen of zet herinneringen uit.',
  couldNotSchedule: 'Herinneringen konden niet worden gepland. Probeer het opnieuw.',
  systemSettings: 'Systeeminstellingen',

  updatingSchedule: 'Schema bijwerken…',
  scheduleUnconfirmed: 'Schema niet bevestigd',
  remindersOff: 'Herinneringen uit',
  nextBreak: (when) => `Volgende pauze · ${when}`,
  noBreaksInWindow: 'Geen pauzes in deze periode',

  breakReady: 'Je volgende pauze staat klaar.',
  breaksTodayMicro: (n) => `${plural(n, 'pauze', 'pauzes')} vandaag`,
  takeABreather: 'Even op adem komen.',
  movesCount: (n) => `${n} × 30 sec`,
  sec30: '30 sec',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Start pauze',
  startBreakSpoken: 'Start een begeleide pauze terwijl je zit',
  safetyHome:
    'Gebruik een stevige stoel zonder wielen. Beweeg rustig en stop als je pijn voelt of duizelig wordt.',
  startWith: 'Begin met',
  rotate: 'Afwisselen',
  quietUntil: (when) => `Stil tot ${when}`,
  meetingComingUp: 'Zo een vergadering?',
  resumeSchedule: 'Schema hervatten',
  pauseMinutes: (m) => `Pauzeer ${m}m`,
  pauseMinutesSpoken: (m) => `Pauzeer herinneringen ${plural(m, 'minuut', 'minuten')}`,
  doneForToday: 'Klaar voor vandaag',
  setWorkHours: 'Werktijden instellen',
  browseGuides: 'Oefeningen bekijken',
  browseGuidesSpoken: 'Toont alle twaalf zittende bewegingen',
  browserTrial:
    'Proefversie in de browser · Herinneringen verschijnen alleen als deze pagina open en zichtbaar is.',

  seatedGuides: 'Zittende oefeningen',
  guidesIntro:
    'Voeten ondersteund. Adem normaal en blijf binnen een gemakkelijk bereik. Doe alleen bewegingen die prettig aanvoelen. Overleg met je zorgverlener als je beperkingen hebt.',
  chooseArea: (area) => `Kies ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Begin pauzes met ${area.toLowerCase()}`,

  secondsLeft: (n) => `Nog ${plural(n, 'seconde', 'seconden')} in deze beweging`,
  sec: 'sec',
  paused: 'Gepauzeerd',
  now: 'Nu',
  restWhenYouLike: 'Rust wanneer je wilt',
  nextMove: (title) => `Hierna · ${title}`,
  lastMovement: 'Laatste beweging',
  resume: 'Hervat',
  pause: 'Pauzeer',
  swapMove: 'Andere beweging',
  endEarly: 'Eerder stoppen',
  stopIfUncomfortable: 'Stop als het onprettig voelt. Rust wanneer je wilt.',
  moveOf: (n, count) => `Beweging ${n} van ${count}`,
  moveAnnouncement: (n, count, title) => `Beweging ${n} van ${count}: ${title}`,

  breakComplete: 'Pauze voltooid.',
  breaksTodayCount: (n) => (n === 1 ? 'pauze vandaag' : 'pauzes vandaag'),
  done: 'Klaar',
  doneSpoken: 'Gaat terug naar het beginscherm',

  lastSevenDays: 'Laatste zeven dagen',
  daysWithABreak: (n) => `${plural(n, 'dag', 'dagen')} met een pauze`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pauze', 'pauzes')}`,

  yourWorkday: 'Je werkdag',
  settingsIntroWeb:
    'Proefversie in de browser. Houd dit tabblad zichtbaar voor herinneringen op de pagina.',
  settingsIntro:
    'Stille, lokale herinneringen. Geen toegang tot je agenda. We vragen alleen toestemming voor meldingen als je opslaat met herinneringen aan.',
  remindersOn: 'Herinneringen aan',
  off: 'Uit',
  workDays: 'Werkdagen',
  from: (time) => `Van ${time}`,
  until: (time) => `Tot ${time}`,
  later: 'Later',
  earlier: 'Eerder',
  startLater: 'Een uur later beginnen',
  startEarlier: 'Een uur eerder beginnen',
  endLater: 'Een uur later eindigen',
  endEarlier: 'Een uur eerder eindigen',
  remindEvery: 'Herinner elke · minuten',
  lunchMuted: 'Lunch stil · 12–13',
  muteLunch: 'Lunch dempen · 12–13',
  scheduleNote:
    'De eerste herinnering komt één interval na je werkbegin. Het einduur blijft stil. Open de app wekelijks en na een reis om tot 48 komende meldingen te vernieuwen.',
  comingUp: 'Binnenkort',
  noUpcoming: 'Kies een dag en stel een langere werkperiode in.',
  tapsOn: 'Tikjes aan',
  tapsOff: 'Tikjes uit',
  tapsOnSpoken: 'Zachte trillingen tussen bewegingen staan aan',
  tapsOffSpoken: 'Zachte trillingen tussen bewegingen staan uit',
  saveSchedule: 'Schema opslaan',
  updatingReminders: 'Herinneringen bijwerken…',
  onThisDevice: 'Op dit apparaat',
  storedNote:
    'Alleen je instellingen en de laatste 500 voltooiingstijden worden op dit apparaat bewaard. Geen account.',
  statsNote:
    ' Anonieme gebruiksstatistieken (app-openingen, sessieduur, functietellingen) gaan naar onze eigen server en staan aan tot je ze hieronder uitzet.',
  privacyPolicy: 'Privacybeleid',
  privacyPolicySpoken: 'Opent het privacybeleid van DeskBreak in je browser',
  couldNotOpenPrivacy: 'Het privacybeleid kon niet worden geopend.',
  shareHistory: 'Geschiedenis delen',
  shareHistorySpoken: 'Deelt voltooiingstijden als CSV-tekst',
  couldNotShare: 'De geschiedenis kon niet worden gedeeld.',
  clearHistory: 'Geschiedenis wissen',
  clearTitle: 'Pauzegeschiedenis wissen?',
  clearMessage: (n) =>
    `Hiermee verwijder je ${plural(n, 'opgeslagen pauzetijd', 'opgeslagen pauzetijden')} van dit apparaat. Instellingen blijven behouden.`,
  clearConfirm: 'Wissen',
  undoClear: 'Wissen ongedaan',
  undoClearSpoken: 'Zet de zojuist gewiste pauzegeschiedenis terug',
  historyCleared: 'Geschiedenis gewist.',

  channelName: 'Stille bureaupauzes',
  notificationTitle: 'Even weg van het scherm',
  notificationBody: 'Tijd voor een zittende pauze? Open DeskBreak wanneer het jou uitkomt.',
};

export default s;
