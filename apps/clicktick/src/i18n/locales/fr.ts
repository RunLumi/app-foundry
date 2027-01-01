import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Laiton', signal: 'Rouge', teal: 'Sarcelle', cobalt: 'Bleu', moss: 'Vert', plum: 'Prune' },

  countersTitle: 'Compteurs',
  addCounter: 'Ajouter un compteur',
  defaultName: 'Compteur',
  emptyTitle: 'Comptez tout',
  emptyHint: 'Entrées, tours, répétitions, rangs. Un toucher pour chacun.',
  openSettings: 'Réglages',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} sur ${goal}`),
  openHint: 'Ouvre le compteur.',
  goalShort: (goal) => `Objectif ${goal}`,

  back: 'Retour',
  plateHint: (step) => `Touchez n’importe où pour ajouter ${step}. Balayez vers le haut ou le bas pour modifier le total.`,
  minus: (step) => `Retirer ${step}`,
  undo: 'Annuler le dernier toucher',
  edit: 'Modifier le compteur',
  history: 'Historique',
  reset: 'Réinitialiser',
  resetHint: 'Maintenir pour réinitialiser',
  savedToHistory: 'Enregistré dans l’historique',
  undoReset: 'Annuler',
  goalReached: 'Objectif atteint',
  pace: (perMinute) => `${perMinute} par min`,
  lastMinute: (n) => `${n} sur la dernière minute`,
  sinceLast: (clock) => `Dernier toucher il y a ${clock}`,
  sessionTime: (clock) => `Séance ${clock}`,
  notStarted: 'Touchez pour commencer à compter',
  atLimit: 'C’est le total maximal.',

  editTitle: 'Modifier le compteur',
  name: 'Nom',
  step: 'Pas',
  stepSpoken: (n) => `Pas de ${n}`,
  goal: 'Objectif',
  noGoal: 'Sans objectif',
  goalValue: (n) => `Objectif ${n}`,
  lessGoal: 'Diminuer l’objectif',
  moreGoal: 'Augmenter l’objectif',
  colorLabel: 'Couleur',
  save: 'Enregistrer',
  cancel: 'Annuler',
  deleteCounter: 'Supprimer',
  deleteTitle: (name) => `Supprimer ${name}\u00a0?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Son total de ${count} sera définitivement perdu.`
      : `Son total de ${count} et ${sessions} ${sessions === 1 ? 'séance enregistrée' : 'séances enregistrées'} seront définitivement perdus.`,

  historyEmptyTitle: 'Aucune séance',
  historyEmptyHint: 'Réinitialisez un compteur pour enregistrer sa séance ici.',
  sessionRow: (when, count, duration) => `${when} · ${count} en ${duration}`,
  shareCsv: 'Partager le CSV',
  runningNow: 'Comptage en cours',

  settingsTitle: 'Réglages',
  counting: 'Comptage',
  tapClick: 'Vibration au toucher',
  tapClickHint: 'Une légère vibration à chaque comptage.',
  keepAwake: 'Écran toujours allumé',
  keepAwakeHint: 'Tant qu’un compteur est ouvert.',
  data: 'Vos données',
  exportAll: 'Tout exporter',
  exportHint: 'Toutes les séances dans un fichier CSV pour tableur.',
  about: 'À propos',
  privacy: 'Confidentialité',
  support: 'Assistance',
  terms: 'Conditions d’utilisation',
  footer: 'Sans pub, sans compte. Fonctionne hors ligne.',
  unreadable: 'Impossible de lire les données enregistrées. Elles sont mises de côté et rien n’a été écrit par-dessus.',
  shareFailed: 'Impossible de partager le fichier.',

  csv: {
    counter: 'Compteur', started: 'Début', ended: 'Fin', count: 'Total', taps: 'Touchers', perMinute: 'Par minute',
    status: 'État', running: 'en cours', filed: 'enregistrée',
  },
};

export default s;
