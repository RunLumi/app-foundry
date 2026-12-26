import type { Strings } from '../types.ts';

const form = (n: number, one: string, few: string, many: string): string =>
  n === 1 ? one : n >= 2 && n <= 4 ? few : many;
const count = (n: number, one: string, few: string, many: string): string =>
  `${n} ${form(n, one, few, many)}`;

const s: Strings = {
  areas: ['Krk', 'Ramená', 'Ruky', 'Oči', 'Chrbát', 'Členky'],
  moves: [
    {
      title: 'Jemné otočenie',
      detail:
        'Ramená nechajte dole. Otočte hlavu trochu doľava, vráťte sa do stredu a potom skúste doprava.',
    },
    {
      title: 'Ucho k ramenu',
      detail:
        'Seďte vzpriamene. Nechajte jedno ucho klesnúť k ramenu, vráťte sa do stredu a vymeňte stranu. Obe ramená nechajte dole.',
    },
    {
      title: 'Otvorte hrudník',
      detail:
        'Seďte vzpriamene s uvoľnenými rukami. Zľahka stiahnite ramená dozadu a dole, potom povoľte.',
    },
    {
      title: 'Pomalé krúženie ramenami',
      detail:
        'Zdvihnite ramená k ušiam, pretočte ich dozadu a nechajte klesnúť. Kruhy robte malé a plynulé.',
    },
    {
      title: 'Roztvorte dlane',
      detail: 'Uvoľnite zápästia. Pomaly roztvorte prsty a potom ich nechajte voľne pokrčiť.',
    },
    {
      title: 'Otáčanie dlaní',
      detail:
        'Predlaktia si oprite o stehná. Pomaly otočte dlane nahor a potom nadol. Zápästia nechajte mäkké.',
    },
    {
      title: 'Pohľad do diaľky',
      detail:
        'Pozrite sa ponad obrazovku na niečo vzdialené. Prirodzene žmurkajte. Pozerajte sa až do ďalšieho pokynu.',
    },
    {
      title: 'Pomalý kruh očami',
      detail:
        'Hlavu nechajte v pokoji. Očami opíšte pomalý široký kruh, zažmurkajte a krúžte opačným smerom.',
    },
    {
      title: 'Otočenie na stoličke',
      detail:
        'Voľne prekrížte ruky. Boky nechajte v pokoji, trup trochu otočte na každú stranu a vracajte sa do stredu.',
    },
    {
      title: 'Úklon s natiahnutou rukou',
      detail:
        'Zdvihnite jednu ruku a zľahka sa natiahnite hore a do strany. Oba boky ostávajú na sedadle. Ruku spustite a vymeňte stranu.',
    },
    {
      title: 'Špička od seba a k sebe',
      detail:
        'Držte sa sedadla. Trochu natiahnite jednu nohu, vystrite špičku od seba a potom ju pritiahnite. Vymeňte nohu.',
    },
    {
      title: 'Zdvíhanie piet a špičiek',
      detail:
        'Chodidlá položte naplocho pod kolená. Zdvihnite obe päty, spustite ich a potom zdvihnite špičky. Pomaly.',
    },
  ],
  cues: {
    'Turn left': 'Otočte doľava',
    'Turn right': 'Otočte doprava',
    'Tilt left': 'Ukloňte doľava',
    'Tilt right': 'Ukloňte doprava',
    'Reach left': 'Natiahnite sa doľava',
    'Reach right': 'Natiahnite sa doprava',
    Hold: 'Vydržte',
    'Back to center': 'Späť do stredu',
    'Back and down': 'Dozadu a dole',
    Release: 'Povoľte',
    Rest: 'Oddych',
    Lift: 'Zdvihnite',
    'Roll back': 'Krúžte dozadu',
    'Let them drop': 'Nechajte klesnúť',
    Settle: 'Upokojte sa',
    'Open wide': 'Doširoka roztvorte',
    'Curl loosely': 'Voľne pokrčte',
    'Palms up': 'Dlane nahor',
    'Palms down': 'Dlane nadol',
    'Look far away': 'Pozrite do diaľky',
    Blink: 'Žmurknite',
    'Circle slowly': 'Pomaly krúžte',
    'Circle back': 'Krúžte naspäť',
    'Lower the arm': 'Spustite ruku',
    'Point your toes': 'Vystrite špičku',
    'Draw them back': 'Pritiahnite späť',
    'Switch feet': 'Vymeňte nohu',
    'Heels up': 'Päty hore',
    Lower: 'Spustite',
    'Toes up': 'Špičky hore',
  },

  reminders: 'Pripomienky',
  cancel: 'Zrušiť',
  home: 'Domov',

  temporaryMode: 'Dočasný režim. Ukladanie a pripomienky nie sú dostupné.',
  storageUnavailable: 'Zmeny sú dočasné. Úložisko zariadenia nie je dostupné.',
  checkNotifications: 'Skontrolujte nastavenia upozornení.',
  remindersBlocked:
    'Pripomienky sú zablokované. Povoľte upozornenia v nastaveniach systému alebo uložte s vypnutými pripomienkami.',
  checkSystemNotifications: 'Skontrolujte systémové nastavenia upozornení a skúste to znova.',
  allowOrTurnOff: 'Povoľte upozornenia v nastaveniach systému alebo vypnite pripomienky.',
  couldNotSchedule: 'Pripomienky sa nepodarilo naplánovať. Skúste to znova.',
  systemSettings: 'Nastavenia systému',

  updatingSchedule: 'Aktualizuje sa rozvrh…',
  scheduleUnconfirmed: 'Rozvrh nepotvrdený',
  remindersOff: 'Pripomienky vypnuté',
  nextBreak: (when) => `Ďalšia prestávka · ${when}`,
  noBreaksInWindow: 'V tomto čase žiadne prestávky',

  breakReady: 'Je čas na ďalšiu prestávku.',
  breaksTodayMicro: (n) => `${count(n, 'prestávka', 'prestávky', 'prestávok')} dnes`,
  takeABreather: 'Vydýchnite si.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Začať prestávku',
  startBreakSpoken: 'Spustí vedenú prestávku v sede',
  safetyHome:
    'Použite stabilnú stoličku bez koliesok. Hýbte sa zľahka a prestaňte, ak pocítite bolesť alebo závrat.',
  startWith: 'Na úvod',
  rotate: 'Striedať',
  quietUntil: (when) => `Pokoj do ${when}`,
  meetingComingUp: 'Čaká vás porada?',
  resumeSchedule: 'Obnoviť rozvrh',
  pauseMinutes: (m) => `Pauza ${m} min`,
  pauseMinutesSpoken: (m) => `Pozastaviť pripomienky na ${count(m, 'minútu', 'minúty', 'minút')}`,
  doneForToday: 'Na dnes stačí',
  setWorkHours: 'Nastaviť hodiny',
  browseGuides: 'Prezrieť cviky',
  browseGuidesSpoken: 'Zobrazí všetkých dvanásť pohybov v sede',
  browserTrial:
    'Skúšobná verzia v prehliadači · Pripomienky sa zobrazujú len vtedy, keď je táto stránka otvorená a viditeľná.',

  seatedGuides: 'Pohyby v sede',
  guidesIntro:
    'Chodidlá majte opreté. Dýchajte normálne a hýbte sa len v pohodlnom rozsahu. Robte iba pohyby, ktoré sú vám príjemné. Ak máte obmedzenia, poraďte sa s lekárom.',
  chooseArea: (area) => `Vybrať: ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Začínať prestávky oblasťou ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${form(n, 'Zostáva', 'Zostávajú', 'Zostáva')} ${count(n, 'sekunda', 'sekundy', 'sekúnd')} tohto pohybu`,
  sec: 's',
  paused: 'Pozastavené',
  now: 'Teraz',
  restWhenYouLike: 'Oddýchnite si, kedy chcete',
  nextMove: (title) => `Nasleduje · ${title}`,
  lastMovement: 'Posledný pohyb',
  resume: 'Pokračovať',
  pause: 'Pozastaviť',
  swapMove: 'Vymeniť pohyb',
  endEarly: 'Skončiť skôr',
  stopIfUncomfortable: 'Ak je to nepríjemné, prestaňte. Oddýchnite si, kedy chcete.',
  moveOf: (n, total) => `Pohyb ${n} z ${total}`,
  moveAnnouncement: (n, total, title) => `Pohyb ${n} z ${total}: ${title}`,

  breakComplete: 'Prestávka dokončená.',
  breaksTodayCount: (n) => `${form(n, 'prestávka', 'prestávky', 'prestávok')} dnes`,
  done: 'Hotovo',
  doneSpoken: 'Vráti vás na úvodnú obrazovku',

  lastSevenDays: 'Posledných sedem dní',
  daysWithABreak: (n) => `${count(n, 'deň', 'dni', 'dní')} s prestávkou`,
  dayBreaks: (day, n) => `${day}, ${count(n, 'prestávka', 'prestávky', 'prestávok')}`,

  yourWorkday: 'Váš pracovný deň',
  settingsIntroWeb:
    'Skúšobná verzia v prehliadači. Nechajte túto kartu viditeľnú, aby sa zobrazovali pripomienky na stránke.',
  settingsIntro:
    'Tiché miestne pripomienky. Bez prístupu ku kalendáru. O povolenie upozornení požiadame, až keď uložíte so zapnutými pripomienkami.',
  remindersOn: 'Pripomienky zapnuté',
  off: 'Vypnuté',
  workDays: 'Pracovné dni',
  from: (time) => `Od ${time}`,
  until: (time) => `Do ${time}`,
  later: 'Neskôr',
  earlier: 'Skôr',
  startLater: 'Začať o hodinu neskôr',
  startEarlier: 'Začať o hodinu skôr',
  endLater: 'Skončiť o hodinu neskôr',
  endEarlier: 'Skončiť o hodinu skôr',
  remindEvery: 'Pripomínať každých · minút',
  lunchMuted: 'Tichý obed · 12–13',
  muteLunch: 'Stíšiť obed · 12–13',
  scheduleNote:
    'Prvá pripomienka príde jeden interval po začiatku práce. V hodine konca je pokoj. Aplikáciu otvorte každý týždeň a po cestovaní, aby sa obnovilo až 48 nadchádzajúcich upozornení.',
  comingUp: 'Čoskoro',
  noUpcoming: 'Vyberte deň a nastavte dlhší pracovný čas.',
  tapsOn: 'Vibrácie zapnuté',
  tapsOff: 'Vibrácie vypnuté',
  tapsOnSpoken: 'Jemné vibrácie medzi pohybmi sú zapnuté',
  tapsOffSpoken: 'Jemné vibrácie medzi pohybmi sú vypnuté',
  saveSchedule: 'Uložiť rozvrh',
  updatingReminders: 'Aktualizujú sa pripomienky…',
  onThisDevice: 'V tomto zariadení',
  storedNote:
    'V tomto zariadení sa ukladajú iba vaše nastavenia a posledných 500 časov dokončenia. Bez účtu.',
  statsNote:
    ' Anonymné štatistiky používania (otvorenia aplikácie, dĺžka relácií, počty použitia funkcií) sa posielajú na náš vlastný server a sú zapnuté, kým ich nižšie nevypnete.',
  privacyPolicy: 'Ochrana súkromia',
  privacyPolicySpoken: 'Otvorí zásady ochrany súkromia aplikácie DeskBreak v prehliadači',
  couldNotOpenPrivacy: 'Zásady ochrany súkromia sa nepodarilo otvoriť.',
  shareHistory: 'Zdieľať históriu',
  shareHistorySpoken: 'Zdieľa časy dokončenia ako text CSV',
  couldNotShare: 'Históriu sa nepodarilo zdieľať.',
  clearHistory: 'Vymazať históriu',
  clearTitle: 'Vymazať históriu prestávok?',
  clearMessage: (n) =>
    `Z tohto zariadenia sa ${form(n, 'odstráni', 'odstránia', 'odstráni')} ${count(n, 'uložený čas prestávky', 'uložené časy prestávok', 'uložených časov prestávok')}. Nastavenia zostanú.`,
  clearConfirm: 'Vymazať',
  undoClear: 'Obnoviť históriu',
  undoClearSpoken: 'Vráti históriu prestávok, ktorú ste práve vymazali',
  historyCleared: 'História vymazaná.',

  channelName: 'Tiché prestávky pri stole',
  notificationTitle: 'Chvíľa bez obrazovky',
  notificationBody: 'Čo tak prestávka v sede? Otvorte DeskBreak, keď sa vám to hodí.',
};

export default s;
