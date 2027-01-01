import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Ajouter ${step} à ${name}`,
  best: (count) => `Record ${count}`,
  average: (count) => `Moyenne ${count}`,
  chartSpoken: (sessions, best, average) =>
    sessions === 1
      ? `Dernière séance (${sessions}). Record ${best}, moyenne ${average}.`
      : `${sessions} dernières séances. Record ${best}, moyenne ${average}.`,
  backupNever: 'Aucun fichier de sauvegarde',
  backupAge: (days) =>
    days === 0 ? 'Fichier de sauvegarde créé aujourd’hui' : days === 1 ? 'Fichier de sauvegarde créé hier' : `Fichier de sauvegarde créé il y a ${days} jours`,
};

export default m;
