import type { Strings } from '../types.ts';

const plural = (n: number, one: string, few: string, many: string): string =>
  `${n} ${n === 1 ? one : n >= 2 && n <= 4 ? few : many}`;

const breaks = (n: number): string => plural(n, 'přestávka', 'přestávky', 'přestávek');

const spokenAreas: Readonly<Record<string, string>> = {
  Krk: 'krkem',
  Ramena: 'rameny',
  Ruce: 'rukama',
  Oči: 'očima',
  Záda: 'zády',
  Kotníky: 'kotníky',
};

const s: Strings = {
  areas: ['Krk', 'Ramena', 'Ruce', 'Oči', 'Záda', 'Kotníky'],
  moves: [
    {
      title: 'Jemné otočení',
      detail:
        'Ramena nechte dole. Otočte hlavu trochu doleva, vraťte se na střed a zkuste to doprava.',
    },
    {
      title: 'Ucho k rameni',
      detail:
        'Seďte zpříma. Nechte jedno ucho klesat k rameni, vraťte se na střed a vyměňte strany. Obě ramena nechte dole.',
    },
    {
      title: 'Otevřete hrudník',
      detail: 'Seďte zpříma s uvolněnými pažemi. Zlehka stáhněte ramena dozadu a dolů a povolte.',
    },
    {
      title: 'Pomalé kroužení rameny',
      detail:
        'Zvedněte ramena k uším, zakružte jimi dozadu a nechte je klesnout. Kroužky dělejte malé a plynulé.',
    },
    {
      title: 'Rozviňte dlaně',
      detail: 'Uvolněte zápěstí. Pomalu roztáhněte prsty a pak je zase nechte volně pokrčit.',
    },
    {
      title: 'Otáčení dlaní',
      detail:
        'Opřete si předloktí o stehna. Pomalu otočte dlaně vzhůru a pak dolů. Zápěstí nechte volná.',
    },
    {
      title: 'Pohled do dálky',
      detail:
        'Dívejte se za obrazovku na něco vzdáleného. Přirozeně mrkejte. Dívejte se, dokud nepřijde další pokyn.',
    },
    {
      title: 'Pomalý kruh očima',
      detail:
        'Hlavu držte v klidu. Očima opište pomalý široký kruh, zamrkejte a zakružte na druhou stranu.',
    },
    {
      title: 'Otočení na židli',
      detail:
        'Volně zkřižte ruce. Boky nechte v klidu, horní část těla trochu otočte na každou stranu a vracejte se na střed.',
    },
    {
      title: 'Úklon do strany',
      detail:
        'Zvedněte jednu paži a jemně se natáhněte vzhůru a přes hlavu. Obě hýždě nechte na sedáku. Paži spusťte a vyměňte strany.',
    },
    {
      title: 'Špička a fajfka',
      detail:
        'Přidržte se sedáku. Trochu natáhněte jednu nohu, propněte špičku od sebe a pak ji přitáhněte zpět. Vyměňte nohy.',
    },
    {
      title: 'Zvedání pat a špiček',
      detail:
        'Chodidla celou plochou pod koleny. Zvedněte obě paty, spusťte je a pak zvedněte špičky. Pomalu.',
    },
  ],
  cues: {
    'Turn left': 'Otočit doleva',
    'Turn right': 'Otočit doprava',
    'Tilt left': 'Úklon vlevo',
    'Tilt right': 'Úklon vpravo',
    'Reach left': 'Natáhnout doleva',
    'Reach right': 'Natáhnout doprava',
    Hold: 'Vydržet',
    'Back to center': 'Zpět na střed',
    'Back and down': 'Dozadu a dolů',
    Release: 'Povolit',
    Rest: 'Odpočinek',
    Lift: 'Zvednout',
    'Roll back': 'Zakroužit dozadu',
    'Let them drop': 'Nechat klesnout',
    Settle: 'Zklidnit',
    'Open wide': 'Široce roztáhnout',
    'Curl loosely': 'Volně pokrčit',
    'Palms up': 'Dlaně nahoru',
    'Palms down': 'Dlaně dolů',
    'Look far away': 'Dívat se daleko',
    Blink: 'Zamrkat',
    'Circle slowly': 'Pomalu kroužit',
    'Circle back': 'Kroužit zpět',
    'Lower the arm': 'Spustit paži',
    'Point your toes': 'Propnout špičku',
    'Draw them back': 'Přitáhnout zpět',
    'Switch feet': 'Vyměnit nohy',
    'Heels up': 'Paty nahoru',
    Lower: 'Spustit',
    'Toes up': 'Špičky nahoru',
  },

  reminders: 'Připomínky',
  cancel: 'Zrušit',
  home: 'Domů',

  temporaryMode: 'Dočasný režim. Ukládání a připomínky nejsou dostupné.',
  storageUnavailable: 'Změny jsou dočasné. Úložiště zařízení není dostupné.',
  checkNotifications: 'Zkontrolujte nastavení oznámení.',
  remindersBlocked:
    'Připomínky jsou blokované. Povolte oznámení v nastavení systému, nebo uložte s vypnutými připomínkami.',
  checkSystemNotifications: 'Zkontrolujte nastavení oznámení v systému a zkuste to znovu.',
  allowOrTurnOff: 'Povolte oznámení v nastavení systému, nebo vypněte připomínky.',
  couldNotSchedule: 'Připomínky se nepodařilo naplánovat. Zkuste to znovu.',
  systemSettings: 'Nastavení systému',

  updatingSchedule: 'Aktualizace rozvrhu…',
  scheduleUnconfirmed: 'Rozvrh nepotvrzen',
  remindersOff: 'Připomínky vypnuté',
  nextBreak: (when) => `Další přestávka · ${when}`,
  noBreaksInWindow: 'V tomto čase žádné přestávky',

  breakReady: 'Je čas na další přestávku.',
  breaksTodayMicro: (n) => `Dnes ${breaks(n)}`,
  takeABreather: 'Vydechněte si.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Začít přestávku',
  startBreakSpoken: 'Spustí vedenou přestávku vsedě',
  safetyHome:
    'Použijte stabilní židli bez koleček. Hýbejte se zlehka a při bolesti nebo závrati přestaňte.',
  startWith: 'Začít s',
  rotate: 'Střídat',
  quietUntil: (when) => `Klid do ${when}`,
  meetingComingUp: 'Čeká vás schůzka?',
  resumeSchedule: 'Obnovit rozvrh',
  pauseMinutes: (m) => `Pozastavit ${m} min`,
  pauseMinutesSpoken: (m) => `Pozastavit připomínky na ${plural(m, 'minutu', 'minuty', 'minut')}`,
  doneForToday: 'Pro dnešek dost',
  setWorkHours: 'Nastavit pracovní dobu',
  browseGuides: 'Projít návody',
  browseGuidesSpoken: 'Zobrazí všech dvanáct cviků vsedě',
  browserTrial:
    'Zkouška v prohlížeči · Připomínky se zobrazují, jen když je tato stránka otevřená a viditelná.',

  seatedGuides: 'Návody vsedě',
  guidesIntro:
    'Chodidla opřená. Dýchejte normálně a zůstaňte v pohodlném rozsahu. Dělejte jen pohyby, které jsou vám příjemné. Máte-li omezení, poraďte se s lékařem.',
  chooseArea: (area) => `Vybrat ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Začínat přestávky ${spokenAreas[area] ?? area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${n >= 2 && n <= 4 ? 'Zbývají' : 'Zbývá'} ${plural(n, 'sekunda', 'sekundy', 'sekund')} tohoto cviku`,
  sec: 's',
  paused: 'Pozastaveno',
  now: 'Teď',
  restWhenYouLike: 'Odpočiňte si, kdy chcete',
  nextMove: (title) => `Dále · ${title}`,
  lastMovement: 'Poslední cvik',
  resume: 'Pokračovat',
  pause: 'Pozastavit',
  swapMove: 'Vyměnit cvik',
  endEarly: 'Skončit dřív',
  stopIfUncomfortable: 'Při nepohodlí přestaňte. Odpočiňte si, kdy chcete.',
  moveOf: (n, count) => `Cvik ${n} z ${count}`,
  moveAnnouncement: (n, count, title) => `Cvik ${n} z ${count}: ${title}`,

  breakComplete: 'Přestávka dokončena.',
  breaksTodayCount: (n) =>
    n === 1 ? 'přestávka dnes' : n >= 2 && n <= 4 ? 'přestávky dnes' : 'přestávek dnes',
  done: 'Hotovo',
  doneSpoken: 'Vrátí vás na úvodní obrazovku',

  lastSevenDays: 'Posledních sedm dní',
  daysWithABreak: (n) => `${plural(n, 'den', 'dny', 'dní')} s přestávkou`,
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'Váš pracovní den',
  settingsIntroWeb:
    'Zkouška v prohlížeči. Nechte tuto kartu viditelnou, aby se zobrazovaly připomínky na stránce.',
  settingsIntro:
    'Tiché místní připomínky. Bez přístupu ke kalendáři. O povolení oznámení požádáme, jen když uložíte se zapnutými připomínkami.',
  remindersOn: 'Připomínky zapnuté',
  off: 'Vypnuto',
  workDays: 'Pracovní dny',
  from: (time) => `Od ${time}`,
  until: (time) => `Do ${time}`,
  later: 'Později',
  earlier: 'Dříve',
  startLater: 'Začátek o hodinu později',
  startEarlier: 'Začátek o hodinu dříve',
  endLater: 'Konec o hodinu později',
  endEarlier: 'Konec o hodinu dříve',
  remindEvery: 'Připomínat po · minutách',
  lunchMuted: 'Oběd ztlumen · 12–13',
  muteLunch: 'Ztlumit oběd · 12–13',
  scheduleNote:
    'První připomínka přijde jeden interval po začátku práce. V hodině konce je klid. Otevřete aplikaci jednou týdně a po cestování, aby se obnovilo až 48 nadcházejících upozornění.',
  comingUp: 'Nadcházející',
  noUpcoming: 'Vyberte den a nastavte delší pracovní dobu.',
  tapsOn: 'Jemné klepnutí zapnuto',
  tapsOff: 'Jemné klepnutí vypnuto',
  tapsOnSpoken: 'Jemná haptická odezva mezi cviky je zapnutá',
  tapsOffSpoken: 'Jemná haptická odezva mezi cviky je vypnutá',
  saveSchedule: 'Uložit rozvrh',
  updatingReminders: 'Aktualizace připomínek…',
  onThisDevice: 'V tomto zařízení',
  storedNote:
    'V tomto zařízení se ukládá jen vaše nastavení a posledních 500 časů dokončení. Bez účtu.',
  statsNote:
    ' Anonymní statistiky používání (otevření aplikace, délka relace, počty použití funkcí) se odesílají na náš vlastní server a jsou zapnuté, dokud je níže nevypnete.',
  privacyPolicy: 'Zásady ochrany soukromí',
  privacyPolicySpoken: 'Otevře zásady ochrany soukromí DeskBreak v prohlížeči',
  couldNotOpenPrivacy: 'Zásady ochrany soukromí se nepodařilo otevřít.',
  shareHistory: 'Sdílet historii',
  shareHistorySpoken: 'Sdílí časy dokončení jako text CSV',
  couldNotShare: 'Historii se nepodařilo sdílet.',
  clearHistory: 'Vymazat historii',
  clearTitle: 'Vymazat historii přestávek?',
  clearMessage: (n) =>
    `Z tohoto zařízení se odstraní ${plural(n, 'uložený čas přestávky', 'uložené časy přestávek', 'uložených časů přestávek')}. Nastavení zůstane.`,
  clearConfirm: 'Vymazat',
  undoClear: 'Vrátit vymazání',
  undoClearSpoken: 'Obnoví historii přestávek, kterou jste právě vymazali',
  historyCleared: 'Historie vymazána.',

  channelName: 'Tiché přestávky u stolu',
  notificationTitle: 'Chvilka pryč od obrazovky',
  notificationBody: 'Dáte si přestávku vsedě? Otevřete DeskBreak, až se vám to bude hodit.',
};

export default s;
