import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Esegui backup',
  backupHint: 'Tutti i contatori e la cronologia in un file che conservi tu.',
  restore: 'Ripristina',
  restoreHint: 'Sostituisci i dati presenti con un file di backup.',
  restoreTitle: (counters, sessions) =>
    `Ripristinare ${counters} ${counters === 1 ? 'contatore' : 'contatori'} e ${sessions} ${sessions === 1 ? 'sessione' : 'sessioni'}?`,
  restoreMessage: 'Tutto ciò che si trova ora su questo telefono verrà sostituito. Una copia resta sul telefono.',
  restoreConfirm: 'Sostituisci',
  restoreBad: 'Questo file non è un backup di Clicktick o è danneggiato. Non è stato modificato nulla.',
  restoreDone: 'Backup ripristinato.',
};

export default d;
