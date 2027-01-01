import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `將「${name}」加 ${step}`,
  best: (count) => `最高 ${count}`,
  average: (count) => `平均 ${count}`,
  chartSpoken: (sessions, best, average) =>
    `最近 ${sessions} 筆紀錄。最高 ${best}，平均 ${average}。`,
  backupNever: '尚無備份檔案',
  backupAge: (days) =>
    days === 0 ? '備份檔案建立於今天' : days === 1 ? '備份檔案建立於昨天' : `備份檔案建立於 ${days} 天前`,
};

export default m;
