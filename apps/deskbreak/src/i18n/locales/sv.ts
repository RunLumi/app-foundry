import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Nacke', 'Axlar', 'Händer', 'Ögon', 'Rygg', 'Fotleder'],
  moves: [
    {
      title: 'En mjuk vridning',
      detail:
        'Håll axlarna sänkta. Vrid huvudet lite åt vänster, gå tillbaka till mitten och prova sedan åt höger.',
    },
    {
      title: 'Örat mot axeln',
      detail:
        'Sitt upprätt. Låt ena örat sjunka mot axeln, gå tillbaka till mitten och byt sida. Håll båda axlarna sänkta.',
    },
    {
      title: 'Öppna bröstkorgen',
      detail:
        'Sitt upprätt med avslappnade armar. För axlarna mjukt bakåt och nedåt och släpp sedan.',
    },
    {
      title: 'Långsamma axelrullningar',
      detail:
        'Lyft axlarna mot öronen, rulla dem bakåt och låt dem falla. Håll cirklarna små och jämna.',
    },
    {
      title: 'Sträck ut händerna',
      detail: 'Slappna av i handlederna. Öppna fingrarna långsamt och låt dem sedan böjas löst.',
    },
    {
      title: 'Vänd handflatorna',
      detail:
        'Vila underarmarna på låren. Vänd långsamt handflatorna uppåt och sedan nedåt. Håll handlederna mjuka.',
    },
    {
      title: 'Titta långt bort',
      detail:
        'Se förbi skärmen på något långt borta. Blinka naturligt. Fortsätt titta tills nästa signal.',
    },
    {
      title: 'Rita en långsam cirkel',
      detail:
        'Håll huvudet stilla. Följ en långsam, vid cirkel med ögonen, blinka och gå sedan åt andra hållet.',
    },
    {
      title: 'Vrid dig på stolen',
      detail:
        'Korsa armarna löst. Håll höfterna stilla och vrid överkroppen lite åt varje håll, tillbaka till mitten emellan.',
    },
    {
      title: 'Sträck åt sidan',
      detail:
        'Lyft ena armen och sträck den mjukt upp och över. Håll båda höfterna kvar på sitsen. Sänk armen och byt sida.',
    },
    {
      title: 'Sträck och böj foten',
      detail:
        'Håll i sitsen. Sträck fram ena benet lite, peka med tårna och dra dem sedan mot dig. Byt fot.',
    },
    {
      title: 'Häl- och tålyft',
      detail:
        'Fötterna platt under knäna. Lyft båda hälarna, sänk dem och lyft sedan tårna. Ta det lugnt.',
    },
  ],
  cues: {
    'Turn left': 'Vrid åt vänster',
    'Turn right': 'Vrid åt höger',
    'Tilt left': 'Luta åt vänster',
    'Tilt right': 'Luta åt höger',
    'Reach left': 'Sträck åt vänster',
    'Reach right': 'Sträck åt höger',
    Hold: 'Håll kvar',
    'Back to center': 'Tillbaka till mitten',
    'Back and down': 'Bakåt och nedåt',
    Release: 'Släpp',
    Rest: 'Vila',
    Lift: 'Lyft',
    'Roll back': 'Rulla bakåt',
    'Let them drop': 'Låt dem falla',
    Settle: 'Landa',
    'Open wide': 'Öppna stort',
    'Curl loosely': 'Böj löst',
    'Palms up': 'Handflatorna upp',
    'Palms down': 'Handflatorna ned',
    'Look far away': 'Titta långt bort',
    Blink: 'Blinka',
    'Circle slowly': 'Cirkla långsamt',
    'Circle back': 'Cirkla tillbaka',
    'Lower the arm': 'Sänk armen',
    'Point your toes': 'Peka med tårna',
    'Draw them back': 'Dra tillbaka',
    'Switch feet': 'Byt fot',
    'Heels up': 'Hälarna upp',
    Lower: 'Sänk',
    'Toes up': 'Tårna upp',
  },

  reminders: 'Påminnelser',
  cancel: 'Avbryt',
  home: 'Hem',

  temporaryMode: 'Tillfälligt läge. Sparning och påminnelser är inte tillgängliga.',
  storageUnavailable: 'Ändringarna är tillfälliga. Enhetens lagring är inte tillgänglig.',
  checkNotifications: 'Kontrollera notisinställningarna.',
  remindersBlocked:
    'Påminnelserna är blockerade. Tillåt notiser i systeminställningarna eller spara med påminnelser avstängda.',
  checkSystemNotifications: 'Kontrollera systemets notisinställningar och försök igen.',
  allowOrTurnOff: 'Tillåt notiser i systeminställningarna eller stäng av påminnelserna.',
  couldNotSchedule: 'Påminnelserna kunde inte schemaläggas. Försök igen.',
  systemSettings: 'Systeminställningar',

  updatingSchedule: 'Uppdaterar schemat…',
  scheduleUnconfirmed: 'Schemat obekräftat',
  remindersOff: 'Påminnelser av',
  nextBreak: (when) => `Nästa paus · ${when}`,
  noBreaksInWindow: 'Inga pauser i det här fönstret',

  breakReady: 'Dags för nästa paus.',
  breaksTodayMicro: (n) => `${plural(n, 'paus', 'pauser')} i dag`,
  takeABreather: 'Hämta andan.',
  movesCount: (n) => `${n} × 30 sek`,
  sec30: '30 sek',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Starta paus',
  startBreakSpoken: 'Startar en guidad sittande paus',
  safetyHome:
    'Använd en stadig stol utan hjul. Rör dig mjukt och sluta om du får ont eller blir yr.',
  startWith: 'Börja med',
  rotate: 'Växla',
  quietUntil: (when) => `Tyst till ${when}`,
  meetingComingUp: 'Möte på gång?',
  resumeSchedule: 'Återuppta schemat',
  pauseMinutes: (m) => `Pausa ${m} min`,
  pauseMinutesSpoken: (m) => `Pausa påminnelserna i ${plural(m, 'minut', 'minuter')}`,
  doneForToday: 'Klart för dagen',
  setWorkHours: 'Ange arbetstid',
  browseGuides: 'Visa guider',
  browseGuidesSpoken: 'Visar alla tolv sittande rörelser',
  browserTrial:
    'Provversion i webbläsaren · Påminnelser visas bara när den här sidan är öppen och synlig.',

  seatedGuides: 'Sittande guider',
  guidesIntro:
    'Fötterna med stöd. Andas normalt och håll dig inom ett lätt rörelseomfång. Gör bara rörelser som känns bekväma. Rådfråga vården om du har begränsningar.',
  chooseArea: (area) => `Välj ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Börja pauserna med ${area.toLowerCase()}`,

  secondsLeft: (n) => `${plural(n, 'sekund', 'sekunder')} kvar av rörelsen`,
  sec: 'sek',
  paused: 'Pausad',
  now: 'Nu',
  restWhenYouLike: 'Vila när du vill',
  nextMove: (title) => `Härnäst · ${title}`,
  lastMovement: 'Sista rörelsen',
  resume: 'Fortsätt',
  pause: 'Pausa',
  swapMove: 'Byt rörelse',
  endEarly: 'Avsluta nu',
  stopIfUncomfortable: 'Sluta om det känns obekvämt. Vila när du vill.',
  moveOf: (n, count) => `Rörelse ${n} av ${count}`,
  moveAnnouncement: (n, count, title) => `Rörelse ${n} av ${count}: ${title}`,

  breakComplete: 'Pausen är klar.',
  breaksTodayCount: (n) => (n === 1 ? 'paus i dag' : 'pauser i dag'),
  done: 'Klar',
  doneSpoken: 'Går tillbaka till startskärmen',

  lastSevenDays: 'Senaste sju dagarna',
  daysWithABreak: (n) => `${plural(n, 'dag', 'dagar')} med paus`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'paus', 'pauser')}`,

  yourWorkday: 'Din arbetsdag',
  settingsIntroWeb:
    'Provversion i webbläsaren. Håll fliken synlig för att få påminnelser på sidan.',
  settingsIntro:
    'Tysta lokala påminnelser. Ingen kalenderåtkomst. Vi ber om notisbehörighet först när du sparar med påminnelser på.',
  remindersOn: 'Påminnelser på',
  off: 'Av',
  workDays: 'Arbetsdagar',
  from: (time) => `Från ${time}`,
  until: (time) => `Till ${time}`,
  later: 'Senare',
  earlier: 'Tidigare',
  startLater: 'Börja en timme senare',
  startEarlier: 'Börja en timme tidigare',
  endLater: 'Sluta en timme senare',
  endEarlier: 'Sluta en timme tidigare',
  remindEvery: 'Påminn varje · minuter',
  lunchMuted: 'Tyst lunch · 12–13',
  muteLunch: 'Tysta lunchen · 12–13',
  scheduleNote:
    'Första påminnelsen kommer ett intervall efter arbetsdagens start. Sluttimmen är tyst. Öppna appen varje vecka och efter resor för att förnya upp till 48 kommande påminnelser.',
  comingUp: 'På gång',
  noUpcoming: 'Välj en dag och ange en längre arbetstid.',
  tapsOn: 'Mjuka vibrationer på',
  tapsOff: 'Mjuka vibrationer av',
  tapsOnSpoken: 'Mjuka vibrationer mellan rörelserna är på',
  tapsOffSpoken: 'Mjuka vibrationer mellan rörelserna är av',
  saveSchedule: 'Spara schema',
  updatingReminders: 'Uppdaterar påminnelser…',
  onThisDevice: 'På den här enheten',
  storedNote:
    'Bara dina inställningar och de 500 senaste slutförandetiderna sparas på den här enheten. Inget konto.',
  statsNote:
    ' Anonym användningsstatistik (appstarter, sessionslängd, antal gånger funktioner används) skickas till vår egen server och är på tills du stänger av den nedan.',
  privacyPolicy: 'Integritetspolicy',
  privacyPolicySpoken: 'Öppnar DeskBreaks integritetspolicy i webbläsaren',
  couldNotOpenPrivacy: 'Det gick inte att öppna integritetspolicyn.',
  shareHistory: 'Dela historik',
  shareHistorySpoken: 'Delar slutförandetiderna som CSV-text',
  couldNotShare: 'Det gick inte att dela historiken.',
  clearHistory: 'Rensa historik',
  clearTitle: 'Rensa paushistoriken?',
  clearMessage: (n) =>
    `Detta tar bort ${plural(n, 'sparad paustid', 'sparade paustider')} från den här enheten. Inställningarna finns kvar.`,
  clearConfirm: 'Rensa',
  undoClear: 'Ångra rensning',
  undoClearSpoken: 'Återställer paushistoriken du just rensade',
  historyCleared: 'Historiken är rensad.',

  channelName: 'Tysta skrivbordspauser',
  notificationTitle: 'En stund bort från skärmen',
  notificationBody: 'Redo för en sittande paus? Öppna DeskBreak när det passar dig.',
};

export default s;
