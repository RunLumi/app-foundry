import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Fazer backup',
  backupHint: 'Todos os contadores e o histórico em um arquivo que você guarda.',
  restore: 'Restaurar',
  restoreHint: 'Substitua o que está aqui por um arquivo de backup.',
  restoreTitle: (counters, sessions) =>
    `Restaurar ${counters} ${counters === 1 ? 'contador' : 'contadores'} e ${sessions} ${sessions === 1 ? 'sessão' : 'sessões'}?`,
  restoreMessage: 'Tudo o que está neste celular será substituído. Uma cópia fica guardada no celular.',
  restoreConfirm: 'Substituir',
  restoreBad: 'Este arquivo não é um backup do Clicktick ou está danificado. Nada foi alterado.',
  restoreDone: 'Backup restaurado.',
};

export default d;
