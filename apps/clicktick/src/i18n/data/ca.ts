import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Fes una còpia',
  backupHint: 'Tots els comptadors i l’historial en un fitxer que conserves.',
  restore: 'Restaura',
  restoreHint: 'Substitueix el que hi ha aquí amb un fitxer de còpia.',
  restoreTitle: (counters, sessions) =>
    `Vols restaurar ${counters} ${counters === 1 ? 'comptador' : 'comptadors'} i ${sessions} ${sessions === 1 ? 'sessió' : 'sessions'}?`,
  restoreMessage: 'Se substituirà tot el que hi ha ara en aquest telèfon. Se’n desa una còpia al telèfon.',
  restoreConfirm: 'Substitueix',
  restoreBad: 'Aquest fitxer no és una còpia de Clicktick o està malmès. No s’ha canviat res.',
  restoreDone: 'S’ha restaurat la còpia.',
};

export default d;
