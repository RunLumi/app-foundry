import type { Strings } from '../types.ts';

const form = (n: number, one: string, few: string, many: string): string => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
};
const count = (n: number, one: string, few: string, many: string): string =>
  `${n} ${form(n, one, few, many)}`;
const breaks = (n: number): string => count(n, 'pauza', 'pauze', 'pauza');

const s: Strings = {
  areas: ['Vrat', 'Ramena', 'Šake', 'Oči', 'Leđa', 'Gležnjevi'],
  moves: [
    {
      title: 'Nježan okret',
      detail:
        'Ramena držite spuštena. Lagano okrenite glavu ulijevo, vratite se u sredinu pa pokušajte udesno.',
    },
    {
      title: 'Uho prema ramenu',
      detail:
        'Sjedite uspravno. Pustite da se jedno uho približi ramenu, vratite se u sredinu pa promijenite stranu. Oba ramena držite spuštena.',
    },
    {
      title: 'Otvorite prsa',
      detail:
        'Sjedite uspravno, ruku opuštenih. Lagano povucite ramena unatrag i dolje pa ih otpustite.',
    },
    {
      title: 'Spora kruženja ramenima',
      detail:
        'Podignite ramena prema ušima, zakružite unatrag pa ih spustite. Neka krugovi budu mali i glatki.',
    },
    {
      title: 'Otvorite šake',
      detail: 'Opustite zapešća. Polako raširite prste pa ih pustite da se opet opušteno saviju.',
    },
    {
      title: 'Okretanje dlanova',
      detail:
        'Oslonite podlaktice na bedra. Polako okrenite dlanove prema gore pa prema dolje. Zapešća držite mekima.',
    },
    {
      title: 'Pogled u daljinu',
      detail:
        'Pogledajte preko zaslona u nešto daleko. Trepćite prirodno. Gledajte do sljedeće upute.',
    },
    {
      title: 'Nacrtajte spori krug',
      detail:
        'Glavu držite mirno. Očima nacrtajte spor, širok krug, trepnite pa kružite u drugom smjeru.',
    },
    {
      title: 'Okret na stolcu',
      detail:
        'Lagano prekrižite ruke. Kukovi miruju, a gornji dio tijela malo okrenite u svaku stranu i vraćajte se u sredinu.',
    },
    {
      title: 'Istezanje u stranu',
      detail:
        'Podignite jednu ruku i nježno posegnite gore i u stranu. Oba kuka ostaju na sjedalu. Spustite ruku i promijenite stranu.',
    },
    {
      title: 'Ispružite i privucite',
      detail:
        'Držite se za sjedalo. Malo ispružite jednu nogu, usmjerite prste od sebe pa ih privucite. Promijenite nogu.',
    },
    {
      title: 'Dizanje peta i prstiju',
      detail:
        'Stopala ravno ispod koljena. Podignite obje pete, spustite ih pa podignite prste. Polako.',
    },
  ],
  cues: {
    'Turn left': 'Okrenite ulijevo',
    'Turn right': 'Okrenite udesno',
    'Tilt left': 'Nagnite ulijevo',
    'Tilt right': 'Nagnite udesno',
    'Reach left': 'Posegnite ulijevo',
    'Reach right': 'Posegnite udesno',
    Hold: 'Zadržite',
    'Back to center': 'U sredinu',
    'Back and down': 'Natrag i dolje',
    Release: 'Otpustite',
    Rest: 'Odmor',
    Lift: 'Podignite',
    'Roll back': 'Kružite unatrag',
    'Let them drop': 'Pustite dolje',
    Settle: 'Smirite se',
    'Open wide': 'Široko otvorite',
    'Curl loosely': 'Opušteno savijte',
    'Palms up': 'Dlanovi gore',
    'Palms down': 'Dlanovi dolje',
    'Look far away': 'Gledajte daleko',
    Blink: 'Trepnite',
    'Circle slowly': 'Polako kružite',
    'Circle back': 'Kružite natrag',
    'Lower the arm': 'Spustite ruku',
    'Point your toes': 'Ispružite prste',
    'Draw them back': 'Privucite ih',
    'Switch feet': 'Druga noga',
    'Heels up': 'Pete gore',
    Lower: 'Spustite',
    'Toes up': 'Prsti gore',
  },

  reminders: 'Podsjetnici',
  cancel: 'Odustani',
  home: 'Početna',

  temporaryMode: 'Privremeni način rada. Spremanje i podsjetnici nisu dostupni.',
  storageUnavailable: 'Promjene su privremene. Pohrana uređaja nije dostupna.',
  checkNotifications: 'Provjerite postavke obavijesti.',
  remindersBlocked:
    'Podsjetnici su blokirani. Dopustite obavijesti u postavkama sustava ili spremite s isključenim podsjetnicima.',
  checkSystemNotifications: 'Provjerite postavke obavijesti sustava i pokušajte ponovno.',
  allowOrTurnOff: 'Dopustite obavijesti u postavkama sustava ili isključite podsjetnike.',
  couldNotSchedule: 'Podsjetnike nije bilo moguće zakazati. Pokušajte ponovno.',
  systemSettings: 'Postavke sustava',

  updatingSchedule: 'Ažuriranje rasporeda…',
  scheduleUnconfirmed: 'Raspored nije potvrđen',
  remindersOff: 'Podsjetnici isključeni',
  nextBreak: (when) => `Sljedeća pauza · ${when}`,
  noBreaksInWindow: 'Nema pauza u ovom razdoblju',

  breakReady: 'Vrijeme je za sljedeću pauzu.',
  breaksTodayMicro: (n) => `${breaks(n)} danas`,
  takeABreather: 'Predahnite.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Započni pauzu',
  startBreakSpoken: 'Pokreće vođenu pauzu u sjedećem položaju',
  safetyHome:
    'Koristite stabilan stolac bez kotačića. Krećite se nježno i stanite ako osjetite bol ili vrtoglavicu.',
  startWith: 'Počni s',
  rotate: 'Izmjenjuj',
  quietUntil: (when) => `Tišina do ${when}`,
  meetingComingUp: 'Uskoro sastanak?',
  resumeSchedule: 'Nastavi raspored',
  pauseMinutes: (m) => `Pauziraj ${m} min`,
  pauseMinutesSpoken: (m) => `Pauziraj podsjetnike na ${count(m, 'minutu', 'minute', 'minuta')}`,
  doneForToday: 'Gotovo za danas',
  setWorkHours: 'Postavi radno vrijeme',
  browseGuides: 'Pregledaj vodiče',
  browseGuidesSpoken: 'Prikazuje svih dvanaest vježbi u sjedećem položaju',
  browserTrial:
    'Probna verzija u pregledniku · Podsjetnici se prikazuju samo dok je stranica otvorena i vidljiva.',

  seatedGuides: 'Sjedeće vježbe',
  guidesIntro:
    'Stopala oslonjena. Dišite normalno i ostanite u ugodnom rasponu. Radite samo pokrete koji su vam ugodni. Ako imate ograničenja, posavjetujte se s liječnikom.',
  chooseArea: (area) => `Odaberi: ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Započinji pauze područjem: ${area.toLowerCase()}`,

  secondsLeft: (n) => `Još ${count(n, 'sekunda', 'sekunde', 'sekundi')} u ovoj vježbi`,
  sec: 's',
  paused: 'Pauzirano',
  now: 'Sada',
  restWhenYouLike: 'Odmorite kad želite',
  nextMove: (title) => `Slijedi · ${title}`,
  lastMovement: 'Posljednja vježba',
  resume: 'Nastavi',
  pause: 'Pauziraj',
  swapMove: 'Zamijeni vježbu',
  endEarly: 'Završi ranije',
  stopIfUncomfortable: 'Stanite ako vam je neugodno. Odmorite kad god želite.',
  moveOf: (n, total) => `Vježba ${n} od ${total}`,
  moveAnnouncement: (n, total, title) => `Vježba ${n} od ${total}: ${title}`,

  breakComplete: 'Pauza je gotova.',
  breaksTodayCount: (n) => `${form(n, 'pauza', 'pauze', 'pauza')} danas`,
  done: 'Gotovo',
  doneSpoken: 'Vraća na početni zaslon',

  lastSevenDays: 'Posljednjih sedam dana',
  daysWithABreak: (n) => `${count(n, 'dan', 'dana', 'dana')} s pauzom`,
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'Vaš radni dan',
  settingsIntroWeb:
    'Probna verzija u pregledniku. Držite ovu karticu vidljivom za podsjetnike na stranici.',
  settingsIntro:
    'Tihi lokalni podsjetnici. Bez pristupa kalendaru. Dopuštenje za obavijesti tražimo samo kad spremite s uključenim podsjetnicima.',
  remindersOn: 'Podsjetnici uključeni',
  off: 'Isključeno',
  workDays: 'Radni dani',
  from: (time) => `Od ${time}`,
  until: (time) => `Do ${time}`,
  later: 'Kasnije',
  earlier: 'Ranije',
  startLater: 'Počni sat vremena kasnije',
  startEarlier: 'Počni sat vremena ranije',
  endLater: 'Završi sat vremena kasnije',
  endEarlier: 'Završi sat vremena ranije',
  remindEvery: 'Podsjeti svakih · minuta',
  lunchMuted: 'Ručak utišan · 12–13',
  muteLunch: 'Utišaj ručak · 12–13',
  scheduleNote:
    'Prvi podsjetnik stiže jedan razmak nakon početka rada. Završni sat je tih. Otvorite aplikaciju jednom tjedno i nakon putovanja kako biste osvježili do 48 nadolazećih obavijesti.',
  comingUp: 'Uskoro',
  noUpcoming: 'Odaberite dan i produljite radno razdoblje.',
  tapsOn: 'Dodiri uključeni',
  tapsOff: 'Dodiri isključeni',
  tapsOnSpoken: 'Nježni vibracijski dodiri između vježbi su uključeni',
  tapsOffSpoken: 'Nježni vibracijski dodiri između vježbi su isključeni',
  saveSchedule: 'Spremi raspored',
  updatingReminders: 'Ažuriranje podsjetnika…',
  onThisDevice: 'Na ovom uređaju',
  storedNote:
    'Na ovom se uređaju spremaju samo vaše postavke i posljednjih 500 vremena dovršenih pauza. Bez računa.',
  statsNote:
    ' Anonimna statistika korištenja (otvaranja aplikacije, trajanje sesije, broj korištenja značajki) šalje se na naš vlastiti poslužitelj i uključena je dok je ne isključite u nastavku.',
  privacyPolicy: 'Pravila privatnosti',
  privacyPolicySpoken: 'Otvara pravila privatnosti aplikacije DeskBreak u pregledniku',
  couldNotOpenPrivacy: 'Pravila privatnosti nije bilo moguće otvoriti.',
  shareHistory: 'Podijeli povijest',
  shareHistorySpoken: 'Dijeli vremena dovršenih pauza kao CSV tekst',
  couldNotShare: 'Povijest nije bilo moguće podijeliti.',
  clearHistory: 'Izbriši povijest',
  clearTitle: 'Izbrisati povijest pauza?',
  clearMessage: (n) =>
    `Ovime se s ovog uređaja uklanja ${count(n, 'spremljeno vrijeme pauze', 'spremljena vremena pauza', 'spremljenih vremena pauza')}. Postavke ostaju.`,
  clearConfirm: 'Izbriši',
  undoClear: 'Poništi brisanje',
  undoClearSpoken: 'Vraća povijest pauza koju ste upravo izbrisali',
  historyCleared: 'Povijest je izbrisana.',

  channelName: 'Tihe pauze za stolom',
  notificationTitle: 'Trenutak dalje od zaslona',
  notificationBody: 'Jeste li za pauzu u sjedećem položaju? Otvorite DeskBreak kad vam odgovara.',
};

export default s;
