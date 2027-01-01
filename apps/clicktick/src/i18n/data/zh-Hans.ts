import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: '备份',
  backupHint: '所有计数器和历史记录，存入一个由你保管的文件。',
  restore: '恢复',
  restoreHint: '用备份文件替换这里的内容。',
  restoreTitle: (counters, sessions) =>
    `恢复 ${counters} 个计数器和 ${sessions} 条记录？`,
  restoreMessage: '此手机上现有的所有内容都将被替换，原内容的副本会保留在手机上。',
  restoreConfirm: '替换',
  restoreBad: '此文件不是 Clicktick 备份，或已损坏。未做任何更改。',
  restoreDone: '备份已恢复。',
};

export default d;
