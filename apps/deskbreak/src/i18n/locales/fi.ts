import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Niska', 'Hartiat', 'Kädet', 'Silmät', 'Selkä', 'Nilkat'],
  moves: [
    {
      title: 'Lempeä käännös',
      detail:
        'Pidä hartiat alhaalla. Käännä päätä hieman vasemmalle, palaa keskelle ja kokeile sitten oikealle.',
    },
    {
      title: 'Korva kohti olkapäätä',
      detail:
        'Istu ryhdikkäästi. Anna korvan liukua kohti saman puolen olkapäätä, palaa keskelle ja vaihda puolta. Pidä molemmat hartiat alhaalla.',
    },
    {
      title: 'Avaa rinta',
      detail:
        'Istu ryhdikkäästi, käsivarret rentoina. Vie hartiat kevyesti taakse ja alas ja päästä sitten irti.',
    },
    {
      title: 'Hitaat olkapyöritykset',
      detail:
        'Nosta hartiat kohti korvia, pyöritä ne taakse ja anna pudota. Pidä ympyrät pieninä ja tasaisina.',
    },
    {
      title: 'Avaa kämmenet',
      detail:
        'Rentouta ranteet. Avaa sormet hitaasti ja anna niiden sitten koukistua taas rennosti.',
    },
    {
      title: 'Kämmenten käännöt',
      detail:
        'Lepuuta kyynärvarsia reisillä. Käännä kämmenet hitaasti ylös ja sitten alas. Pidä ranteet pehmeinä.',
    },
    {
      title: 'Katse kaukaisuuteen',
      detail:
        'Katso näytön ohi johonkin kaukana olevaan. Räpyttele luonnollisesti. Pidä katse siellä seuraavaan ohjeeseen asti.',
    },
    {
      title: 'Piirrä hidas ympyrä',
      detail:
        'Pidä pää paikallaan. Piirrä silmillä hidas, laaja ympyrä, räpäytä ja piirrä sitten toiseen suuntaan.',
    },
    {
      title: 'Kierto tuolissa',
      detail:
        'Risti käsivarret rennosti. Pidä lantio paikallaan, kierrä ylävartaloa hieman kumpaankin suuntaan ja palaa välillä keskelle.',
    },
    {
      title: 'Kurotus sivulle',
      detail:
        'Nosta toinen käsivarsi ja kurota kevyesti ylös ja yli. Pidä molemmat pakarat istuimella. Laske käsi ja vaihda puolta.',
    },
    {
      title: 'Ojenna ja koukista',
      detail:
        'Pidä kiinni istuimesta. Ojenna toista jalkaa hieman, ojenna varpaat poispäin ja vedä ne sitten takaisin. Vaihda jalkaa.',
    },
    {
      title: 'Kantapäät ja varpaat',
      detail:
        'Jalkapohjat lattiassa polvien alla. Nosta kantapäät, laske ne ja nosta sitten varpaat. Tee rauhallisesti.',
    },
  ],
  cues: {
    'Turn left': 'Käänny vasemmalle',
    'Turn right': 'Käänny oikealle',
    'Tilt left': 'Kallista vasemmalle',
    'Tilt right': 'Kallista oikealle',
    'Reach left': 'Kurota vasemmalle',
    'Reach right': 'Kurota oikealle',
    Hold: 'Pidä',
    'Back to center': 'Takaisin keskelle',
    'Back and down': 'Taakse ja alas',
    Release: 'Päästä irti',
    Rest: 'Lepää',
    Lift: 'Nosta',
    'Roll back': 'Pyöritä taakse',
    'Let them drop': 'Anna pudota',
    Settle: 'Asetu',
    'Open wide': 'Avaa levälleen',
    'Curl loosely': 'Koukista rennosti',
    'Palms up': 'Kämmenet ylös',
    'Palms down': 'Kämmenet alas',
    'Look far away': 'Katso kauas',
    Blink: 'Räpyttele',
    'Circle slowly': 'Kierrä hitaasti',
    'Circle back': 'Kierrä takaisin',
    'Lower the arm': 'Laske käsi',
    'Point your toes': 'Ojenna varpaat',
    'Draw them back': 'Vedä takaisin',
    'Switch feet': 'Vaihda jalkaa',
    'Heels up': 'Kantapäät ylös',
    Lower: 'Laske',
    'Toes up': 'Varpaat ylös',
  },

  reminders: 'Muistutukset',
  cancel: 'Peruuta',
  home: 'Etusivu',

  temporaryMode: 'Väliaikainen tila. Tallennus ja muistutukset eivät ole käytettävissä.',
  storageUnavailable: 'Muutokset ovat väliaikaisia. Laitteen tallennustila ei ole käytettävissä.',
  checkNotifications: 'Tarkista ilmoitusasetukset.',
  remindersBlocked:
    'Muistutukset on estetty. Salli ilmoitukset järjestelmäasetuksissa tai tallenna muistutukset pois päältä.',
  checkSystemNotifications: 'Tarkista järjestelmän ilmoitusasetukset ja yritä uudelleen.',
  allowOrTurnOff: 'Salli ilmoitukset järjestelmäasetuksissa tai poista muistutukset käytöstä.',
  couldNotSchedule: 'Muistutuksia ei voitu ajastaa. Yritä uudelleen.',
  systemSettings: 'Järjestelmäasetukset',

  updatingSchedule: 'Päivitetään aikataulua…',
  scheduleUnconfirmed: 'Aikataulu vahvistamatta',
  remindersOff: 'Muistutukset pois',
  nextBreak: (when) => `Seuraava tauko · ${when}`,
  noBreaksInWindow: 'Ei taukoja tällä aikavälillä',

  breakReady: 'Seuraavan tauon aika on nyt.',
  breaksTodayMicro: (n) => `${count(n, 'tauko', 'taukoa')} tänään`,
  takeABreather: 'Hengähdä hetki.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Aloita tauko',
  startBreakSpoken: 'Aloittaa ohjatun istumatauon',
  safetyHome:
    'Käytä tukevaa tuolia, joka ei rullaa. Liiku lempeästi ja lopeta, jos tunnet kipua tai huimausta.',
  startWith: 'Aloita alueesta',
  rotate: 'Vuorottele',
  quietUntil: (when) => `Hiljaista ${when} asti`,
  meetingComingUp: 'Onko palaveri tulossa?',
  resumeSchedule: 'Jatka aikataulua',
  pauseMinutes: (m) => `Tauota ${m} min`,
  pauseMinutesSpoken: (m) => `Keskeytä muistutukset ${m} minuutiksi`,
  doneForToday: 'Valmis tältä päivältä',
  setWorkHours: 'Aseta työajat',
  browseGuides: 'Selaa ohjeita',
  browseGuidesSpoken: 'Näyttää kaikki kaksitoista istumaliikettä',
  browserTrial: 'Selainkokeilu · Muistutukset näkyvät vain, kun tämä sivu on auki ja näkyvissä.',

  seatedGuides: 'Istumaohjeet',
  guidesIntro:
    'Jalat tuettuina. Hengitä normaalisti ja pysy mukavalla liikealueella. Tee vain mukavalta tuntuvia liikkeitä. Jos sinulla on rajoituksia, kysy neuvoa terveydenhuollon ammattilaiselta.',
  chooseArea: (area) => `Valitse ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Aloita tauot alueesta ${area.toLowerCase()}`,

  secondsLeft: (n) => `${count(n, 'sekunti', 'sekuntia')} jäljellä tässä liikkeessä`,
  sec: 's',
  paused: 'Keskeytetty',
  now: 'Nyt',
  restWhenYouLike: 'Lepää, kun haluat',
  nextMove: (title) => `Seuraavaksi · ${title}`,
  lastMovement: 'Viimeinen liike',
  resume: 'Jatka',
  pause: 'Keskeytä',
  swapMove: 'Vaihda liike',
  endEarly: 'Lopeta nyt',
  stopIfUncomfortable: 'Lopeta, jos tuntuu epämukavalta. Lepää aina kun haluat.',
  moveOf: (n, total) => `Liike ${n}/${total}`,
  moveAnnouncement: (n, total, title) => `Liike ${n}/${total}: ${title}`,

  breakComplete: 'Tauko valmis.',
  breaksTodayCount: (n) => (n === 1 ? 'tauko tänään' : 'taukoa tänään'),
  done: 'Valmis',
  doneSpoken: 'Palaa etusivulle',

  lastSevenDays: 'Viimeiset seitsemän päivää',
  daysWithABreak: (n) => `${count(n, 'päivä', 'päivää')}, jolloin pidit tauon`,
  dayBreaks: (day, n) => `${day}, ${count(n, 'tauko', 'taukoa')}`,

  yourWorkday: 'Työpäiväsi',
  settingsIntroWeb:
    'Selainkokeilu. Pidä tämä välilehti näkyvissä, jotta sivun muistutukset näkyvät.',
  settingsIntro:
    'Hiljaiset paikalliset muistutukset. Ei pääsyä kalenteriin. Pyydämme ilmoituslupaa vain, kun tallennat muistutukset päällä.',
  remindersOn: 'Muistutukset päällä',
  off: 'Pois',
  workDays: 'Työpäivät',
  from: (time) => `Alkaen ${time}`,
  until: (time) => `${time} asti`,
  later: 'Myöhemmäksi',
  earlier: 'Aiemmaksi',
  startLater: 'Aloita tuntia myöhemmin',
  startEarlier: 'Aloita tuntia aiemmin',
  endLater: 'Lopeta tuntia myöhemmin',
  endEarlier: 'Lopeta tuntia aiemmin',
  remindEvery: 'Muistutusväli · minuuttia',
  lunchMuted: 'Lounas hiljaa · 12–13',
  muteLunch: 'Hiljennä lounas · 12–13',
  scheduleNote:
    'Ensimmäinen muistutus tulee yhden välin kuluttua työn alusta. Päättymistunti on hiljainen. Avaa sovellus viikoittain ja matkustamisen jälkeen, niin enintään 48 tulevaa ilmoitusta päivittyy.',
  comingUp: 'Tulossa',
  noUpcoming: 'Valitse päivä ja pidennä työaikaa.',
  tapsOn: 'Napautukset päällä',
  tapsOff: 'Napautukset pois',
  tapsOnSpoken: 'Lempeät värinänapautukset liikkeiden välissä ovat päällä',
  tapsOffSpoken: 'Lempeät värinänapautukset liikkeiden välissä ovat pois päältä',
  saveSchedule: 'Tallenna aikataulu',
  updatingReminders: 'Päivitetään muistutuksia…',
  onThisDevice: 'Tällä laitteella',
  storedNote:
    'Tähän laitteeseen tallennetaan vain asetuksesi ja 500 viimeisintä suoritusaikaa. Ei tiliä.',
  statsNote:
    ' Nimettömät käyttötilastot (sovelluksen avaukset, käyttöjakson pituus, toimintojen käyttömäärät) lähetetään omalle palvelimellemme, ja ne ovat päällä, kunnes poistat ne käytöstä alta.',
  privacyPolicy: 'Tietosuojakäytäntö',
  privacyPolicySpoken: 'Avaa DeskBreakin tietosuojakäytännön selaimessa',
  couldNotOpenPrivacy: 'Tietosuojakäytäntöä ei voitu avata.',
  shareHistory: 'Jaa historia',
  shareHistorySpoken: 'Jakaa suoritusajat CSV-tekstinä',
  couldNotShare: 'Historiaa ei voitu jakaa.',
  clearHistory: 'Tyhjennä historia',
  clearTitle: 'Tyhjennetäänkö taukohistoria?',
  clearMessage: (n) =>
    `Tämä poistaa tältä laitteelta ${count(n, 'tallennetun taukoajan', 'tallennettua taukoaikaa')}. Asetukset säilyvät.`,
  clearConfirm: 'Tyhjennä',
  undoClear: 'Kumoa tyhjennys',
  undoClearSpoken: 'Palauttaa juuri tyhjentämäsi taukohistorian',
  historyCleared: 'Historia tyhjennetty.',

  channelName: 'Hiljaiset työtauot',
  notificationTitle: 'Hetki poissa näytöltä',
  notificationBody: 'Sopisiko istumatauko? Avaa DeskBreak, kun sinulle sopii.',
};

export default s;
