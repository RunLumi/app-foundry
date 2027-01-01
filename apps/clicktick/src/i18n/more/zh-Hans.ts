import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `给“${name}”加 ${step}`,
  best: (count) => `最高 ${count}`,
  average: (count) => `平均 ${count}`,
  chartSpoken: (sessions, best, average) =>
    `最近 ${sessions} 条记录。最高 ${best}，平均 ${average}。`,
  backupNever: '尚无备份文件',
  backupAge: (days) =>
    days === 0 ? '备份文件创建于今天' : days === 1 ? '备份文件创建于昨天' : `备份文件创建于 ${days} 天前`,
};

export default m;
