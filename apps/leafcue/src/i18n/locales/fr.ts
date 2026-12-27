import type { Strings } from '../types.ts';

// French treats 0 and 1 as singular.
const count = (n: number, one: string, many: string): string => `${n} ${n < 2 ? one : many}`;
const plants = (n: number): string => count(n, 'plante', 'plantes');
const days = (n: number): string => count(n, 'jour', 'jours');
const every = (n: number): string => (n === 1 ? 'tous les jours' : `tous les ${n} jours`);

const s: Strings = {
  today: 'Aujourd’hui',
  addPlant: 'Ajouter une plante',
  settings: 'Réglages',
  allWatered: 'Tout est arrosé',
  nextUp: (name, due) => `Ensuite\u00a0: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Tout est arrosé. Ensuite\u00a0: ${name}, ${due}`,
  needWater: (n) => (n < 2 ? 'plante a soif' : 'plantes ont soif'),
  needWaterSpoken: (n) => `${plants(n)} à arroser aujourd’hui`,
  waterAll: 'Tout arroser',
  waterOneSpoken: (name) => `Arroser ${name}`,
  waterAllSpoken: (n) => (n < 2 ? `Arroser ${n} plante` : `Arroser les ${n} plantes`),
  waterNow: 'À arroser',
  comingUp: 'À venir',
  yourPlants: 'Vos plantes',
  due: (d) =>
    d < 0
      ? `${days(-d)} de retard`
      : d === 0
        ? 'Aujourd’hui'
        : d === 1
          ? 'Demain'
          : `Dans ${d} jours`,
  everyShort: (n) => (n === 1 ? 'chaque jour' : `tous les ${n}\u00a0j`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Arroser',
  snoozeDay: 'Reporter d’un jour',
  rowHintActions: 'Ouvre la plante. D’autres actions sont disponibles.',
  rowHintEdit: 'Modifier la plante',
  wateredTodaySpoken: (name) => `${name}\u00a0: arrosage fait aujourd’hui`,
  emptyTitle: 'Aucune plante',
  emptyBody: 'Ajoutez-en une et recevez un rappel quand elle a soif.',
  wateredOne: (name) => `Arrosage fait\u00a0: ${name}`,
  wateredMany: (n) => count(n, 'plante arrosée', 'plantes arrosées'),
  snoozedOne: (name) => `Arrosage reporté\u00a0: ${name}`,
  undo: 'Annuler',
  undoWatering: 'Annuler l’arrosage',
  undoSnooze: 'Annuler le report',

  plant: 'Plante',
  editPlant: 'Modifier la plante',
  newPlant: 'Nouvelle plante',
  name: 'Nom',
  namePlaceholder: 'Monstera, basilic…',
  plantName: 'Nom de la plante',
  livesIn: 'Emplacement',
  spots: {
    living: 'Salon',
    bedroom: 'Chambre',
    kitchen: 'Cuisine',
    bath: 'Salle de bains',
    office: 'Bureau',
    outdoor: 'Extérieur',
  },
  waterEvery: 'Fréquence d’arrosage',
  days,
  daysShort: (n) => `${n}\u00a0j`,
  daysBetweenSpoken: 'Jours entre deux arrosages',
  lastWatered: 'Dernier arrosage',
  ago: (n) => (n === 0 ? 'Aujourd’hui' : n === 1 ? 'Hier' : `Il y a ${n} jours`),
  daysSinceSpoken: 'Jours depuis le dernier arrosage',
  less: (what) => `Moins\u00a0: ${what}`,
  more: (what) => `Plus\u00a0: ${what}`,
  recentWaterings: 'Arrosages récents',
  wateredOnSpoken: (dates) => `Arrosages\u00a0: ${dates}`,
  habit: (n) => `Vous arrosez environ ${every(n)}`,
  useHabit: (n) => `Choisir ${days(n)}`,
  nextWatering: 'Prochain arrosage',
  save: 'Enregistrer',
  removePlant: 'Retirer la plante',
  removeTitle: (name) => `Retirer ${name}\u202f?`,
  removeBody: 'Son historique d’arrosage sera aussi supprimé.',
  keep: 'Conserver',
  remove: 'Retirer',
  maxPlants: (max) => `Leafcue peut contenir jusqu’à ${max} plantes.`,
  couldNotSave: 'Impossible d’enregistrer cette plante.',
  errName: 'Donnez un nom à la plante.',
  errNameLong: (max) => `Le nom doit compter moins de ${max} caractères.`,
  errSpot: 'Choisissez où se trouve la plante.',
  errInterval: (min, max) => `Intervalle d’arrosage\u00a0: ${min}–${max} jours.`,
  errDay: 'Choisissez une date valide pour le dernier arrosage.',
  errFuture: 'Le dernier arrosage ne peut pas être dans le futur.',

  reminders: 'Rappels',
  wateringReminders: 'Rappels d’arrosage',
  remindersHint: 'Une alerte chaque jour d’arrosage.',
  remindAt: 'Me le rappeler à',
  reminderTime: 'Heure du rappel',
  notificationsOffTitle: 'Notifications désactivées',
  notificationsOffBody:
    'Autorisez les notifications pour Leafcue dans Réglages afin de recevoir les rappels d’arrosage.',
  notNow: 'Pas maintenant',
  openSettings: 'Ouvrir les réglages',
  data: 'Données',
  saveBackup: 'Enregistrer une sauvegarde',
  restoreBackup: 'Restaurer une sauvegarde',
  saveBackupDialog: 'Enregistrer la sauvegarde Leafcue',
  about: 'À propos',
  privacy: 'Confidentialité',
  support: 'Assistance',
  deleteAllPlants: 'Supprimer les plantes',
  deleteAllTitle: 'Supprimer toutes les plantes\u202f?',
  deleteAllBody: (n) =>
    `${plants(n)} et ${n < 2 ? 'son' : 'leur'} historique d’arrosage seront supprimés. Cette action est irréversible.`,
  cancel: 'Annuler',
  deleteAll: 'Tout supprimer',
  nothingToBackUp: 'Rien à sauvegarder',
  addFirst: 'Ajoutez d’abord une plante.',
  couldNotSaveBackup: 'Échec de la sauvegarde',
  tryAgain: 'Réessayez.',
  couldNotRestore: 'Échec de la restauration',
  couldNotRead: 'Impossible de lire ce fichier.',
  nothingToRestore: 'Rien à restaurer',
  backupEmpty: 'Cette sauvegarde ne contient aucune plante.',
  restoreTitle: (n) => `Restaurer ${plants(n)}\u202f?`,
  backupFrom: (date) => `Sauvegarde du ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Les plantes de la sauvegarde sont ajoutées à Leafcue.',
  restoreReplaces: (n) =>
    `${n < 2 ? 'Votre plante actuelle sera remplacée' : `Vos ${n} plantes actuelles seront remplacées`}. Cette action est irréversible.`,
  restore: 'Restaurer',
  errNotBackup: 'Ce fichier n’est pas une sauvegarde Leafcue.',
  errNewerBackup:
    'Cette sauvegarde provient d’une version plus récente de Leafcue. Mettez d’abord l’app à jour.',
  errTooManyInBackup: (max) => `Une sauvegarde peut contenir jusqu’à ${max} plantes.`,
  errDamagedBackup:
    'Certaines plantes de cette sauvegarde sont endommagées, rien n’a donc été restauré.',
  errBackupTooLarge: 'Ce fichier est trop volumineux pour être une sauvegarde Leafcue.',
  errSharing: 'Le partage de fichiers n’est pas disponible sur cet appareil.',
  footer: (version) =>
    `Leafcue ${version} · Sans pub ni compte. Vos plantes restent sur cet appareil.`,

  remindOneTitle: (name) => `${name} a soif`,
  remindOneDue: (n) => `À arroser aujourd’hui · ${every(n)}`,
  remindOneLate: 'Toujours en attente d’eau',
  remindManyTitle: (n) => `${plants(n)} à arroser`,
  remindManyBody: (names, more) =>
    more > 0 ? `${names} et ${count(more, 'autre', 'autres')}` : names,
};

export default s;
