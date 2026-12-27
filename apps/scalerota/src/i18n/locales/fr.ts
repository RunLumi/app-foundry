import type { Strings } from '../types.ts';

// French treats 0 and 1 as singular.
const count = (n: number, one: string, many: string): string => `${n} ${n < 2 ? one : many}`;
const days = (n: number): string => count(n, 'jour', 'jours');
const entries = (n: number): string => count(n, 'entrée', 'entrées');
const animals = (n: number): string => count(n, 'animal', 'animaux');
const weighIns = (n: number): string => count(n, 'pesée', 'pesées');

const s: Strings = {
  titleAnimal: 'Animal',
  titleLogEntry: 'Entrée',
  titleSettings: 'Réglages',

  save: 'Enregistrer',
  saveChanges: 'Enregistrer les modifications',
  cancel: 'Annuler',
  delete: 'Supprimer',
  close: 'Fermer',
  back: 'Retour',
  backToRoster: 'Revenir à la liste',
  undo: 'Annuler',
  optional: 'Facultatif',
  notInRecords: 'Cet animal ne figure plus dans vos données.',
  somethingWrong: 'Un problème est survenu.',

  sex: { unknown: 'Inconnu', female: 'Femelle', male: 'Mâle' },
  eventKind: {
    feed: 'Repas',
    shed: 'Mue',
    weight: 'Poids',
    care: 'Entretien du terrarium',
    note: 'Note',
  },
  outcome: { eaten: 'Mangé', refused: 'Refusé', regurgitated: 'Régurgité' },
  shedKind: { complete: 'Complète', partial: 'Partielle', stuck: 'Mue coincée notée' },
  careKind: {
    'spot-clean': 'Nettoyage ponctuel',
    'full-clean': 'Nettoyage complet',
    substrate: 'Changement de substrat',
    water: 'Changement d’eau',
    lighting: 'Changement d’ampoule / UVB',
    other: 'Autre',
  },
  feedWord: {
    overdue: 'Jour dépassé',
    today: 'Jour de repas',
    upcoming: 'Au planning',
    unlogged: 'Aucun repas noté',
    'no-interval': 'Sans intervalle',
  },
  logKind: {
    feed: 'Noter le repas',
    shed: 'Noter la mue',
    weight: 'Noter le poids',
    care: 'Noter l’entretien',
    note: 'Ajouter une note',
  },

  grams: (n) => `${n}\u00a0g`,
  cm: (n) => `${n}\u00a0cm`,
  feedItems: (n, item) => `${n} × ${item}`,
  feedCount: (n) => `${n} unités`,

  relDays: (d) => {
    if (d === 0) return 'aujourd’hui';
    if (d === 1) return 'hier';
    if (d > 1) return `il y a ${d} jours`;
    if (d === -1) return 'demain';
    return `dans ${-d} jours`;
  },

  quick: { fed: 'Nourri', refused: 'Refusé', shed: 'Mue', weigh: 'Peser' },
  logFedSpoken: (name) => `Noter un repas aujourd’hui pour ${name}`,
  logRefusedSpoken: (name) => `Noter un refus aujourd’hui pour ${name}`,
  logShedSpoken: (name) => `Noter une mue aujourd’hui pour ${name}`,
  logWeightSpoken: (name) => `Noter un poids pour ${name}`,
  fedLogged: (name) => `Repas noté pour ${name}`,
  refusedLogged: (name) => `Refus noté pour ${name}`,
  shedLogged: (name) => `Mue notée pour ${name}`,
  entrySaveFailed: 'Impossible d’enregistrer cette entrée.',
  entryRemoveFailed: 'Impossible de retirer cette entrée.',
  refusedLast: (n) =>
    n < 2 ? 'Dernière proposition refusée' : `${n} dernières propositions refusées`,
  lastShedWhen: (when) => `Dernière mue ${when}`,
  lastWeightIs: (weight) => `Dernier poids ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'repas prévu', 'repas prévus')} aujourd’hui`,
  pastFeeding: (n) => count(n, 'jour de repas dépassé', 'jours de repas dépassés'),
  settings: 'Réglages',
  addAnimal: 'Ajouter un animal',
  rosterKicker: (date) => `Liste · ${date}`,
  yourAnimals: 'Vos animaux',
  recordsOpenFailed: (detail) => `Impossible d’ouvrir les données\u00a0: ${detail}`,
  loadingRecords: 'Chargement des données',
  emptyTitle: 'Étiquetez votre premier terrarium.',
  emptyBody:
    'Touchez Nourri, Refusé, Mue ou Peser sur une vignette. Sur cet appareil, sans compte.',
  noEnclosure: 'Aucune étiquette de terrarium',
  mealFigure: (d) => `${d}\u00a0j`,
  noMealCaption: 'aucun repas noté',
  sinceMealCaption: 'depuis le repas',
  aboutNumbers: 'À propos de ces chiffres',
  aboutNumbersBody:
    'Les jours de repas viennent uniquement de vos propres intervalles. ScaleRota n’évalue pas la santé\u00a0; en cas d’inquiétude, contactez un vétérinaire pour reptiles.',
  freeLimitNote:
    'La version gratuite couvre un animal. Pro ajoute d’autres animaux, les rappels, l’export et la sauvegarde.',
  tileHint:
    'Ouvre le journal de soins. Actions pour noter un repas, un refus, une mue ou un poids.',

  sinceMeal: (d) => {
    if (d === null) return 'Aucun repas noté';
    if (d < 0) return 'Dernier repas daté dans le futur';
    if (d === 0) return 'A mangé aujourd’hui';
    return `${days(d)} depuis le dernier repas`;
  },
  feedOverdue: (n) => `Le jour de repas était il y a ${days(n)}`,
  feedToday: 'Jour de repas aujourd’hui',
  feedTomorrow: 'Prochain repas demain',
  feedIn: (n) => `Prochain repas dans ${days(n)}`,
  feedUnlogged: 'Notez un repas pour démarrer votre intervalle',
  feedNoInterval: 'Aucun intervalle de repas défini',
  noWeight: 'Aucun poids noté',
  weightOn: (weight, date) => `${weight} le ${date}`,
  weightSame: (weight) => `${weight} · identique au précédent`,
  weightChange: (weight, change, date) => `${weight} · ${change} depuis le ${date}`,
  chartSpoken: (n, min, max, latest) =>
    `Poids, ${weighIns(n)} de ${min} à ${max}, dernière à ${latest}`,
  chartSameSpoken: (n, weight) =>
    `Poids, ${weighIns(n)}, ${n < 2 ? 'à' : 'toutes à'} ${weight}`,
  chartMin: (weight) => `min. ${weight}`,
  chartMax: (weight) => `max. ${weight}`,

  sinceDate: (date) => `depuis le ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Tous les jours (votre réglage)' : `Tous les ${n} jours (votre réglage)`,
  setIntervalHint: 'Définissez un intervalle pour voir les jours de repas',
  editName: (name) => `Modifier ${name}`,
  careLog: 'Journal de soins',
  careLogCount: (n) => `Journal de soins · ${n}`,
  statLastMeal: 'Dernier repas',
  eatenWhen: (when) => `Mangé ${when}`,
  noEatenFeeding: 'Aucun repas mangé noté',
  statNextFeeding: 'Prochain repas',
  statRefusals: 'Refus consécutifs',
  none: 'Aucun',
  fromLatestFeeding: 'D’après la dernière entrée de repas',
  statSheds: 'Mues',
  lastShedOn: (date) => `Dernière le ${date}`,
  noShed: 'Aucune mue notée',
  shedGaps: (list) => `Jours entre les dernières mues\u00a0: ${list}`,
  shedGapsHint: 'Les écarts s’affichent après deux mues',
  statWeight: 'Poids',
  lastWeighIns: (n) => (n < 2 ? 'Dernière pesée' : `${n} dernières pesées`),
  latestVsPrevious: 'Dernière valeur par rapport à la précédente',
  notHealth:
    'Décrit ce que vous avez noté, pas l’état de santé. En cas d’inquiétude, contactez un vétérinaire pour reptiles.',
  filterCareLog: 'Filtrer le journal de soins',
  all: 'Tout',
  showAll: (n) => `Afficher toutes les entrées, ${n}`,
  showKind: (kind, n) => `Afficher les entrées «\u00a0${kind}\u00a0», ${n}`,
  nothingLogged: 'Rien de noté pour l’instant.',
  logEntry: 'Ajouter une entrée',
  logEntrySpoken: 'Ajouter une entrée au journal',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}\u00a0: ${detail}`,
  editEntryHint: 'Modifier cette entrée',

  errInterval: (max) =>
    `L’intervalle de repas doit être un nombre entier de jours de 1 à ${max}.`,
  animalSaveFailed: 'Impossible d’enregistrer cet animal.',
  animalDeleteFailed: 'Impossible de supprimer cet animal.',
  deleteAnimalTitle: (name) => `Supprimer ${name}\u202f?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Cette action est irréversible.'
      : `${entries(n)} du journal ${n < 2 ? 'sera aussi supprimée' : 'seront aussi supprimées'}. Cette action est irréversible.`,
  addToRoster: 'Ajouter à la liste',
  name: 'Nom',
  namePh: 'p. ex. Mango',
  species: 'Espèce',
  speciesPh: 'Facultatif, p. ex. python royal',
  morph: 'Phase',
  sexLabel: 'Sexe',
  sinceField: 'Date d’éclosion ou d’acquisition (facultatif)',
  enclosure: 'Étiquette du terrarium',
  enclosurePh: 'Facultatif, p. ex. Rack A · Bac 3',
  enclosureHelp: 'Affichée sur l’étiquette de la vignette.',
  interval: 'Intervalle de repas (jours)',
  intervalHelp: 'Votre propre rythme, compté depuis le dernier repas. Jamais suggéré.',
  notes: 'Notes',
  notesPh: 'Tout ce que vous voulez garder en mémoire',
  deleteAnimal: 'Supprimer l’animal',
  deleteAnimalSpoken: 'Supprimer l’animal et son journal',
  deleteAnimalHint: 'Retire tout le journal de soins de cet appareil',

  chooseEntryDate: 'Choisissez la date de cette entrée.',
  errGramsRequired: 'Saisissez le poids en grammes entiers.',
  entryDeleteFailed: 'Impossible de supprimer cette entrée.',
  deleteEntryTitle: 'Supprimer cette entrée\u202f?',
  deleteEntryBody: (kind, date, detail) =>
    `Cette entrée sera retirée\u00a0: ${kind} du ${date} (${detail}). Cette action est irréversible.`,
  entryType: 'Type d’entrée',
  date: 'Date',
  foodItem: 'Proie ou aliment',
  foodItemPh: 'Facultatif, p. ex. petit rat',
  howMany: 'Quantité',
  outcomeLabel: 'Résultat',
  weightGrams: 'Poids (grammes)',
  weightPh: (example) => `p. ex. ${example}`,
  weightHelp: 'Grammes entiers uniquement.',
  lengthCm: 'Longueur (cm)',
  lengthPh: (example) => `Facultatif, p. ex. ${example}`,
  lengthHelp: 'Une décimale au maximum.',
  note: 'Note',
  noteRequired: 'Note (obligatoire)',
  notePh: 'De quoi voulez-vous vous souvenir\u202f?',
  deleteEntry: 'Supprimer l’entrée',
  deleteEntrySpoken: 'Supprimer cette entrée',

  errNameRequired: 'Donnez un nom à l’animal.',
  errTooLong: (max) => `Saisissez moins de ${max} caractères.`,
  errNoteRequired: 'Rédigez une note pour cette entrée.',
  errGramsFormat: (example) => `Saisissez le poids en grammes entiers, comme ${example}.`,
  errGramsMin: 'Le poids doit être d’au moins 1 g.',
  errTooLarge: 'Ce nombre est trop grand.',
  errLengthFormat: (example) =>
    `Saisissez la longueur en cm avec une décimale au maximum, comme ${example}.`,
  errLengthMin: 'La longueur doit être supérieure à 0 cm.',
  errCount: (max) => `La quantité doit être un nombre entier de 1 à ${max}.`,
  errDate: 'Choisissez une date valide.',

  dateHint: 'Ouvre le sélecteur de date',
  notSet: 'non défini',
  chooseDate: 'Choisir une date',
  clearField: (label) => `Effacer\u00a0: ${label}`,
  dismiss: 'Fermer le message',
  undoSpoken: (message) => `Annuler\u00a0: ${message}`,
  undoAvailable: (message) => `${message}. Annulation possible.`,

  recoveryUnreadable: 'Impossible de lire la copie de secours.',
  remindersOff: 'Les rappels sont désactivés.',
  remindersOn:
    'Vous recevrez un rappel chaque jour de repas, pour les animaux ayant un intervalle défini.',
  notificationsBlocked:
    'Les notifications de ScaleRota sont désactivées dans les réglages du système.',
  restoreTitle: 'Remplacer toutes les données\u202f?',
  backupHas: (a, e) => `Cette sauvegarde contient ${animals(a)} et ${entries(e)}.`,
  backupMade: (date) => `Elle a été créée le ${date}.`,
  restoreReplaces: 'Tout ce qui se trouve dans ScaleRota sera remplacé.',
  recoveryNote:
    'Une copie de secours de vos données actuelles reste sur cet appareil tant que vous ne la supprimez pas.',
  replace: 'Remplacer',
  restoreCancelled: 'Restauration annulée. Rien n’a été modifié.',
  restoredUndo: 'Sauvegarde restaurée. Annulez depuis Copie de secours.',
  restored: 'Sauvegarde restaurée.',
  deleteAllTitle: 'Supprimer toutes les données\u202f?',
  deleteAllBody:
    'Tous les animaux et toutes les entrées de cet appareil seront retirés. Une copie de secours reste sur cet appareil tant que vous ne la supprimez pas. Les fichiers exportés ailleurs ne sont pas concernés.',
  deleteEverything: 'Tout supprimer',
  deletedUndo: 'Toutes les données ont été supprimées. Annulez depuis Copie de secours.',
  deleted: 'Toutes les données ont été supprimées de cet appareil.',
  putBackTitle: 'Rétablir la copie de secours\u202f?',
  putBackBody:
    'Vos données actuelles seront remplacées par la copie de secours. Cette action est irréversible.',
  putBack: 'Rétablir',
  putBackDone: 'Copie de secours rétablie.',
  discardTitle: 'Supprimer la copie de secours\u202f?',
  discardBody: 'Vous ne pourrez plus annuler la dernière restauration ou suppression.',
  discard: 'Supprimer',
  discarded: 'Copie de secours supprimée.',
  recoveryCopy: 'Copie de secours',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'copie créée récemment'
        : daysAgo <= 0
          ? 'copie créée aujourd’hui'
          : daysAgo === 1
            ? 'copie créée hier'
            : `copie créée il y a ${daysAgo} jours`;
    return `${animals(a)} et ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Annuler à l’aide de la copie de secours',
  discardSpoken: 'Supprimer la copie de secours',
  plan: 'Formule',
  proActive: 'ScaleRota Pro est actif sur cet appareil.',
  freePlan: 'Formule gratuite\u00a0: un animal.',
  seePro: 'Voir Pro',
  seeProSpoken: 'Voir ScaleRota Pro',
  restorePurchases: 'Restaurer les achats',
  reminders: 'Rappels',
  feedingReminders: 'Rappels des jours de repas',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Utilise l’intervalle propre à chaque animal. Aucun rythme suggéré.',
  yourRecords: 'Vos données',
  recordsStay: 'Les données restent sur cet appareil.',
  statisticsNote:
    'Les statistiques d’utilisation anonymes sont activées tant que vous ne les désactivez pas ici.',
  exportCsv: 'Exporter CSV',
  exported: (n) => `${count(n, 'entrée exportée', 'entrées exportées')}.`,
  saveBackup: 'Enregistrer une sauvegarde',
  saveBackupSpoken: 'Enregistrer une sauvegarde',
  restoreBackup: 'Restaurer une sauvegarde',
  restoreBackupSpoken: 'Restaurer à partir d’une sauvegarde',
  deleteAll: 'Tout supprimer',
  deleteAllSpoken: 'Supprimer toutes les données',
  about: 'À propos',
  aboutBody:
    'ScaleRota sert à tenir un registre. L’app ne donne aucun conseil vétérinaire, de santé ou d’élevage et n’interprète ni les refus, ni les mues, ni les variations de poids. Si vous vous inquiétez pour votre animal, contactez un vétérinaire pour reptiles.',
  privacy: 'Confidentialité',
  support: 'Assistance',
  version: (v) => `Version ${v}`,

  sharingUnavailable: 'Le partage de fichiers n’est pas disponible sur cet appareil.',
  exportTitle: 'Exporter le journal de soins',
  backupTitle: 'Enregistrer la sauvegarde ScaleRota',
  fileTooLarge: 'Ce fichier est trop volumineux pour être une sauvegarde ScaleRota.',
  recoveryUnreadableNothing:
    'Impossible de lire la copie de secours. Rien n’a été modifié.',
  errNotBackup: 'Ce fichier n’est pas une sauvegarde ScaleRota.',
  errNewer: 'Cette sauvegarde provient d’une version plus récente de ScaleRota.',
  errUnsupported: 'Cette version de sauvegarde n’est pas prise en charge.',
  errBackupInvalid: 'Cette sauvegarde est endommagée ou incomplète. Rien n’a été modifié.',
  errBackupTooLarge: 'Cette sauvegarde est trop volumineuse.',
  channelName: 'Jours de repas',
  remindTitle: (name) => `Jour de repas\u00a0: ${name}`,
  remindBody: (n) =>
    `Votre intervalle de ${days(n)} depuis la dernière entrée de repas se termine aujourd’hui.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro est actif.',
  proTitle: 'De la place pour tout le rack.',
  proReasonAnimals: 'La version gratuite garde un animal. Pro en ajoute.',
  perks: {
    animals: [
      'Toute la collection',
      'Tous les animaux dans la liste. La version gratuite en couvre un.',
    ],
    reminders: [
      'Rappels des jours de repas',
      'Une notification locale chaque jour de repas, selon votre propre intervalle. Sans compte.',
    ],
    csv: ['Export CSV', 'L’historique des repas, mues, poids et soins dans n’importe quel tableur.'],
    backup: [
      'Sauvegarde et restauration',
      'Enregistrez un fichier que vous contrôlez\u00a0; restaurez-le sur un nouveau téléphone.',
    ],
  },
  proThanks: 'Merci. Tout est débloqué sur cet appareil.',
  loadingPrices: 'Chargement des prix',
  storeUnreachable:
    'La boutique est inaccessible pour le moment. Vérifiez votre connexion et réessayez — vos données sont en sécurité dans tous les cas.',
  subsUnavailable:
    'Les abonnements ne sont pas disponibles dans la boutique pour le moment. Réessayez plus tard — vos données sont en sécurité dans tous les cas.',
  perYear: (price) => `${price} par an`,
  perMonth: (price) => `${price} par mois`,
  annualHint: 'Lance un abonnement annuel via votre compte de la boutique',
  monthlyHint: 'Lance un abonnement mensuel via votre compte de la boutique',
  waitingStore: 'En attente de la boutique',
  legal: (account) =>
    `Les abonnements se renouvellent automatiquement au prix affiché, sauf résiliation au moins 24 heures avant la fin de la période en cours. Le paiement est débité de votre ${account}. Vous pouvez gérer ou résilier l’abonnement à tout moment dans les réglages de la boutique. Vos données restent sur cet appareil, que vous soyez abonné ou non.`,
  appleAccount: 'compte Apple',
  googleAccount: 'compte Google Play',
  manageSub: 'Gérer l’abonnement',
  terms: 'Conditions d’utilisation',
};

export default s;
