import type { Strings } from '../types.ts';

// French treats 0 and 1 as singular.
const count = (n: number, one: string, many: string): string => `${n} ${n < 2 ? one : many}`;

const s: Strings = {
  areas: ['Nuque', 'Épaules', 'Mains', 'Yeux', 'Dos', 'Chevilles'],
  moves: [
    {
      title: 'Une rotation douce',
      detail:
        'Gardez les épaules basses. Tournez un peu la tête à gauche, revenez au centre, puis essayez à droite.',
    },
    {
      title: 'L’oreille vers l’épaule',
      detail:
        'Asseyez-vous bien droit. Laissez une oreille aller vers son épaule, revenez au centre, puis changez de côté. Gardez les deux épaules basses.',
    },
    {
      title: 'Ouvrir la poitrine',
      detail:
        'Asseyez-vous bien droit, les bras détendus. Amenez doucement les épaules en arrière et vers le bas, puis relâchez.',
    },
    {
      title: 'Épaules en cercles lents',
      detail:
        'Montez les épaules vers les oreilles, roulez-les vers l’arrière, puis laissez-les retomber. Faites de petits cercles fluides.',
    },
    {
      title: 'Déplier les mains',
      detail:
        'Détendez les poignets. Ouvrez lentement les doigts, puis laissez-les se replier sans forcer.',
    },
    {
      title: 'Paumes en alternance',
      detail:
        'Posez les avant-bras sur les cuisses. Tournez lentement les paumes vers le haut, puis vers le bas. Gardez les poignets souples.',
    },
    {
      title: 'Regarder au loin',
      detail:
        'Regardez au-delà de l’écran, vers un objet éloigné. Clignez naturellement des yeux. Continuez jusqu’à la consigne suivante.',
    },
    {
      title: 'Tracer un cercle lent',
      detail:
        'Gardez la tête immobile. Tracez un grand cercle lent avec les yeux, clignez, puis tournez dans l’autre sens.',
    },
    {
      title: 'Pivoter sur la chaise',
      detail:
        'Croisez les bras sans serrer. Gardez les hanches immobiles et tournez un peu le buste de chaque côté, en revenant au centre.',
    },
    {
      title: 'Étirement sur le côté',
      detail:
        'Levez un bras et allongez-le doucement vers le haut et sur le côté. Gardez les deux hanches sur l’assise. Baissez-le, puis changez de côté.',
    },
    {
      title: 'Pointer et fléchir',
      detail:
        'Tenez l’assise. Tendez un peu une jambe, pointez les orteils vers l’avant, puis ramenez-les vers vous. Changez de pied.',
    },
    {
      title: 'Talons et pointes',
      detail:
        'Pieds à plat sous les genoux. Levez les deux talons, reposez-les, puis levez les orteils. Allez-y lentement.',
    },
  ],
  cues: {
    'Turn left': 'Tournez à gauche',
    'Turn right': 'Tournez à droite',
    'Tilt left': 'Penchez à gauche',
    'Tilt right': 'Penchez à droite',
    'Reach left': 'Allongez à gauche',
    'Reach right': 'Allongez à droite',
    Hold: 'Maintenez',
    'Back to center': 'Retour au centre',
    'Back and down': 'Arrière et bas',
    Release: 'Relâchez',
    Rest: 'Repos',
    Lift: 'Montez',
    'Roll back': 'Roulez en arrière',
    'Let them drop': 'Laissez retomber',
    Settle: 'Posez-vous',
    'Open wide': 'Ouvrez grand',
    'Curl loosely': 'Repliez sans forcer',
    'Palms up': 'Paumes en haut',
    'Palms down': 'Paumes en bas',
    'Look far away': 'Regardez au loin',
    Blink: 'Clignez',
    'Circle slowly': 'Cercle lent',
    'Circle back': 'Sens inverse',
    'Lower the arm': 'Baissez le bras',
    'Point your toes': 'Pointez les orteils',
    'Draw them back': 'Ramenez-les',
    'Switch feet': 'Changez de pied',
    'Heels up': 'Talons levés',
    Lower: 'Reposez',
    'Toes up': 'Orteils levés',
  },

  reminders: 'Rappels',
  cancel: 'Annuler',
  home: 'Accueil',

  temporaryMode: 'Mode temporaire. L’enregistrement et les rappels sont indisponibles.',
  storageUnavailable:
    'Les modifications sont temporaires. Le stockage de l’appareil est indisponible.',
  checkNotifications: 'Vérifiez les réglages de notification.',
  remindersBlocked:
    'Les rappels sont bloqués. Autorisez les notifications dans les réglages du système ou enregistrez avec les rappels désactivés.',
  checkSystemNotifications: 'Vérifiez les réglages de notification du système et réessayez.',
  allowOrTurnOff:
    'Autorisez les notifications dans les réglages du système ou désactivez les rappels.',
  couldNotSchedule: 'Impossible de programmer les rappels. Réessayez.',
  systemSettings: 'Réglages système',

  updatingSchedule: 'Mise à jour du planning…',
  scheduleUnconfirmed: 'Planning non confirmé',
  remindersOff: 'Rappels désactivés',
  nextBreak: (when) => `Prochaine pause · ${when}`,
  noBreaksInWindow: 'Aucune pause sur cette plage',

  breakReady: 'C’est l’heure de votre pause.',
  breaksTodayMicro: (n) => `${count(n, 'pause', 'pauses')} aujourd’hui`,
  takeABreather: 'Soufflez un peu.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Commencer',
  startBreakSpoken: 'Lance une pause assise guidée',
  safetyHome:
    'Utilisez une chaise stable, sans roulettes. Bougez doucement et arrêtez en cas de douleur ou de vertige.',
  startWith: 'Commencer par',
  rotate: 'Alterner',
  quietUntil: (when) => `Silence jusqu’à ${when}`,
  meetingComingUp: 'Une réunion bientôt ?',
  resumeSchedule: 'Reprendre le planning',
  pauseMinutes: (m) => `Suspendre ${m} min`,
  pauseMinutesSpoken: (m) => `Suspendre les rappels pendant ${m} minutes`,
  doneForToday: 'Fini pour aujourd’hui',
  setWorkHours: 'Régler les horaires',
  browseGuides: 'Voir les guides',
  browseGuidesSpoken: 'Affiche les douze mouvements assis',
  browserTrial:
    'Essai navigateur · Les rappels n’apparaissent que si cette page est ouverte et visible.',

  seatedGuides: 'Guides assis',
  guidesIntro:
    'Pieds en appui. Respirez normalement et restez dans une amplitude facile. Ne faites que les mouvements confortables. En cas de restrictions, demandez l’avis d’un professionnel de santé.',
  chooseArea: (area) => `Choisir ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Commencer les pauses par la zone ${area.toLowerCase()}`,

  secondsLeft: (n) => `Encore ${count(n, 'seconde', 'secondes')} pour ce mouvement`,
  sec: 's',
  paused: 'En pause',
  now: 'Maintenant',
  restWhenYouLike: 'Reposez-vous à votre guise',
  nextMove: (title) => `Ensuite · ${title}`,
  lastMovement: 'Dernier mouvement',
  resume: 'Reprendre',
  pause: 'Pause',
  swapMove: 'Changer',
  endEarly: 'Terminer maintenant',
  stopIfUncomfortable: 'Arrêtez en cas d’inconfort. Reposez-vous quand vous voulez.',
  moveOf: (n, total) => `Mouvement ${n} sur ${total}`,
  moveAnnouncement: (n, total, title) => `Mouvement ${n} sur ${total} : ${title}`,

  breakComplete: 'Pause terminée.',
  breaksTodayCount: (n) => (n < 2 ? 'pause aujourd’hui' : 'pauses aujourd’hui'),
  done: 'Terminé',
  doneSpoken: 'Revient à l’écran d’accueil',

  lastSevenDays: 'Les sept derniers jours',
  daysWithABreak: (n) => `${count(n, 'jour', 'jours')} avec une pause`,
  dayBreaks: (day, n) => `${day}, ${count(n, 'pause', 'pauses')}`,

  yourWorkday: 'Votre journée',
  settingsIntroWeb:
    'Essai navigateur. Gardez cet onglet visible pour voir les rappels dans la page.',
  settingsIntro:
    'Des rappels locaux et discrets. Aucun accès à l’agenda. L’autorisation de notification n’est demandée que si vous enregistrez avec les rappels activés.',
  remindersOn: 'Rappels activés',
  off: 'Désactivés',
  workDays: 'Jours travaillés',
  from: (time) => `De ${time}`,
  until: (time) => `À ${time}`,
  later: 'Plus tard',
  earlier: 'Plus tôt',
  startLater: 'Commencer une heure plus tard',
  startEarlier: 'Commencer une heure plus tôt',
  endLater: 'Finir une heure plus tard',
  endEarlier: 'Finir une heure plus tôt',
  remindEvery: 'Rappel toutes les · minutes',
  lunchMuted: 'Déjeuner silencieux · 12–13',
  muteLunch: 'Silence déjeuner · 12–13',
  scheduleNote:
    'Premier rappel un intervalle après le début du travail. L’heure de fin reste silencieuse. Ouvrez l’app chaque semaine et après un voyage pour actualiser jusqu’à 48 alertes à venir.',
  comingUp: 'À venir',
  noUpcoming: 'Choisissez un jour et prévoyez une plage de travail plus longue.',
  tapsOn: 'Vibrations activées',
  tapsOff: 'Vibrations désactivées',
  tapsOnSpoken: 'Les légères vibrations entre les mouvements sont activées',
  tapsOffSpoken: 'Les légères vibrations entre les mouvements sont désactivées',
  saveSchedule: 'Enregistrer le planning',
  updatingReminders: 'Mise à jour des rappels…',
  onThisDevice: 'Sur cet appareil',
  storedNote:
    'Seuls vos réglages et les 500 dernières heures de fin de pause sont enregistrés sur cet appareil. Aucun compte.',
  statsNote:
    ' Des statistiques d’usage anonymes (ouvertures de l’app, durée des sessions, nombre d’utilisations des fonctions) sont envoyées à notre propre serveur et restent activées tant que vous ne les désactivez pas ci-dessous.',
  privacyPolicy: 'Confidentialité',
  privacyPolicySpoken: 'Ouvre la politique de confidentialité de DeskBreak dans votre navigateur',
  couldNotOpenPrivacy: 'Impossible d’ouvrir la politique de confidentialité.',
  shareHistory: 'Partager l’historique',
  shareHistorySpoken: 'Partage les heures de fin de pause en texte CSV',
  couldNotShare: 'Impossible de partager l’historique.',
  clearHistory: 'Effacer l’historique',
  clearTitle: 'Effacer l’historique des pauses ?',
  clearMessage: (n) =>
    `Cette action supprime ${count(n, 'heure de pause enregistrée', 'heures de pause enregistrées')} de cet appareil. Les réglages sont conservés.`,
  clearConfirm: 'Effacer',
  undoClear: 'Annuler l’effacement',
  undoClearSpoken: 'Rétablit l’historique des pauses que vous venez d’effacer',
  historyCleared: 'Historique effacé.',

  channelName: 'Pauses discrètes au bureau',
  notificationTitle: 'Un moment loin de l’écran',
  notificationBody: 'Envie d’une pause assise ? Ouvrez DeskBreak quand cela vous convient.',
};

export default s;
