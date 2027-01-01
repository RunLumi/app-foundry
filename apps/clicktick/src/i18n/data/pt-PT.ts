import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Criar cópia',
  backupHint: 'Todos os contadores e o histórico num ficheiro que fica consigo.',
  restore: 'Restaurar',
  restoreHint: 'Substitua o que está aqui por um ficheiro de cópia.',
  restoreTitle: (counters, sessions) =>
    `Restaurar ${counters} ${counters === 1 ? 'contador' : 'contadores'} e ${sessions} ${sessions === 1 ? 'sessão' : 'sessões'}?`,
  restoreMessage: 'Tudo o que está agora neste telemóvel será substituído. É guardada uma cópia no telemóvel.',
  restoreConfirm: 'Substituir',
  restoreBad: 'Este ficheiro não é uma cópia de segurança do Clicktick ou está danificado. Nada foi alterado.',
  restoreDone: 'Cópia de segurança restaurada.',
};

export default d;
