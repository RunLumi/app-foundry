import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Back up',
  backupHint: 'All counters and history in one file you keep.',
  restore: 'Restore',
  restoreHint: 'Replace what is here with a backup file.',
  restoreTitle: (counters, sessions) =>
    `Restore ${counters} ${counters === 1 ? 'counter' : 'counters'} and ${sessions} ${sessions === 1 ? 'session' : 'sessions'}?`,
  restoreMessage: 'Everything on this phone now is replaced. A copy of it is kept on the phone.',
  restoreConfirm: 'Replace',
  restoreBad: 'This file is not a Clicktick backup, or it is damaged. Nothing was changed.',
  restoreDone: 'Backup restored.',
};

export default d;
