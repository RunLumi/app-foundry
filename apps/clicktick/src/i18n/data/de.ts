import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sichern',
  backupHint: 'Alle Zähler und der Verlauf in einer Datei, die du behältst.',
  restore: 'Wiederherstellen',
  restoreHint: 'Ersetze die Daten hier durch eine Sicherungsdatei.',
  restoreTitle: (counters, sessions) =>
    `${counters} Zähler und ${sessions} ${sessions === 1 ? 'Sitzung' : 'Sitzungen'} wiederherstellen?`,
  restoreMessage: 'Alles, was jetzt auf diesem Handy ist, wird ersetzt. Eine Kopie davon bleibt auf dem Handy.',
  restoreConfirm: 'Ersetzen',
  restoreBad: 'Diese Datei ist keine Clicktick-Sicherung oder ist beschädigt. Nichts wurde geändert.',
  restoreDone: 'Sicherung wiederhergestellt.',
};

export default d;
