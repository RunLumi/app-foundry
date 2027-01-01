import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sauvegarder',
  backupHint: 'Tous les compteurs et l’historique dans un fichier que vous gardez.',
  restore: 'Restaurer',
  restoreHint: 'Remplacez le contenu actuel par un fichier de sauvegarde.',
  restoreTitle: (counters, sessions) =>
    `Restaurer ${counters} ${counters < 2 ? 'compteur' : 'compteurs'} et ${sessions} ${sessions < 2 ? 'séance' : 'séances'} ?`,
  restoreMessage: 'Tout ce qui se trouve sur ce téléphone sera remplacé. Une copie en est conservée sur le téléphone.',
  restoreConfirm: 'Remplacer',
  restoreBad: 'Ce fichier n’est pas une sauvegarde Clicktick, ou il est endommagé. Rien n’a été modifié.',
  restoreDone: 'Sauvegarde restaurée.',
};

export default d;
