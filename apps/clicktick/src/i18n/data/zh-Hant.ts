import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: '備份',
  backupHint: '所有計數器和歷史紀錄，存成一個由你保管的檔案。',
  restore: '回復',
  restoreHint: '用備份檔案取代這裡的內容。',
  restoreTitle: (counters, sessions) =>
    `要回復 ${counters} 個計數器和 ${sessions} 筆紀錄嗎？`,
  restoreMessage: '此手機目前的所有內容都會被取代，原內容的副本會保留在手機上。',
  restoreConfirm: '取代',
  restoreBad: '這個檔案不是 Clicktick 備份，或已損毀。未做任何變更。',
  restoreDone: '已回復備份。',
};

export default d;
