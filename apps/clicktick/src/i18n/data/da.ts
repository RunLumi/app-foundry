import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sikkerhedskopiér',
  backupHint: 'Alle tællere og historik i én fil, du selv gemmer.',
  restore: 'Gendan',
  restoreHint: 'Erstat det, der er her, med en sikkerhedskopi.',
  restoreTitle: (counters, sessions) =>
    `Gendan ${counters} ${counters === 1 ? 'tæller' : 'tællere'} og ${sessions} ${sessions === 1 ? 'session' : 'sessioner'}?`,
  restoreMessage: 'Alt på denne telefon bliver erstattet. En kopi af det gemmes på telefonen.',
  restoreConfirm: 'Erstat',
  restoreBad: 'Filen er ikke en Clicktick-sikkerhedskopi, eller den er beskadiget. Intet blev ændret.',
  restoreDone: 'Sikkerhedskopien er gendannet.',
};

export default d;
