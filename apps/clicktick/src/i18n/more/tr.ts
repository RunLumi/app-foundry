import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${name} sayacına ${step} ekle`,
  best: (count) => `En yüksek ${count}`,
  average: (count) => `Ortalama ${count}`,
  chartSpoken: (sessions, best, average) =>
    `Son ${sessions} oturum. En yüksek ${best}, ortalama ${average}.`,
  backupNever: 'Henüz yedek dosyası yok',
  backupAge: (days) =>
    days === 0 ? 'Yedek dosyası bugün oluşturuldu' : days === 1 ? 'Yedek dosyası dün oluşturuldu' : `Yedek dosyası ${days} gün önce oluşturuldu`,
};

export default m;
