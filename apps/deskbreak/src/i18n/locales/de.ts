import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const breaks = (n: number): string => plural(n, 'Pause', 'Pausen');

const spokenAreas: Readonly<Record<string, string>> = {
  Nacken: 'dem Nacken',
  Schultern: 'den Schultern',
  Hände: 'den Händen',
  Augen: 'den Augen',
  Rücken: 'dem Rücken',
  Knöchel: 'den Knöcheln',
};

const s: Strings = {
  areas: ['Nacken', 'Schultern', 'Hände', 'Augen', 'Rücken', 'Knöchel'],
  moves: [
    {
      title: 'Sanfte Drehung',
      detail:
        'Lass die Schultern unten. Dreh den Kopf ein wenig nach links, zurück zur Mitte und dann nach rechts.',
    },
    {
      title: 'Ohr zur Schulter',
      detail:
        'Sitz aufrecht. Lass ein Ohr Richtung Schulter sinken, komm zur Mitte zurück und wechsle die Seite. Beide Schultern bleiben unten.',
    },
    {
      title: 'Brust öffnen',
      detail:
        'Sitz aufrecht, die Arme locker. Zieh die Schultern sanft nach hinten und unten, dann lass los.',
    },
    {
      title: 'Langsames Schulterkreisen',
      detail:
        'Zieh die Schultern zu den Ohren, roll sie nach hinten und lass sie sinken. Kleine, gleichmäßige Kreise.',
    },
    {
      title: 'Hände entfalten',
      detail:
        'Entspann die Handgelenke. Öffne langsam die Finger und lass sie dann wieder locker einrollen.',
    },
    {
      title: 'Handflächen wenden',
      detail:
        'Leg die Unterarme auf die Oberschenkel. Dreh die Handflächen langsam nach oben, dann nach unten. Handgelenke locker lassen.',
    },
    {
      title: 'In die Ferne schauen',
      detail:
        'Schau am Bildschirm vorbei auf etwas weit Entferntes. Blinzle ganz natürlich. Schau bis zum nächsten Hinweis dorthin.',
    },
    {
      title: 'Langsamer Augenkreis',
      detail:
        'Halte den Kopf still. Zieh mit den Augen einen langsamen, weiten Kreis, blinzle und kreise andersherum.',
    },
    {
      title: 'Drehung im Stuhl',
      detail:
        'Verschränk locker die Arme. Die Hüfte bleibt ruhig. Dreh den Oberkörper ein wenig zu jeder Seite und komm zur Mitte zurück.',
    },
    {
      title: 'Seitlich strecken',
      detail:
        'Heb einen Arm und streck dich sanft nach oben und zur Seite. Beide Gesäßhälften bleiben auf dem Sitz. Arm senken und Seite wechseln.',
    },
    {
      title: 'Fuß strecken, anziehen',
      detail:
        'Halt dich am Sitz fest. Streck ein Bein etwas aus, die Zehen von dir weg, dann zieh sie heran. Fuß wechseln.',
    },
    {
      title: 'Fersen und Zehen',
      detail:
        'Füße flach unter den Knien. Heb beide Fersen, senk sie ab und heb dann die Zehen. Ganz langsam.',
    },
  ],
  cues: {
    'Turn left': 'Nach links drehen',
    'Turn right': 'Nach rechts drehen',
    'Tilt left': 'Nach links neigen',
    'Tilt right': 'Nach rechts neigen',
    'Reach left': 'Nach links strecken',
    'Reach right': 'Nach rechts strecken',
    Hold: 'Halten',
    'Back to center': 'Zur Mitte',
    'Back and down': 'Zurück und runter',
    Release: 'Loslassen',
    Rest: 'Ausruhen',
    Lift: 'Anheben',
    'Roll back': 'Zurückrollen',
    'Let them drop': 'Sinken lassen',
    Settle: 'Ankommen',
    'Open wide': 'Weit öffnen',
    'Curl loosely': 'Locker einrollen',
    'Palms up': 'Handflächen hoch',
    'Palms down': 'Handflächen runter',
    'Look far away': 'Weit wegschauen',
    Blink: 'Blinzeln',
    'Circle slowly': 'Langsam kreisen',
    'Circle back': 'Zurück kreisen',
    'Lower the arm': 'Arm senken',
    'Point your toes': 'Zehen strecken',
    'Draw them back': 'Zehen anziehen',
    'Switch feet': 'Fuß wechseln',
    'Heels up': 'Fersen hoch',
    Lower: 'Senken',
    'Toes up': 'Zehen hoch',
  },

  reminders: 'Erinnerungen',
  cancel: 'Abbrechen',
  home: 'Start',

  temporaryMode: 'Temporärer Modus. Speichern und Erinnerungen sind nicht verfügbar.',
  storageUnavailable: 'Änderungen sind nur vorübergehend. Der Gerätespeicher ist nicht verfügbar.',
  checkNotifications: 'Prüfe die Mitteilungseinstellungen.',
  remindersBlocked:
    'Erinnerungen sind blockiert. Erlaube Mitteilungen in den Systemeinstellungen oder speichere mit ausgeschalteten Erinnerungen.',
  checkSystemNotifications:
    'Prüfe die Mitteilungseinstellungen des Systems und versuch es noch einmal.',
  allowOrTurnOff:
    'Erlaube Mitteilungen in den Systemeinstellungen oder schalte die Erinnerungen aus.',
  couldNotSchedule: 'Erinnerungen konnten nicht geplant werden. Versuch es noch einmal.',
  systemSettings: 'Systemeinstellungen',

  updatingSchedule: 'Zeitplan wird aktualisiert…',
  scheduleUnconfirmed: 'Zeitplan unbestätigt',
  remindersOff: 'Erinnerungen aus',
  nextBreak: (when) => `Nächste Pause · ${when}`,
  noBreaksInWindow: 'Keine Pausen im Zeitraum',

  breakReady: 'Zeit für deine nächste Pause.',
  breaksTodayMicro: (n) => `Heute ${breaks(n)}`,
  takeABreather: 'Kurz durchatmen.',
  movesCount: (n) => `${n} × 30 Sek.`,
  sec30: '30 Sek.',
  min1: '1 Min.',
  min3: '3 Min.',
  startBreak: 'Pause starten',
  startBreakSpoken: 'Startet eine angeleitete Pause im Sitzen',
  safetyHome:
    'Nutze einen stabilen Stuhl ohne Rollen. Beweg dich sanft und hör bei Schmerzen oder Schwindel auf.',
  startWith: 'Beginnen mit',
  rotate: 'Abwechseln',
  quietUntil: (when) => `Ruhe bis ${when}`,
  meetingComingUp: 'Steht ein Meeting an?',
  resumeSchedule: 'Zeitplan fortsetzen',
  pauseMinutes: (m) => `${m} Min. stumm`,
  pauseMinutesSpoken: (m) => `Erinnerungen für ${plural(m, 'Minute', 'Minuten')} aussetzen`,
  doneForToday: 'Für heute Schluss',
  setWorkHours: 'Arbeitszeit festlegen',
  browseGuides: 'Anleitungen ansehen',
  browseGuidesSpoken: 'Zeigt alle zwölf Übungen im Sitzen',
  browserTrial:
    'Browser-Testversion · Erinnerungen erscheinen nur, solange diese Seite geöffnet und sichtbar ist.',

  seatedGuides: 'Anleitungen im Sitzen',
  guidesIntro:
    'Füße aufgestellt. Atme normal und bleib in einem angenehmen Bewegungsbereich. Mach nur Bewegungen, die sich angenehm anfühlen. Sprich bei Einschränkungen mit ärztlichem Fachpersonal.',
  chooseArea: (area) => `${area} wählen`,
  chooseAreaSpoken: (area) => `Pausen mit ${spokenAreas[area] ?? area} beginnen`,

  secondsLeft: (n) => `Noch ${plural(n, 'Sekunde', 'Sekunden')} in dieser Übung`,
  sec: 'Sek.',
  paused: 'Pausiert',
  now: 'Jetzt',
  restWhenYouLike: 'Ruh dich aus, wann du magst',
  nextMove: (title) => `Als Nächstes · ${title}`,
  lastMovement: 'Letzte Übung',
  resume: 'Fortsetzen',
  pause: 'Anhalten',
  swapMove: 'Übung tauschen',
  endEarly: 'Früher beenden',
  stopIfUncomfortable: 'Hör auf, wenn es unangenehm ist. Ruh dich aus, wann du magst.',
  moveOf: (n, count) => `Übung ${n} von ${count}`,
  moveAnnouncement: (n, count, title) => `Übung ${n} von ${count}: ${title}`,

  breakComplete: 'Pause geschafft.',
  breaksTodayCount: (n) => (n === 1 ? 'Pause heute' : 'Pausen heute'),
  done: 'Fertig',
  doneSpoken: 'Führt zurück zum Startbildschirm',

  lastSevenDays: 'Letzte sieben Tage',
  daysWithABreak: (n) => `${plural(n, 'Tag', 'Tage')} mit Pause`,
  dayBreaks: (day, n) => `${day}, ${breaks(n)}`,

  yourWorkday: 'Dein Arbeitstag',
  settingsIntroWeb:
    'Browser-Testversion. Lass diesen Tab sichtbar, um Erinnerungen auf der Seite zu erhalten.',
  settingsIntro:
    'Leise lokale Erinnerungen. Kein Kalenderzugriff. Wir fragen nur dann nach der Mitteilungserlaubnis, wenn du mit eingeschalteten Erinnerungen speicherst.',
  remindersOn: 'Erinnerungen an',
  off: 'Aus',
  workDays: 'Arbeitstage',
  from: (time) => `Ab ${time}`,
  until: (time) => `Bis ${time}`,
  later: 'Später',
  earlier: 'Früher',
  startLater: 'Eine Stunde später beginnen',
  startEarlier: 'Eine Stunde früher beginnen',
  endLater: 'Eine Stunde später enden',
  endEarlier: 'Eine Stunde früher enden',
  remindEvery: 'Erinnern alle · Minuten',
  lunchMuted: 'Mittag stumm · 12–13',
  muteLunch: 'Mittag stummschalten · 12–13',
  scheduleNote:
    'Die erste Erinnerung kommt ein Intervall nach Arbeitsbeginn. In der Endstunde ist Ruhe. Öffne die App wöchentlich und nach Reisen, um bis zu 48 kommende Hinweise zu erneuern.',
  comingUp: 'Demnächst',
  noUpcoming: 'Wähl einen Tag und ein längeres Arbeitszeitfenster.',
  tapsOn: 'Sanftes Tippen an',
  tapsOff: 'Sanftes Tippen aus',
  tapsOnSpoken: 'Sanftes haptisches Tippen zwischen den Übungen ist eingeschaltet',
  tapsOffSpoken: 'Sanftes haptisches Tippen zwischen den Übungen ist ausgeschaltet',
  saveSchedule: 'Zeitplan speichern',
  updatingReminders: 'Erinnerungen werden aktualisiert…',
  onThisDevice: 'Auf diesem Gerät',
  storedNote:
    'Auf diesem Gerät werden nur deine Einstellungen und die letzten 500 Abschlusszeiten gespeichert. Kein Konto.',
  statsNote:
    ' Anonyme Nutzungsstatistiken (App-Starts, Sitzungsdauer, Funktionszähler) gehen an unseren eigenen Server und sind aktiv, bis du sie unten ausschaltest.',
  privacyPolicy: 'Datenschutzerklärung',
  privacyPolicySpoken: 'Öffnet die Datenschutzerklärung von DeskBreak in deinem Browser',
  couldNotOpenPrivacy: 'Die Datenschutzerklärung konnte nicht geöffnet werden.',
  shareHistory: 'Verlauf teilen',
  shareHistorySpoken: 'Teilt die Abschlusszeiten als CSV-Text',
  couldNotShare: 'Der Verlauf konnte nicht geteilt werden.',
  clearHistory: 'Verlauf löschen',
  clearTitle: 'Pausenverlauf löschen?',
  clearMessage: (n) =>
    `Dadurch ${n === 1 ? 'wird' : 'werden'} ${plural(n, 'gespeicherte Pausenzeit', 'gespeicherte Pausenzeiten')} von diesem Gerät entfernt. Die Einstellungen bleiben.`,
  clearConfirm: 'Löschen',
  undoClear: 'Löschen widerrufen',
  undoClearSpoken: 'Stellt den gerade gelöschten Pausenverlauf wieder her',
  historyCleared: 'Verlauf gelöscht.',

  channelName: 'Leise Schreibtischpausen',
  notificationTitle: 'Kurz weg vom Bildschirm',
  notificationBody: 'Bereit für eine Pause im Sitzen? Öffne DeskBreak, wann es dir passt.',
};

export default s;
