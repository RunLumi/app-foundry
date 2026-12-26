import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const breaks = (n: number): string => plural(n, 'pausa', 'pausas');

const areaWithArticle: Readonly<Record<string, string>> = {
  Cuello: 'el cuello',
  Hombros: 'los hombros',
  Manos: 'las manos',
  Ojos: 'los ojos',
  Espalda: 'la espalda',
  Tobillos: 'los tobillos',
};

const s: Strings = {
  areas: ['Cuello', 'Hombros', 'Manos', 'Ojos', 'Espalda', 'Tobillos'],
  moves: [
    {
      title: 'Un giro suave',
      detail:
        'Mantén los hombros bajos. Gira un poco la cabeza a la izquierda, vuelve al centro y prueba a la derecha.',
    },
    {
      title: 'Oreja hacia el hombro',
      detail:
        'Siéntate erguido. Deja que una oreja se acerque a su hombro, vuelve al centro y cambia de lado. Mantén los hombros bajos.',
    },
    {
      title: 'Abre el pecho',
      detail:
        'Siéntate erguido con los brazos relajados. Lleva los hombros atrás y abajo con suavidad y suelta.',
    },
    {
      title: 'Círculos de hombros',
      detail:
        'Sube los hombros hacia las orejas, ruédalos hacia atrás y déjalos caer. Haz círculos pequeños y fluidos.',
    },
    {
      title: 'Despliega las manos',
      detail:
        'Relaja las muñecas. Abre los dedos despacio y deja que vuelvan a curvarse sin fuerza.',
    },
    {
      title: 'Voltea las palmas',
      detail:
        'Apoya los antebrazos en los muslos. Gira despacio las palmas hacia arriba y luego hacia abajo. Mantén las muñecas sueltas.',
    },
    {
      title: 'Mira a lo lejos',
      detail:
        'Mira más allá de la pantalla, a algo lejano. Parpadea con naturalidad. Sigue mirando hasta la siguiente señal.',
    },
    {
      title: 'Traza un círculo lento',
      detail:
        'No muevas la cabeza. Traza con los ojos un círculo lento y amplio, parpadea y hazlo en sentido contrario.',
    },
    {
      title: 'Gira en la silla',
      detail:
        'Cruza los brazos sin apretar. Sin mover las caderas, gira un poco el torso a cada lado y vuelve al centro.',
    },
    {
      title: 'Estiramiento lateral',
      detail:
        'Levanta un brazo y estíralo suavemente hacia arriba y por encima. Mantén ambas caderas en el asiento. Bájalo y cambia de lado.',
    },
    {
      title: 'Punta y flexión',
      detail:
        'Sujétate al asiento. Extiende un poco una pierna, apunta los dedos lejos de ti y luego tráelos de vuelta. Cambia de pie.',
    },
    {
      title: 'Talones y puntas',
      detail:
        'Pies apoyados bajo las rodillas. Levanta los talones, bájalos y después levanta las puntas. Sin prisa.',
    },
  ],
  cues: {
    'Turn left': 'Gira a la izquierda',
    'Turn right': 'Gira a la derecha',
    'Tilt left': 'Inclina a la izquierda',
    'Tilt right': 'Inclina a la derecha',
    'Reach left': 'Estira a la izquierda',
    'Reach right': 'Estira a la derecha',
    Hold: 'Mantén',
    'Back to center': 'Vuelve al centro',
    'Back and down': 'Atrás y abajo',
    Release: 'Suelta',
    Rest: 'Descansa',
    Lift: 'Sube',
    'Roll back': 'Rueda atrás',
    'Let them drop': 'Déjalos caer',
    Settle: 'Acomódate',
    'Open wide': 'Abre bien',
    'Curl loosely': 'Curva sin fuerza',
    'Palms up': 'Palmas arriba',
    'Palms down': 'Palmas abajo',
    'Look far away': 'Mira lejos',
    Blink: 'Parpadea',
    'Circle slowly': 'Círculo lento',
    'Circle back': 'Círculo inverso',
    'Lower the arm': 'Baja el brazo',
    'Point your toes': 'Estira la punta',
    'Draw them back': 'Tráelos de vuelta',
    'Switch feet': 'Cambia de pie',
    'Heels up': 'Talones arriba',
    Lower: 'Baja',
    'Toes up': 'Puntas arriba',
  },

  reminders: 'Recordatorios',
  cancel: 'Cancelar',
  home: 'Inicio',

  temporaryMode: 'Modo temporal. No se puede guardar ni usar recordatorios.',
  storageUnavailable:
    'Los cambios son temporales. El almacenamiento del dispositivo no está disponible.',
  checkNotifications: 'Revisa los ajustes de notificaciones.',
  remindersBlocked:
    'Los recordatorios están bloqueados. Permite las notificaciones en los ajustes del sistema o guarda con los recordatorios desactivados.',
  checkSystemNotifications:
    'Revisa los ajustes de notificaciones del sistema e inténtalo de nuevo.',
  allowOrTurnOff:
    'Permite las notificaciones en los ajustes del sistema o desactiva los recordatorios.',
  couldNotSchedule: 'No se han podido programar los recordatorios. Inténtalo de nuevo.',
  systemSettings: 'Ajustes del sistema',

  updatingSchedule: 'Actualizando el horario…',
  scheduleUnconfirmed: 'Horario sin confirmar',
  remindersOff: 'Recordatorios desactivados',
  nextBreak: (when) => `Próxima pausa · ${when}`,
  noBreaksInWindow: 'Sin pausas en esta franja',

  breakReady: 'Ya toca tu próxima pausa.',
  breaksTodayMicro: (n) => `${breaks(n)} hoy`,
  takeABreather: 'Date un respiro.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Empezar pausa',
  startBreakSpoken: 'Inicia una pausa guiada sin levantarte',
  safetyHome:
    'Usa una silla estable y sin ruedas. Muévete con suavidad y para si notas dolor o mareo.',
  startWith: 'Empezar con',
  rotate: 'Alternar',
  quietUntil: (when) => `En silencio hasta las ${when}`,
  meetingComingUp: '¿Tienes una reunión pronto?',
  resumeSchedule: 'Reanudar horario',
  pauseMinutes: (m) => `Pausar ${m} min`,
  pauseMinutesSpoken: (m) => `Pausar los recordatorios durante ${plural(m, 'minuto', 'minutos')}`,
  doneForToday: 'Listo por hoy',
  setWorkHours: 'Fijar horario',
  browseGuides: 'Ver guías',
  browseGuidesSpoken: 'Muestra los doce movimientos sentados',
  browserTrial:
    'Prueba en el navegador · Los recordatorios solo aparecen mientras esta página está abierta y visible.',

  seatedGuides: 'Guías sentado',
  guidesIntro:
    'Pies apoyados. Respira con normalidad y muévete en un rango cómodo. Haz solo los movimientos que te resulten cómodos. Consulta a un profesional sanitario si tienes restricciones.',
  chooseArea: (area) => `Elegir ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) =>
    `Empezar las pausas por ${areaWithArticle[area] ?? area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${n === 1 ? 'Queda' : 'Quedan'} ${plural(n, 'segundo', 'segundos')} de este movimiento`,
  sec: 's',
  paused: 'En pausa',
  now: 'Ahora',
  restWhenYouLike: 'Descansa cuando quieras',
  nextMove: (title) => `Después · ${title}`,
  lastMovement: 'Último movimiento',
  resume: 'Reanudar',
  pause: 'Pausar',
  swapMove: 'Cambiar movimiento',
  endEarly: 'Terminar antes',
  stopIfUncomfortable: 'Para si te molesta. Descansa cuando quieras.',
  moveOf: (n, count) => `Movimiento ${n} de ${count}`,
  moveAnnouncement: (n, count, title) => `Movimiento ${n} de ${count}: ${title}`,

  breakComplete: 'Pausa completada.',
  breaksTodayCount: (n) => (n === 1 ? 'pausa hoy' : 'pausas hoy'),
  done: 'Listo',
  doneSpoken: 'Vuelve a la pantalla de inicio',

  lastSevenDays: 'Últimos siete días',
  daysWithABreak: (n) => `${plural(n, 'día', 'días')} con pausa`,
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'Tu jornada',
  settingsIntroWeb:
    'Prueba en el navegador. Mantén esta pestaña visible para recibir recordatorios en la página.',
  settingsIntro:
    'Recordatorios locales y discretos. Sin acceso al calendario. Solo pedimos permiso para notificaciones cuando guardas con los recordatorios activados.',
  remindersOn: 'Recordatorios activados',
  off: 'Desactivados',
  workDays: 'Días laborables',
  from: (time) => `Desde ${time}`,
  until: (time) => `Hasta ${time}`,
  later: 'Más tarde',
  earlier: 'Antes',
  startLater: 'Empezar una hora más tarde',
  startEarlier: 'Empezar una hora antes',
  endLater: 'Terminar una hora más tarde',
  endEarlier: 'Terminar una hora antes',
  remindEvery: 'Avisar cada · minutos',
  lunchMuted: 'Comida silenciada · 12–13',
  muteLunch: 'Silenciar comida · 12–13',
  scheduleNote:
    'El primer recordatorio llega un intervalo después de empezar a trabajar. La hora de salida es silenciosa. Abre la app cada semana y después de viajar para renovar hasta 48 próximos avisos.',
  comingUp: 'Próximos',
  noUpcoming: 'Elige un día y amplía la franja de trabajo.',
  tapsOn: 'Toques activados',
  tapsOff: 'Toques desactivados',
  tapsOnSpoken: 'Los toques hápticos suaves entre movimientos están activados',
  tapsOffSpoken: 'Los toques hápticos suaves entre movimientos están desactivados',
  saveSchedule: 'Guardar horario',
  updatingReminders: 'Actualizando recordatorios…',
  onThisDevice: 'En este dispositivo',
  storedNote:
    'En este dispositivo solo se guardan tus ajustes y las últimas 500 horas de finalización. Sin cuenta.',
  statsNote:
    ' Las estadísticas de uso anónimas (aperturas de la app, duración de las sesiones y recuento de funciones) se envían a nuestro propio servidor y están activadas hasta que las desactives abajo.',
  privacyPolicy: 'Política de privacidad',
  privacyPolicySpoken: 'Abre la política de privacidad de DeskBreak en el navegador',
  couldNotOpenPrivacy: 'No se ha podido abrir la política de privacidad.',
  shareHistory: 'Compartir historial',
  shareHistorySpoken: 'Comparte las horas de finalización como texto CSV',
  couldNotShare: 'No se ha podido compartir el historial.',
  clearHistory: 'Borrar historial',
  clearTitle: '¿Borrar el historial de pausas?',
  clearMessage: (n) =>
    `Se ${n === 1 ? 'eliminará' : 'eliminarán'} de este dispositivo ${plural(n, 'hora de pausa guardada', 'horas de pausa guardadas')}. Los ajustes se conservan.`,
  clearConfirm: 'Borrar',
  undoClear: 'Deshacer borrado',
  undoClearSpoken: 'Recupera el historial de pausas que acabas de borrar',
  historyCleared: 'Historial borrado.',

  channelName: 'Pausas discretas de escritorio',
  notificationTitle: 'Un momento lejos de la pantalla',
  notificationBody: '¿Te apetece una pausa sin levantarte? Abre DeskBreak cuando te venga bien.',
};

export default s;
