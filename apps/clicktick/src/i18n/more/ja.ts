import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${name}に${step}追加`,
  best: (count) => `最高 ${count}`,
  average: (count) => `平均 ${count}`,
  chartSpoken: (sessions, best, average) =>
    `直近${sessions}件のセッション。最高${best}、平均${average}。`,
  backupNever: 'バックアップファイルは未作成です',
  backupAge: (days) =>
    days === 0 ? '今日バックアップファイルを作成' : days === 1 ? '昨日バックアップファイルを作成' : `${days}日前にバックアップファイルを作成`,
};

export default m;
