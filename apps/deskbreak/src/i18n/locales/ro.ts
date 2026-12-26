import type { Strings } from '../types.ts';

/** Romanian adds "de" before the noun when the last two digits are 00 or 20–99 (never for 0). */
const count = (n: number, one: string, many: string): string => {
  if (n === 1) return `${n} ${one}`;
  const rest = n % 100;
  const needsDe = n !== 0 && (rest === 0 || rest >= 20);
  return `${n} ${needsDe ? 'de ' : ''}${many}`;
};

const s: Strings = {
  areas: ['Gât', 'Umeri', 'Mâini', 'Ochi', 'Spate', 'Glezne'],
  moves: [
    {
      title: 'O întoarcere ușoară',
      detail:
        'Ține umerii jos. Întoarce puțin capul spre stânga, revino la centru, apoi încearcă spre dreapta.',
    },
    {
      title: 'Urechea spre umăr',
      detail:
        'Stai drept. Lasă o ureche să coboare spre umăr, revino la centru, apoi schimbă partea. Ține ambii umeri jos.',
    },
    {
      title: 'Deschide pieptul',
      detail: 'Stai drept, cu brațele relaxate. Du ușor umerii înapoi și în jos, apoi relaxează.',
    },
    {
      title: 'Rotiri lente de umeri',
      detail:
        'Ridică umerii spre urechi, rotește-i spre spate, apoi lasă-i să cadă. Fă cercuri mici și line.',
    },
    {
      title: 'Desfă palmele',
      detail: 'Relaxează încheieturile. Deschide încet degetele, apoi lasă-le să se strângă lejer.',
    },
    {
      title: 'Întoarce palmele',
      detail:
        'Sprijină antebrațele pe coapse. Întoarce încet palmele în sus, apoi în jos. Ține încheieturile moi.',
    },
    {
      title: 'Privește în depărtare',
      detail:
        'Uită-te dincolo de ecran, la ceva îndepărtat. Clipește firesc. Privește până la următorul semnal.',
    },
    {
      title: 'Desenează un cerc lent',
      detail:
        'Ține capul nemișcat. Desenează cu ochii un cerc larg și lent, clipește, apoi fă cercul în sens invers.',
    },
    {
      title: 'Răsucire pe scaun',
      detail:
        'Încrucișează lejer brațele. Ține șoldurile nemișcate și răsucește puțin trunchiul în fiecare parte, revenind la centru.',
    },
    {
      title: 'Întindere laterală',
      detail:
        'Ridică un braț și întinde-l ușor în sus și peste cap. Ține ambele șolduri pe scaun. Coboară-l, apoi schimbă partea.',
    },
    {
      title: 'Vârfuri întinse și flexate',
      detail:
        'Ține-te de scaun. Întinde puțin un picior, îndreaptă vârful în față, apoi trage-l spre tine. Schimbă piciorul.',
    },
    {
      title: 'Ridicări de călcâie și vârfuri',
      detail:
        'Tălpile pe podea, sub genunchi. Ridică ambele călcâie, coboară-le, apoi ridică vârfurile. Fără grabă.',
    },
  ],
  cues: {
    'Turn left': 'Întoarce la stânga',
    'Turn right': 'Întoarce la dreapta',
    'Tilt left': 'Înclină la stânga',
    'Tilt right': 'Înclină la dreapta',
    'Reach left': 'Întinde spre stânga',
    'Reach right': 'Întinde spre dreapta',
    Hold: 'Menține',
    'Back to center': 'Înapoi la centru',
    'Back and down': 'Înapoi și jos',
    Release: 'Relaxează',
    Rest: 'Odihnește-te',
    Lift: 'Ridică',
    'Roll back': 'Rotește înapoi',
    'Let them drop': 'Lasă-i să cadă',
    Settle: 'Liniștește-te',
    'Open wide': 'Deschide larg',
    'Curl loosely': 'Strânge lejer',
    'Palms up': 'Palmele în sus',
    'Palms down': 'Palmele în jos',
    'Look far away': 'Privește departe',
    Blink: 'Clipește',
    'Circle slowly': 'Cerc lent',
    'Circle back': 'Cerc invers',
    'Lower the arm': 'Coboară brațul',
    'Point your toes': 'Întinde vârfurile',
    'Draw them back': 'Trage spre tine',
    'Switch feet': 'Schimbă piciorul',
    'Heels up': 'Călcâiele sus',
    Lower: 'Coboară',
    'Toes up': 'Vârfurile sus',
  },

  reminders: 'Mementouri',
  cancel: 'Anulează',
  home: 'Acasă',

  temporaryMode: 'Mod temporar. Salvarea și mementourile nu sunt disponibile.',
  storageUnavailable: 'Modificările sunt temporare. Stocarea dispozitivului nu este disponibilă.',
  checkNotifications: 'Verifică setările de notificări.',
  remindersBlocked:
    'Mementourile sunt blocate. Permite notificările în setările sistemului sau salvează cu mementourile oprite.',
  checkSystemNotifications: 'Verifică setările de notificări ale sistemului și încearcă din nou.',
  allowOrTurnOff: 'Permite notificările în setările sistemului sau oprește mementourile.',
  couldNotSchedule: 'Mementourile nu au putut fi programate. Încearcă din nou.',
  systemSettings: 'Setări sistem',

  updatingSchedule: 'Se actualizează programul…',
  scheduleUnconfirmed: 'Program neconfirmat',
  remindersOff: 'Mementouri oprite',
  nextBreak: (when) => `Următoarea pauză · ${when}`,
  noBreaksInWindow: 'Nicio pauză în acest interval',

  breakReady: 'E timpul pentru următoarea pauză.',
  breaksTodayMicro: (n) => `${count(n, 'pauză', 'pauze')} azi`,
  takeABreather: 'Ia o gură de aer.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Începe pauza',
  startBreakSpoken: 'Începe o pauză ghidată pe scaun',
  safetyHome:
    'Folosește un scaun stabil, fără roți. Mișcă-te ușor și oprește-te dacă simți durere sau amețeală.',
  startWith: 'Începe cu',
  rotate: 'Alternează',
  quietUntil: (when) => `Liniște până la ${when}`,
  meetingComingUp: 'Urmează o ședință?',
  resumeSchedule: 'Reia programul',
  pauseMinutes: (m) => `Pauză ${m} min`,
  pauseMinutesSpoken: (m) => `Suspendă mementourile pentru ${count(m, 'minut', 'minute')}`,
  doneForToday: 'Gata pe azi',
  setWorkHours: 'Setează programul',
  browseGuides: 'Vezi ghidurile',
  browseGuidesSpoken: 'Arată toate cele douăsprezece mișcări pe scaun',
  browserTrial:
    'Probă în browser · Mementourile apar doar cât timp pagina este deschisă și vizibilă.',

  seatedGuides: 'Ghiduri pe scaun',
  guidesIntro:
    'Tălpile sprijinite. Respiră normal și rămâi într-o amplitudine comodă. Fă doar mișcările care ți se par confortabile. Dacă ai restricții, întreabă medicul.',
  chooseArea: (area) => `Alege ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Începe pauzele cu ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${n === 1 ? 'A rămas' : 'Au rămas'} ${count(n, 'secundă', 'secunde')} din această mișcare`,
  sec: 's',
  paused: 'În pauză',
  now: 'Acum',
  restWhenYouLike: 'Odihnește-te când vrei',
  nextMove: (title) => `Urmează · ${title}`,
  lastMovement: 'Ultima mișcare',
  resume: 'Continuă',
  pause: 'Pauză',
  swapMove: 'Schimbă mișcarea',
  endEarly: 'Încheie acum',
  stopIfUncomfortable: 'Oprește-te dacă simți disconfort. Odihnește-te oricând vrei.',
  moveOf: (n, total) => `Mișcarea ${n} din ${total}`,
  moveAnnouncement: (n, total, title) => `Mișcarea ${n} din ${total}: ${title}`,

  breakComplete: 'Pauză încheiată.',
  breaksTodayCount: (n) => {
    if (n === 1) return 'pauză azi';
    const rest = n % 100;
    return n !== 0 && (rest === 0 || rest >= 20) ? 'de pauze azi' : 'pauze azi';
  },
  done: 'Gata',
  doneSpoken: 'Revine la ecranul principal',

  lastSevenDays: 'Ultimele șapte zile',
  daysWithABreak: (n) => `${count(n, 'zi', 'zile')} cu pauză`,
  dayBreaks: (day, n) => `${day}, ${count(n, 'pauză', 'pauze')}`,

  yourWorkday: 'Ziua ta de lucru',
  settingsIntroWeb: 'Probă în browser. Ține această filă vizibilă pentru mementouri în pagină.',
  settingsIntro:
    'Mementouri locale, discrete. Fără acces la calendar. Cerem permisiunea pentru notificări doar când salvezi cu mementourile pornite.',
  remindersOn: 'Mementouri pornite',
  off: 'Oprite',
  workDays: 'Zile lucrătoare',
  from: (time) => `De la ${time}`,
  until: (time) => `Până la ${time}`,
  later: 'Mai târziu',
  earlier: 'Mai devreme',
  startLater: 'Începe cu o oră mai târziu',
  startEarlier: 'Începe cu o oră mai devreme',
  endLater: 'Termină cu o oră mai târziu',
  endEarlier: 'Termină cu o oră mai devreme',
  remindEvery: 'Amintește la fiecare · minute',
  lunchMuted: 'Prânz silențios · 12–13',
  muteLunch: 'Liniște la prânz · 12–13',
  scheduleNote:
    'Primul memento vine după un interval de la începutul lucrului. Ora de final este liniștită. Deschide aplicația săptămânal și după călătorii pentru a reîmprospăta până la 48 de alerte viitoare.',
  comingUp: 'Urmează',
  noUpcoming: 'Alege o zi și setează un interval de lucru mai lung.',
  tapsOn: 'Vibrații pornite',
  tapsOff: 'Vibrații oprite',
  tapsOnSpoken: 'Vibrațiile ușoare dintre mișcări sunt pornite',
  tapsOffSpoken: 'Vibrațiile ușoare dintre mișcări sunt oprite',
  saveSchedule: 'Salvează programul',
  updatingReminders: 'Se actualizează mementourile…',
  onThisDevice: 'Pe acest dispozitiv',
  storedNote:
    'Pe acest dispozitiv se salvează doar setările tale și ultimele 500 de ore de finalizare. Fără cont.',
  statsNote:
    ' Statisticile de utilizare anonime (deschideri ale aplicației, durata sesiunilor, numărul de folosiri ale funcțiilor) ajung pe serverul nostru și sunt active până le oprești mai jos.',
  privacyPolicy: 'Politica de confidențialitate',
  privacyPolicySpoken: 'Deschide politica de confidențialitate DeskBreak în browser',
  couldNotOpenPrivacy: 'Politica de confidențialitate nu a putut fi deschisă.',
  shareHistory: 'Partajează istoricul',
  shareHistorySpoken: 'Partajează orele de finalizare ca text CSV',
  couldNotShare: 'Istoricul nu a putut fi partajat.',
  clearHistory: 'Șterge istoricul',
  clearTitle: 'Ștergi istoricul pauzelor?',
  clearMessage: (n) =>
    `Se ${n === 1 ? 'șterge' : 'șterg'} ${count(n, 'oră de pauză salvată', 'ore de pauză salvate')} de pe acest dispozitiv. Setările rămân.`,
  clearConfirm: 'Șterge',
  undoClear: 'Anulează ștergerea',
  undoClearSpoken: 'Readuce istoricul pauzelor pe care tocmai l-ai șters',
  historyCleared: 'Istoric șters.',

  channelName: 'Pauze discrete la birou',
  notificationTitle: 'O clipă departe de ecran',
  notificationBody: 'Gata pentru o pauză pe scaun? Deschide DeskBreak când îți convine.',
};

export default s;
