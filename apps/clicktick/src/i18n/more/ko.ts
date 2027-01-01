import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `${name}에 ${step} 더하기`,
  best: (count) => `최고 ${count}`,
  average: (count) => `평균 ${count}`,
  chartSpoken: (sessions, best, average) =>
    `최근 세션 ${sessions}개. 최고 ${best}, 평균 ${average}.`,
  backupNever: '아직 백업 파일이 없습니다',
  backupAge: (days) =>
    days === 0 ? '오늘 백업 파일 생성' : days === 1 ? '어제 백업 파일 생성' : `${days}일 전에 백업 파일 생성`,
};

export default m;
