import type { Strings } from '../types.ts';

// Hungarian keeps the noun singular after a number.
const s: Strings = {
  areas: ['Nyak', 'Vállak', 'Kezek', 'Szemek', 'Hát', 'Bokák'],
  moves: [
    {
      title: 'Finom fordítás',
      detail:
        'Tartsd lent a vállad. Fordítsd a fejed kicsit balra, térj vissza középre, majd próbáld jobbra.',
    },
    {
      title: 'Fül a váll felé',
      detail:
        'Ülj egyenesen. Engedd az egyik füled a váll felé, térj vissza középre, majd válts oldalt. Mindkét vállad maradjon lent.',
    },
    {
      title: 'Mellkasnyitás',
      detail:
        'Ülj egyenesen, lazán lógó karral. Húzd a vállad finoman hátra és le, majd engedd el.',
    },
    {
      title: 'Lassú vállkörzés',
      detail:
        'Emeld a vállad a füled felé, görgesd hátra, majd ejtsd le. A körök legyenek kicsik és egyenletesek.',
    },
    {
      title: 'Nyisd ki a kezed',
      detail:
        'Lazítsd el a csuklód. Nyisd szét lassan az ujjaidat, majd hagyd őket újra lazán behajlani.',
    },
    {
      title: 'Tenyérfordítás',
      detail:
        'Pihentesd az alkarod a combodon. Fordítsd a tenyered lassan felfelé, majd lefelé. A csuklód maradjon laza.',
    },
    {
      title: 'Nézz a távolba',
      detail:
        'Nézz a képernyőn túl valami távoli dologra. Pislogj természetesen. Nézd a következő jelzésig.',
    },
    {
      title: 'Rajzolj lassú kört',
      detail:
        'Tartsd mozdulatlanul a fejed. Rajzolj a szemeddel lassú, tág kört, pislogj, majd körözz a másik irányba.',
    },
    {
      title: 'Fordulás a széken',
      detail:
        'Fond össze lazán a karod. A csípőd maradjon helyben, a felsőtested fordítsd kicsit mindkét oldalra, közben térj vissza középre.',
    },
    {
      title: 'Oldalra nyújtózás',
      detail:
        'Emeld fel az egyik karod, és nyújtózz finoman fel és át. Mindkét csípőd maradjon az ülőkén. Engedd le, majd válts oldalt.',
    },
    {
      title: 'Spicc és pipa',
      detail:
        'Fogd meg az ülőkét. Nyújtsd kicsit előre az egyik lábad, feszítsd a lábujjaidat előre, majd húzd vissza. Válts lábat.',
    },
    {
      title: 'Sarok- és lábujjemelés',
      detail:
        'A talpad a térded alatt, a padlón. Emeld meg mindkét sarkad, engedd le, majd emeld meg a lábujjaidat. Lassan.',
    },
  ],
  cues: {
    'Turn left': 'Fordulj balra',
    'Turn right': 'Fordulj jobbra',
    'Tilt left': 'Dönts balra',
    'Tilt right': 'Dönts jobbra',
    'Reach left': 'Nyúlj balra',
    'Reach right': 'Nyúlj jobbra',
    Hold: 'Tartsd meg',
    'Back to center': 'Vissza középre',
    'Back and down': 'Hátra és le',
    Release: 'Engedd el',
    Rest: 'Pihenj',
    Lift: 'Emeld',
    'Roll back': 'Görgesd hátra',
    'Let them drop': 'Ejtsd le',
    Settle: 'Helyezkedj el',
    'Open wide': 'Nyisd szét',
    'Curl loosely': 'Hajlítsd lazán',
    'Palms up': 'Tenyér fel',
    'Palms down': 'Tenyér le',
    'Look far away': 'Nézz messzire',
    Blink: 'Pislogj',
    'Circle slowly': 'Körözz lassan',
    'Circle back': 'Körözz vissza',
    'Lower the arm': 'Engedd le',
    'Point your toes': 'Feszítsd előre',
    'Draw them back': 'Húzd vissza',
    'Switch feet': 'Válts lábat',
    'Heels up': 'Sarok fel',
    Lower: 'Engedd le',
    'Toes up': 'Lábujj fel',
  },

  reminders: 'Emlékeztetők',
  cancel: 'Mégse',
  home: 'Kezdőlap',

  temporaryMode: 'Ideiglenes mód. A mentés és az emlékeztetők nem érhetők el.',
  storageUnavailable: 'A módosítások ideiglenesek. Az eszköz tárhelye nem érhető el.',
  checkNotifications: 'Ellenőrizd az értesítési beállításokat.',
  remindersBlocked:
    'Az emlékeztetők le vannak tiltva. Engedélyezd az értesítéseket a rendszerbeállításokban, vagy ments kikapcsolt emlékeztetőkkel.',
  checkSystemNotifications: 'Ellenőrizd a rendszer értesítési beállításait, és próbáld újra.',
  allowOrTurnOff:
    'Engedélyezd az értesítéseket a rendszerbeállításokban, vagy kapcsold ki az emlékeztetőket.',
  couldNotSchedule: 'Az emlékeztetőket nem sikerült ütemezni. Próbáld újra.',
  systemSettings: 'Rendszerbeállítások',

  updatingSchedule: 'Ütemterv frissítése…',
  scheduleUnconfirmed: 'Ütemterv nincs megerősítve',
  remindersOff: 'Emlékeztetők kikapcsolva',
  nextBreak: (when) => `Következő szünet · ${when}`,
  noBreaksInWindow: 'Nincs szünet ebben az időszakban',

  breakReady: 'Itt a következő szüneted ideje.',
  breaksTodayMicro: (n) => `${n} szünet ma`,
  takeABreather: 'Vegyél egy kis szünetet.',
  movesCount: (n) => `${n} × 30 mp`,
  sec30: '30 mp',
  min1: '1 perc',
  min3: '3 perc',
  startBreak: 'Szünet indítása',
  startBreakSpoken: 'Vezetett, ülve végezhető szünetet indít',
  safetyHome:
    'Használj stabil, nem guruló széket. Mozogj finoman, és hagyd abba, ha fájdalmat vagy szédülést érzel.',
  startWith: 'Kezdés ezzel',
  rotate: 'Váltakozva',
  quietUntil: (when) => `Csend eddig: ${when}`,
  meetingComingUp: 'Hamarosan megbeszélés?',
  resumeSchedule: 'Ütemterv folytatása',
  pauseMinutes: (m) => `${m} perc szünet`,
  pauseMinutesSpoken: (m) => `Emlékeztetők szüneteltetése ${m} percre`,
  doneForToday: 'Mára ennyi',
  setWorkHours: 'Munkaidő beállítása',
  browseGuides: 'Útmutatók böngészése',
  browseGuidesSpoken: 'Megjeleníti mind a tizenkét ülő gyakorlatot',
  browserTrial:
    'Böngészős próba · Az emlékeztetők csak akkor jelennek meg, ha ez az oldal nyitva és látható.',

  seatedGuides: 'Ülő útmutatók',
  guidesIntro:
    'A lábad legyen alátámasztva. Lélegezz normálisan, és maradj a kényelmes tartományban. Csak olyan mozdulatot végezz, amely kényelmes. Ha valamilyen korlátozásod van, egyeztess az orvosoddal.',
  chooseArea: (area) => `${area} választása`,
  chooseAreaSpoken: (area) => `Szünetek kezdése ezzel a területtel: ${area.toLowerCase()}`,

  secondsLeft: (n) => `${n} másodperc van hátra ebből a gyakorlatból`,
  sec: 'mp',
  paused: 'Szünetel',
  now: 'Most',
  restWhenYouLike: 'Pihenj, amikor szeretnél',
  nextMove: (title) => `Következik · ${title}`,
  lastMovement: 'Utolsó gyakorlat',
  resume: 'Folytatás',
  pause: 'Szünet',
  swapMove: 'Csere',
  endEarly: 'Befejezés most',
  stopIfUncomfortable: 'Hagyd abba, ha kellemetlen. Pihenj, amikor szeretnél.',
  moveOf: (n, total) => `${n}. gyakorlat / ${total}`,
  moveAnnouncement: (n, total, title) => `${n}. gyakorlat / ${total}: ${title}`,

  breakComplete: 'A szünet véget ért.',
  breaksTodayCount: () => 'szünet ma',
  done: 'Kész',
  doneSpoken: 'Visszatér a kezdőképernyőre',

  lastSevenDays: 'Az elmúlt hét nap',
  daysWithABreak: (n) => `${n} nap szünettel`,
  dayBreaks: (day, n) => `${day}, ${n} szünet`,

  yourWorkday: 'A munkanapod',
  settingsIntroWeb:
    'Böngészős próba. Tartsd láthatóan ezt a lapot az oldalon megjelenő emlékeztetőkhöz.',
  settingsIntro:
    'Csendes, helyi emlékeztetők. Nincs naptár-hozzáférés. Értesítési engedélyt csak akkor kérünk, ha bekapcsolt emlékeztetőkkel mentesz.',
  remindersOn: 'Emlékeztetők bekapcsolva',
  off: 'Ki',
  workDays: 'Munkanapok',
  from: (time) => `Kezdés: ${time}`,
  until: (time) => `Vége: ${time}`,
  later: 'Később',
  earlier: 'Korábban',
  startLater: 'Kezdés egy órával később',
  startEarlier: 'Kezdés egy órával korábban',
  endLater: 'Befejezés egy órával később',
  endEarlier: 'Befejezés egy órával korábban',
  remindEvery: 'Emlékeztetés · percenként',
  lunchMuted: 'Ebéd némítva · 12–13',
  muteLunch: 'Ebéd némítása · 12–13',
  scheduleNote:
    'Az első emlékeztető egy időközzel a munkakezdés után érkezik. A záró óra csendes. Nyisd meg az alkalmazást hetente és utazás után, hogy legfeljebb 48 közelgő értesítés frissüljön.',
  comingUp: 'Közelgő',
  noUpcoming: 'Válassz egy napot, és adj meg hosszabb munkaidőt.',
  tapsOn: 'Koppintás bekapcsolva',
  tapsOff: 'Koppintás kikapcsolva',
  tapsOnSpoken: 'A gyakorlatok közötti finom rezgő koppintás be van kapcsolva',
  tapsOffSpoken: 'A gyakorlatok közötti finom rezgő koppintás ki van kapcsolva',
  saveSchedule: 'Ütemterv mentése',
  updatingReminders: 'Emlékeztetők frissítése…',
  onThisDevice: 'Ezen az eszközön',
  storedNote:
    'Ezen az eszközön csak a beállításaid és az utolsó 500 befejezési időpont tárolódik. Nincs fiók.',
  statsNote:
    ' Névtelen használati statisztikák (alkalmazásindítások, munkamenet hossza, funkciók használatának száma) kerülnek a saját szerverünkre, és addig be vannak kapcsolva, amíg alább ki nem kapcsolod őket.',
  privacyPolicy: 'Adatvédelmi irányelvek',
  privacyPolicySpoken: 'Megnyitja a DeskBreak adatvédelmi irányelveit a böngészőben',
  couldNotOpenPrivacy: 'Az adatvédelmi irányelveket nem sikerült megnyitni.',
  shareHistory: 'Előzmények megosztása',
  shareHistorySpoken: 'Megosztja a befejezési időpontokat CSV-szövegként',
  couldNotShare: 'Az előzményeket nem sikerült megosztani.',
  clearHistory: 'Előzmények törlése',
  clearTitle: 'Törlöd a szünetek előzményeit?',
  clearMessage: (n) =>
    `Ez ${n} mentett szünetidőpontot töröl erről az eszközről. A beállítások megmaradnak.`,
  clearConfirm: 'Törlés',
  undoClear: 'Törlés visszavonása',
  undoClearSpoken: 'Visszaállítja az imént törölt szünetelőzményeket',
  historyCleared: 'Előzmények törölve.',

  channelName: 'Csendes asztali szünetek',
  notificationTitle: 'Egy pillanat a képernyőtől távol',
  notificationBody: 'Jöhet egy ülő szünet? Nyisd meg a DeskBreaket, amikor neked megfelel.',
};

export default s;
