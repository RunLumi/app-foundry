import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Yedekle',
  backupHint: 'Tüm sayaçlar ve geçmiş, sizde kalan tek bir dosyada.',
  restore: 'Geri yükle',
  restoreHint: 'Buradakileri bir yedek dosyasıyla değiştirin.',
  restoreTitle: (counters, sessions) =>
    `${counters} sayaç ve ${sessions} oturum geri yüklensin mi?`,
  restoreMessage: 'Bu telefonda şu anda bulunan her şey değiştirilecek. Bunların bir kopyası telefonda saklanır.',
  restoreConfirm: 'Değiştir',
  restoreBad: 'Bu dosya bir Clicktick yedeği değil veya hasarlı. Hiçbir şey değiştirilmedi.',
  restoreDone: 'Yedek geri yüklendi.',
};

export default d;
