import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const spokenAreas: Readonly<Record<string, string>> = {
  Coll: 'pel coll',
  Espatlles: 'per les espatlles',
  Mans: 'per les mans',
  Ulls: 'pels ulls',
  Esquena: 'per l’esquena',
  Turmells: 'pels turmells',
};

const chosenAreas: Readonly<Record<string, string>> = {
  Coll: 'el coll',
  Espatlles: 'les espatlles',
  Mans: 'les mans',
  Ulls: 'els ulls',
  Esquena: 'l’esquena',
  Turmells: 'els turmells',
};

const s: Strings = {
  areas: ['Coll', 'Espatlles', 'Mans', 'Ulls', 'Esquena', 'Turmells'],
  moves: [
    {
      title: 'Un gir suau',
      detail:
        'Mantén les espatlles baixes. Gira una mica el cap a l’esquerra, torna al centre i prova cap a la dreta.',
    },
    {
      title: 'Orella cap a l’espatlla',
      detail:
        'Seu ben dret. Deixa que una orella s’acosti a l’espatlla, torna al centre i canvia de costat. Mantén les espatlles baixes.',
    },
    {
      title: 'Obre el pit',
      detail:
        'Seu ben dret amb els braços relaxats. Porta les espatlles enrere i avall amb suavitat i deixa anar.',
    },
    {
      title: 'Cercles lents d’espatlles',
      detail:
        'Puja les espatlles cap a les orelles, fes-les rodar enrere i deixa-les caure. Fes cercles petits i suaus.',
    },
    {
      title: 'Desplega les mans',
      detail:
        'Relaxa els canells. Obre els dits a poc a poc i després deixa’ls tornar a doblegar-se sense força.',
    },
    {
      title: 'Gira els palmells',
      detail:
        'Recolza els avantbraços a les cuixes. Gira lentament els palmells cap amunt i després cap avall. Mantén els canells relaxats.',
    },
    {
      title: 'Mira lluny',
      detail:
        'Mira més enllà de la pantalla, cap a alguna cosa llunyana. Parpelleja amb naturalitat. Continua mirant fins al senyal següent.',
    },
    {
      title: 'Dibuixa un cercle lent',
      detail:
        'No moguis el cap. Fes un cercle ampli i lent amb els ulls, parpelleja i fes-lo en l’altre sentit.',
    },
    {
      title: 'Gira a la cadira',
      detail:
        'Creua els braços sense força. Sense moure els malucs, gira una mica el tronc a cada costat i torna al centre.',
    },
    {
      title: 'Estirament lateral',
      detail:
        'Aixeca un braç i estira’l amb suavitat amunt i per sobre del cap. Mantén els dos malucs al seient. Abaixa’l i canvia de costat.',
    },
    {
      title: 'Punta i flexió',
      detail:
        'Agafa’t al seient. Estira una mica una cama, apunta els dits del peu lluny de tu i després porta’ls enrere. Canvia de peu.',
    },
    {
      title: 'Talons i puntes',
      detail:
        'Peus plans sota els genolls. Aixeca els dos talons, abaixa’ls i després aixeca les puntes. A poc a poc.',
    },
  ],
  cues: {
    'Turn left': 'Gira a l’esquerra',
    'Turn right': 'Gira a la dreta',
    'Tilt left': 'Inclina a l’esquerra',
    'Tilt right': 'Inclina a la dreta',
    'Reach left': 'Estira a l’esquerra',
    'Reach right': 'Estira a la dreta',
    Hold: 'Aguanta',
    'Back to center': 'Torna al centre',
    'Back and down': 'Enrere i avall',
    Release: 'Deixa anar',
    Rest: 'Descansa',
    Lift: 'Puja',
    'Roll back': 'Roda enrere',
    'Let them drop': 'Deixa-les caure',
    Settle: 'Assenta’t',
    'Open wide': 'Obre bé',
    'Curl loosely': 'Doblega sense força',
    'Palms up': 'Palmells amunt',
    'Palms down': 'Palmells avall',
    'Look far away': 'Mira lluny',
    Blink: 'Parpelleja',
    'Circle slowly': 'Cercle lent',
    'Circle back': 'Cercle invers',
    'Lower the arm': 'Abaixa el braç',
    'Point your toes': 'Estira la punta',
    'Draw them back': 'Porta’ls enrere',
    'Switch feet': 'Canvia de peu',
    'Heels up': 'Talons amunt',
    Lower: 'Abaixa',
    'Toes up': 'Puntes amunt',
  },

  reminders: 'Recordatoris',
  cancel: 'Cancel·la',
  home: 'Inici',

  temporaryMode: 'Mode temporal. El desament i els recordatoris no estan disponibles.',
  storageUnavailable:
    'Els canvis són temporals. L’emmagatzematge del dispositiu no està disponible.',
  checkNotifications: 'Revisa la configuració de notificacions.',
  remindersBlocked:
    'Els recordatoris estan bloquejats. Permet les notificacions a la configuració del sistema o desa amb els recordatoris desactivats.',
  checkSystemNotifications:
    'Revisa la configuració de notificacions del sistema i torna-ho a provar.',
  allowOrTurnOff:
    'Permet les notificacions a la configuració del sistema o desactiva els recordatoris.',
  couldNotSchedule: 'No s’han pogut programar els recordatoris. Torna-ho a provar.',
  systemSettings: 'Configuració del sistema',

  updatingSchedule: 'S’està actualitzant l’horari…',
  scheduleUnconfirmed: 'Horari sense confirmar',
  remindersOff: 'Recordatoris desactivats',
  nextBreak: (when) => `Pròxima pausa · ${when}`,
  noBreaksInWindow: 'Cap pausa en aquesta franja',

  breakReady: 'Ja et toca la pròxima pausa.',
  breaksTodayMicro: (n) => `${plural(n, 'pausa', 'pauses')} avui`,
  takeABreather: 'Fes un respir.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Comença la pausa',
  startBreakSpoken: 'Comença una pausa guiada asseguda',
  safetyHome:
    'Fes servir una cadira estable i sense rodes. Mou-te amb suavitat i para si notes dolor o mareig.',
  startWith: 'Comença per',
  rotate: 'Alterna',
  quietUntil: (when) => `En silenci fins a les ${when}`,
  meetingComingUp: 'Tens una reunió aviat?',
  resumeSchedule: 'Reprèn l’horari',
  pauseMinutes: (m) => `Atura ${m} min`,
  pauseMinutesSpoken: (m) => `Atura els recordatoris durant ${plural(m, 'minut', 'minuts')}`,
  doneForToday: 'Prou per avui',
  setWorkHours: 'Horari laboral',
  browseGuides: 'Explora les guies',
  browseGuidesSpoken: 'Mostra els dotze moviments asseguts',
  browserTrial:
    'Prova al navegador · Els recordatoris només apareixen mentre aquesta pàgina és oberta i visible.',

  seatedGuides: 'Guies assegudes',
  guidesIntro:
    'Peus recolzats. Respira amb normalitat i mou-te dins d’un recorregut còmode. Fes només els moviments que et resultin còmodes. Consulta un professional sanitari si tens restriccions.',
  chooseArea: (area) => `Tria ${chosenAreas[area] ?? area}`,
  chooseAreaSpoken: (area) => `Comença les pauses ${spokenAreas[area] ?? area}`,

  secondsLeft: (n) =>
    `${n === 1 ? 'Queda' : 'Queden'} ${plural(n, 'segon', 'segons')} d’aquest moviment`,
  sec: 's',
  paused: 'En pausa',
  now: 'Ara',
  restWhenYouLike: 'Descansa quan vulguis',
  nextMove: (title) => `Després · ${title}`,
  lastMovement: 'Últim moviment',
  resume: 'Reprèn',
  pause: 'Pausa',
  swapMove: 'Canvia moviment',
  endEarly: 'Acaba abans',
  stopIfUncomfortable: 'Para si et molesta. Descansa quan vulguis.',
  moveOf: (n, count) => `Moviment ${n} de ${count}`,
  moveAnnouncement: (n, count, title) => `Moviment ${n} de ${count}: ${title}`,

  breakComplete: 'Pausa completada.',
  breaksTodayCount: (n) => (n === 1 ? 'pausa avui' : 'pauses avui'),
  done: 'Fet',
  doneSpoken: 'Torna a la pantalla d’inici',

  lastSevenDays: 'Últims set dies',
  daysWithABreak: (n) => `${plural(n, 'dia', 'dies')} amb pausa`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pausa', 'pauses')}`,

  yourWorkday: 'La teva jornada',
  settingsIntroWeb:
    'Prova al navegador. Mantén aquesta pestanya visible per rebre els recordatoris a la pàgina.',
  settingsIntro:
    'Recordatoris locals i discrets. Sense accés al calendari. Només demanem permís per a les notificacions quan deses amb els recordatoris activats.',
  remindersOn: 'Recordatoris activats',
  off: 'Desactivats',
  workDays: 'Dies laborables',
  from: (time) => `Des de ${time}`,
  until: (time) => `Fins a ${time}`,
  later: 'Més tard',
  earlier: 'Més aviat',
  startLater: 'Comença una hora més tard',
  startEarlier: 'Comença una hora abans',
  endLater: 'Acaba una hora més tard',
  endEarlier: 'Acaba una hora abans',
  remindEvery: 'Recorda’m cada · minuts',
  lunchMuted: 'Dinar silenciat · 12–13',
  muteLunch: 'Silencia dinar · 12–13',
  scheduleNote:
    'El primer recordatori arriba un interval després de començar la feina. L’hora de final és silenciosa. Obre l’app cada setmana i després de viatjar per renovar fins a 48 avisos pròxims.',
  comingUp: 'Pròximament',
  noUpcoming: 'Selecciona un dia i amplia la franja de treball.',
  tapsOn: 'Tocs activats',
  tapsOff: 'Tocs desactivats',
  tapsOnSpoken: 'Els tocs hàptics suaus entre moviments estan activats',
  tapsOffSpoken: 'Els tocs hàptics suaus entre moviments estan desactivats',
  saveSchedule: 'Desa l’horari',
  updatingReminders: 'S’estan actualitzant els recordatoris…',
  onThisDevice: 'En aquest dispositiu',
  storedNote:
    'En aquest dispositiu només es desen la configuració i les últimes 500 hores de finalització. Sense compte.',
  statsNote:
    ' Les estadístiques d’ús anònimes (obertures de l’app, durada de les sessions i recompte de funcions) s’envien al nostre servidor i estan activades fins que les desactivis a sota.',
  privacyPolicy: 'Política de privacitat',
  privacyPolicySpoken: 'Obre la política de privacitat de DeskBreak al navegador',
  couldNotOpenPrivacy: 'No s’ha pogut obrir la política de privacitat.',
  shareHistory: 'Comparteix l’historial',
  shareHistorySpoken: 'Comparteix les hores de finalització com a text CSV',
  couldNotShare: 'No s’ha pogut compartir l’historial.',
  clearHistory: 'Esborra l’historial',
  clearTitle: 'Vols esborrar l’historial de pauses?',
  clearMessage: (n) =>
    `${n === 1 ? 'S’eliminarà' : 'S’eliminaran'} ${plural(n, 'hora de pausa desada', 'hores de pausa desades')} d’aquest dispositiu. La configuració es conserva.`,
  clearConfirm: 'Esborra',
  undoClear: 'Desfés l’esborrat',
  undoClearSpoken: 'Recupera l’historial de pauses que acabes d’esborrar',
  historyCleared: 'Historial esborrat.',

  channelName: 'Pauses discretes a l’escriptori',
  notificationTitle: 'Un moment lluny de la pantalla',
  notificationBody: 'A punt per a una pausa asseguda? Obre DeskBreak quan et vagi bé.',
};

export default s;
