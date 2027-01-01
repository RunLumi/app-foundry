import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Hacer copia',
  backupHint: 'Todos los contadores y el historial en un archivo que conservas.',
  restore: 'Restaurar',
  restoreHint: 'Sustituye lo que hay aquí por un archivo de copia.',
  restoreTitle: (counters, sessions) =>
    `¿Restaurar ${counters} ${counters === 1 ? 'contador' : 'contadores'} y ${sessions} ${sessions === 1 ? 'sesión' : 'sesiones'}?`,
  restoreMessage: 'Se sustituirá todo lo que hay ahora en este teléfono. Se guarda una copia en el teléfono.',
  restoreConfirm: 'Sustituir',
  restoreBad: 'Este archivo no es una copia de Clicktick o está dañado. No se ha cambiado nada.',
  restoreDone: 'Copia restaurada.',
};

export default d;
